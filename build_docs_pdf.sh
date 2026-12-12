#!/bin/bash
# 技术文档 PDF 生成：pandoc(md→html) + Chrome headless 打印
# 产出 docs/tech.pdf（A4、含目录、页码、中文 Noto Sans CJK）
set -e
cd "$(dirname "$0")"

MD=docs/tech.md
OUT_HTML=/tmp/tech-print.html
OUT_PDF=docs/tech.pdf

# 1) pandoc：正文 + 目录，样式由模板接管
pandoc "$MD" \
  -f markdown+pipe_tables+task_lists \
  -t html5 \
  --standalone \
  --toc --toc-depth=3 \
  --metadata title="碎银记 · 技术文档" \
  --metadata lang=zh-CN \
  -o /tmp/tech-body.html

# 2) 包一层打印样式（A4 页边距、页码、表格/代码块、分页控制）
python3 - <<'PY'
import re
body = open('/tmp/tech-body.html', encoding='utf-8').read()
# 取 pandoc 输出的 <body> 内容
m = re.search(r'<body[^>]*>([\s\S]*)</body>', body)
inner = m.group(1) if m else body

CSS = """
@page {
  size: A4;
  margin: 18mm 16mm 16mm 16mm;
  @bottom-center { content: counter(page) " / " counter(pages); }
}
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  font-family: "Noto Sans CJK SC", "Noto Sans CJK", "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 10.5pt; line-height: 1.72; color: #1d1d1f; margin: 0;
}
h1, h2, h3, h4 { font-weight: 700; color: #1d1d1f; line-height: 1.35; }
h1 {
  font-size: 22pt; margin: 0 0 6mm; padding-bottom: 4mm;
  border-bottom: 2px solid #6259D6; page-break-before: always;
}
h1:first-of-type { page-break-before: avoid; }
h2 { font-size: 15pt; margin: 9mm 0 3mm; padding-left: 3mm; border-left: 4px solid #6259D6; page-break-after: avoid; }
h3 { font-size: 12.5pt; margin: 6mm 0 2mm; color: #4a44a8; page-break-after: avoid; }
h4 { font-size: 11pt; margin: 5mm 0 2mm; page-break-after: avoid; }
p { margin: 0 0 3mm; text-align: justify; }
a { color: #6259D6; text-decoration: none; }
ul, ol { margin: 0 0 3mm; padding-left: 6mm; }
li { margin-bottom: 1.2mm; }
table {
  width: 100%; border-collapse: collapse; margin: 3mm 0 5mm; font-size: 9.5pt;
  page-break-inside: avoid;
}
th, td { border: 1px solid #d9d6ea; padding: 2mm 2.6mm; text-align: left; vertical-align: top; }
th { background: #f2f0fb; font-weight: 700; color: #3b3775; }
tr:nth-child(even) td { background: #faf9fe; }
code {
  font-family: "DejaVu Sans Mono", "Noto Sans Mono", monospace;
  font-size: 9pt; background: #f2f0fb; color: #4a44a8;
  padding: .4mm 1.2mm; border-radius: 1.2mm;
}
pre {
  background: #1a1a21; color: #e8e8f0; padding: 3.5mm 4mm; border-radius: 2.5mm;
  font-size: 8.6pt; line-height: 1.55; overflow: hidden; white-space: pre-wrap;
  word-break: break-all; page-break-inside: avoid; margin: 3mm 0 5mm;
}
pre code { background: none; color: inherit; padding: 0; font-size: inherit; }
blockquote {
  margin: 3mm 0 4mm; padding: 2.5mm 4mm; background: #f7f6fd;
  border-left: 3px solid #a99bf5; color: #4a4458; font-size: 9.8pt;
}
hr { border: none; border-top: 1px solid #e6e4f2; margin: 6mm 0; }
img { max-width: 100%; }
/* 目录 */
nav#TOC, nav.toc {
  page-break-after: always; font-size: 10.5pt;
}
#TOC > ul, nav.toc > ul { list-style: none; padding-left: 0; }
#TOC ul ul, nav.toc ul ul { list-style: none; padding-left: 5mm; font-size: 9.6pt; color: #4a4458; }
#TOC li, nav.toc li { margin: 1.1mm 0; }
#TOC a::after, nav.toc a::after { content: leader('.') target-counter(attr(href), page); }
.title { display: none; }
"""

HTML = f"""<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<title>碎银记 · 技术文档</title>
<style>{CSS}</style></head><body>{inner}</body></html>"""
open('/tmp/tech-print.html', 'w', encoding='utf-8').write(HTML)
print('HTML_READY')
PY

# 3) Chrome headless 打印（--no-pdf-header-footer 去掉浏览器默认页眉）
# 先删旧 PDF：Chrome 启动失败时不会留下「看似成功」的旧文件
rm -f "$OUT_PDF"
CHROME=/root/.cache/puppeteer/chrome/linux-155.0.8059.39/chrome-linux64/chrome
"$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --disable-dev-shm-usage \
  --no-pdf-header-footer \
  --print-to-pdf="$OUT_PDF" \
  --virtual-time-budget=8000 \
  "file:///tmp/tech-print.html"

if [ -f "$OUT_PDF" ]; then
  echo "PDF_OK $(stat -c%s "$OUT_PDF") bytes"
else
  echo "PDF_FAIL"
  exit 1
fi
