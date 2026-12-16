#!/bin/bash
# 技术文档 PDF 生成：内置 Markdown → HTML 转换 + Chrome headless 打印（两遍排版，目录带真实页码）
# 产出 docs/tech.pdf（A4、目录 + 页脚页码、中文优先字体）
# 不依赖 pandoc / npm：只需要 python3、poppler(pdftotext) 与 Chrome / Chromium。
set -e
cd "$(dirname "$0")"

CHROME="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser || echo /opt/google/chrome/chrome)}"
if [ ! -x "$CHROME" ]; then
  echo "未找到 Chrome/Chromium，可用 CHROME=/path/to/chrome 指定"; exit 1
fi

CHROME="$CHROME" python3 build_docs_pdf.py

ls -lh docs/tech.pdf
