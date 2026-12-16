#!/usr/bin/env bash
# 一键复现/校验：不构建模型、不联网下载。用法：./reproduce.sh [check|verify|web]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
cmd="${1:-verify}"
check(){
  echo "== 环境检查 =="
  command -v node >/dev/null && echo "PASS node $(node -v)" || { echo "FAIL node 未安装"; return 1; }
  command -v java >/dev/null && echo "PASS java $(java -version 2>&1 | head -1)" || echo "WARN java 未安装（仅构建 APK 需要）"
  [ -x "${ANDROID_HOME:-/workspace/android-sdk}/build-tools/34.0.0/aapt2" ] && echo "PASS aapt2 34.0.0" || echo "WARN 未找到 aapt2（仅构建 APK 需要）"
  command -v pdfinfo >/dev/null && echo "PASS pdfinfo" || echo "WARN pdfinfo 未安装（页数检查跳过）"
  node tools/sync-version.mjs --check
  node tools/regress-rules.mjs
}
verify(){
  check
  echo "== 产物一致性 =="
  if [ -f suiyinji.apk ]; then
    AAPT="${ANDROID_HOME:-/workspace/android-sdk}/build-tools/34.0.0/aapt2"
    "$AAPT" dump badging suiyinji.apk | sed -n '1p'
    TMP="$(mktemp -d)"
    unzip -p suiyinji.apk assets/index.html > "$TMP/index.html"
    if cmp -s index.html "$TMP/index.html"; then echo "PASS APK 内 index.html 与仓库一致"; else echo "FAIL APK 内 index.html 不一致"; rm -rf "$TMP"; exit 1; fi
    if command -v apksigner >/dev/null; then apksigner verify --print-certs suiyinji.apk | head -8; fi
    rm -rf "$TMP"
  else
    echo "SKIP 未找到 suiyinji.apk（仅网页源码时正常）"
  fi
  if [ -f docs/app.html ] && cmp -s index.html docs/app.html; then echo "PASS docs/app.html 与 index.html 同源"; else echo "FAIL docs/app.html 未同步"; exit 1; fi
  node tools/facts.mjs
}
web(){
  echo "打开 http://localhost:8777/ （Ctrl+C 停止）"
  python3 -m http.server 8777
}
case "$cmd" in check) check;; verify) verify;; web) web;; *) echo "用法：$0 [check|verify|web]"; exit 2;; esac
