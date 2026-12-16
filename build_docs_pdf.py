#!/usr/bin/env python3
"""技术文档 PDF 生成：Markdown → HTML → Chrome 打印。

两遍排版：第一遍打印后从 PDF 文本里定位每个章节的实际页码，回填目录后再打印一遍，
因此目录页码与页脚页码一致。只依赖 python3、Chrome 与 poppler 的 pdftotext。
"""
import html
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
MD = os.path.join(ROOT, 'docs/tech.md')
OUT_PDF = os.path.join(ROOT, 'docs/tech.pdf')
PRINT_HTML = '/tmp/tech-print.html'
CHROME = os.environ.get('CHROME', '/opt/google/chrome/chrome')

CSS = """
@page { size: A4; margin: 18mm 16mm 16mm 16mm; @bottom-center { content: counter(page) " / " counter(pages); font-size: 9pt; color: #8a8699; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Noto Sans CJK SC","Noto Sans CJK","PingFang SC","Microsoft YaHei",sans-serif; font-size: 10.2pt; line-height: 1.72; color: #1d1d1f; margin: 0; }
h1,h2,h3,h4 { font-weight: 700; color: #1d1d1f; line-height: 1.35; }
h1 { font-size: 21pt; margin: 0 0 6mm; padding-bottom: 4mm; border-bottom: 2px solid #5B51D8; }
h1:first-of-type { page-break-before: avoid; }
h2 { font-size: 14.5pt; margin: 8mm 0 3mm; padding-left: 3mm; border-left: 4px solid #5B51D8; page-break-after: avoid; }
h3 { font-size: 12pt; margin: 5mm 0 2mm; color: #4640a8; page-break-after: avoid; }
h4 { font-size: 10.6pt; margin: 4mm 0 2mm; page-break-after: avoid; }
p { margin: 0 0 2.6mm; text-align: justify; }
a { color: #5148c9; text-decoration: none; }
ul, ol { margin: 0 0 2.8mm; padding-left: 6mm; }
li { margin-bottom: 1mm; }
table { width: 100%; border-collapse: collapse; margin: 2.6mm 0 4.5mm; font-size: 9.2pt; page-break-inside: avoid; }
th, td { border: 1px solid #d9d6ea; padding: 1.8mm 2.4mm; text-align: left; vertical-align: top; }
th { background: #f2f0fb; font-weight: 700; color: #3b3775; }
tbody tr:nth-child(even) td { background: #faf9fe; }
code { font-family: "DejaVu Sans Mono","Noto Sans Mono",monospace; font-size: 8.8pt; background: #f2f0fb; color: #4640a8; padding: .3mm 1mm; border-radius: 1mm; }
pre { background: #17161d; color: #e8e6ef; padding: 3.2mm 3.6mm; border-radius: 2mm; font-size: 8.3pt; line-height: 1.5; white-space: pre-wrap; word-break: break-all; page-break-inside: avoid; margin: 2.6mm 0 4.5mm; }
pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
blockquote { margin: 2.6mm 0 3.6mm; padding: 2.2mm 3.6mm; background: #f7f6fd; border-left: 3px solid #a99bf5; color: #45405c; font-size: 9.6pt; }
hr { border: none; border-top: 1px solid #e6e4f2; margin: 5mm 0; }
nav.toc { page-break-after: always; }
nav.toc .toc-title { font-size: 15pt; border-left: none; padding-left: 0; margin: 0 0 5mm; }
nav.toc ul { list-style: none; padding-left: 0; margin: 0; }
nav.toc li { display: flex; align-items: baseline; margin: 0.55mm 0; font-size: 9.2pt; line-height: 1.45; }
nav.toc li.lv3 { padding-left: 6mm; font-size: 8.7pt; color: #56526a; }
nav.toc li .dot { flex: 1 1 auto; border-bottom: 1px dotted #cfccdd; margin: 0 2mm; transform: translateY(-1mm); min-width: 6mm; }
nav.toc li .pn { font-variant-numeric: tabular-nums; color: #6f6b80; font-size: 9.4pt; }
"""


def inline(s):
    # 保留源文件里已有的 HTML 实体（如 &lt;），只转义裸 & 与尖括号
    s = re.sub(r'&(?![a-zA-Z]+;|#\d+;)', '&amp;', s)
    s = s.replace('<', '&lt;').replace('>', '&gt;')
    s = re.sub(r'`([^`]+)`', lambda m: '<code>%s</code>' % m.group(1), s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<!\*)\*([^*\n]+)\*(?!\*)', r'<em>\1</em>', s)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', s)
    return s


def md_to_html(text):
    lines = text.split('\n')
    toc, body = [], []
    i, n, slug = 0, len(lines), 0
    while i < n:
        ln = lines[i]
        if ln.startswith('```'):
            j, buf = i + 1, []
            while j < n and not lines[j].startswith('```'):
                buf.append(lines[j])
                j += 1
            body.append('<pre><code>%s</code></pre>' % html.escape('\n'.join(buf)))
            i = j + 1
            continue
        if re.match(r'^\s*<(div|details|table|section|figure)\b', ln):
            j, buf = i, []
            while j < n and lines[j].strip() != '':
                buf.append(lines[j])
                j += 1
            body.append('\n'.join(buf))
            i = j + 1
            continue
        m = re.match(r'^(#{1,4})\s+(.*)$', ln)
        if m:
            lvl, title = len(m.group(1)), m.group(2).strip()
            slug += 1
            hid = 'sec-%d' % slug
            body.append('<h%d id="%s">%s</h%d>' % (lvl, hid, inline(title), lvl))
            if lvl in (2, 3):
                toc.append((lvl, hid, re.sub(r'[`*]', '', title)))
            i += 1
            continue
        if re.match(r'^---+$', ln.strip()):
            body.append('<hr>')
            i += 1
            continue
        if ln.strip().startswith('|') and i + 1 < n and re.match(r'^\|[\s:|-]+\|$', lines[i + 1].strip()):
            header = [c.strip() for c in ln.strip().strip('|').split('|')]
            j, rows = i + 2, []
            while j < n and lines[j].strip().startswith('|'):
                rows.append([c.strip() for c in lines[j].strip().strip('|').split('|')])
                j += 1
            th = ''.join('<th>%s</th>' % inline(c) for c in header)
            trs = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % inline(c) for c in r) for r in rows)
            body.append('<table><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (th, trs))
            i = j
            continue
        if ln.startswith('>'):
            buf = []
            while i < n and lines[i].startswith('>'):
                buf.append(lines[i].lstrip('>').strip())
                i += 1
            body.append('<blockquote>%s</blockquote>' % '<br>'.join(inline(x) for x in buf))
            continue
        if re.match(r'^\s*([-*]|\d+\.)\s+', ln):
            ordered = bool(re.match(r'^\s*\d+\.\s+', ln))
            tag = 'ol' if ordered else 'ul'
            items = []
            while i < n and re.match(r'^\s*([-*]|\d+\.)\s+', lines[i]):
                items.append(re.sub(r'^\s*([-*]|\d+\.)\s+', '', lines[i]))
                i += 1
                while (i < n and lines[i].startswith('  ') and lines[i].strip()
                       and not re.match(r'^\s*([-*]|\d+\.)\s+', lines[i])):
                    items[-1] += ' ' + lines[i].strip()
                    i += 1
            body.append('<%s>%s</%s>' % (tag, ''.join('<li>%s</li>' % inline(x) for x in items), tag))
            continue
        if not ln.strip():
            i += 1
            continue
        buf = [ln]
        i += 1
        while i < n and lines[i].strip() and not re.match(
                r'^(#{1,4}\s|```|\||>|---+$|\s*([-*]|\d+\.)\s+)', lines[i]):
            buf.append(lines[i])
            i += 1
        body.append('<p>%s</p>' % inline(' '.join(x.strip() for x in buf)))
    return toc, body


def render(toc, body, pages):
    items = []
    for lvl, hid, title in toc:
        pn = pages.get(hid, '')
        items.append(
            '<li class="lv%d"><a href="#%s">%s</a><span class="dot"></span><span class="pn">%s</span></li>'
            % (lvl, hid, html.escape(title), pn))
    doc = ('<!DOCTYPE html>\n<html lang="zh-CN"><head><meta charset="utf-8">'
           '<title>碎银记 · 技术文档 v5.1</title><style>%s</style></head><body>'
           '<nav class="toc"><h2 class="toc-title">目录</h2><ul>%s</ul></nav>\n%s\n</body></html>'
           % (CSS, ''.join(items), '\n'.join(body)))
    open(PRINT_HTML, 'w', encoding='utf-8').write(doc)


def print_pdf():
    if os.path.exists(OUT_PDF):
        os.remove(OUT_PDF)
    subprocess.run([
        CHROME, '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
        '--no-pdf-header-footer', '--print-to-pdf=' + OUT_PDF, '--virtual-time-budget=8000',
        'file://' + PRINT_HTML,
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    if not os.path.exists(OUT_PDF):
        sys.exit('PDF 生成失败：' + OUT_PDF)


def page_texts():
    try:
        total = int(re.search(r'Pages:\s+(\d+)',
                              subprocess.run(['pdfinfo', OUT_PDF], capture_output=True, text=True).stdout).group(1))
    except Exception:
        return []
    out = []
    for p in range(1, total + 1):
        txt = subprocess.run(['pdftotext', '-f', str(p), '-l', str(p), OUT_PDF, '-'],
                             capture_output=True, text=True).stdout
        out.append(txt)
    return out


def main():
    toc, body = md_to_html(open(MD, encoding='utf-8').read())
    render(toc, body, {})
    print_pdf()
    texts = page_texts()
    # 目录页本身包含所有章节名，定位页码时从正文第一页（含文档标题的那一页）开始找
    start = 0
    for idx, t in enumerate(texts):
        if '碎银记技术文档' in re.sub(r'\s+', '', t):
            start = idx
            break
    pages = {}
    for lvl, hid, title in toc:
        key = re.sub(r'\s+', '', title)
        for idx, t in enumerate(texts[start:], start=start + 1):
            if key and key in re.sub(r'\s+', '', t):
                pages[hid] = str(idx)
                break
    render(toc, body, pages)
    print_pdf()
    print('PDF_OK', os.path.getsize(OUT_PDF), 'bytes,', len(texts), 'pages,',
          sum(1 for v in pages.values() if v), '/', len(toc), 'TOC entries numbered')


if __name__ == '__main__':
    main()
