# 运行与演示说明

## 一、运行方式

### 方式 A：网页版（约 1 分钟，推荐评委快速体验）

1. 解压发布包，进入 `web/`
2. 双击 `index.html`，用 Chrome / Edge 打开
3. 若浏览器对本地文件限制导致端侧模型无法加载，可在该目录执行 `python3 -m http.server 8080`，再访问 `http://localhost:8080/index.html`

> 说明：记账、统计、预算、快照等核心功能在网页版完整可用；端侧 OCR 与大模型需要浏览器支持 WebAssembly，首次加载模型约需数秒。

### 方式 B：Android 安装包（完整体验）

1. 将 `apk/suiyinji.apk` 传到 Android 手机（Android 8.0+）
2. 允许「安装未知来源应用」后安装，首次启动约 2 秒
3. 模型已内置在安装包中，安装后**无需联网**即可使用拍照识别与对话记账

## 二、5 分钟演示流程（与 `05-script.md` 一一对应）

| 时间 | 演示内容 | 要点 |
| --- | --- | --- |
| 0:00–0:20 | 问题引入 | 云端记账要登录上传 vs 碎银记打开即用 |
| 0:20–1:10 | AI 悬浮球 + 快捷记账 | 点右下角玻璃球展开六入口；**按住拖动、松手贴边半隐藏、再点展开**演示系统级手感；点「吹头发」一秒记账，切统计页看结果 |
| 1:10–2:00 | 拍照记账 | 飞行模式下拍小票，OCR 本地识别，自动填金额/分类/时间 |
| 2:00–2:50 | 对话记账 + 三师会诊 | 说「昨天打车花了 23」；展示三师会诊泳道与预算管家 |
| 2:50–3:00 | 数据安全 | 本地 7 天快照与回滚 |
| 3:00–5:00 | **AI 协同过程重现** | 打开对话记录，展示 Prompt、AI 输出、人工纠偏、自动化验收与 Git 提交 |

**必录镜头**：飞行模式 / 断网状态下完成一次拍照记账，证明端侧推理真实可用；AI 协同段至少 2 分钟，可用 `06-ai-log.md` 与仓库 Git 历史分屏录制。

## 三、构建复现（可选，供技术评审）

源码仓库：<https://github.com/wangnichen/sui-yin-ji>　发布页：<https://github.com/wangnichen/sui-yin-ji/releases/tag/v4.0-national>

```bash
git clone https://github.com/wangnichen/sui-yin-ji.git
cd sui-yin-ji
python3 -m http.server 8080     # 网页版：浏览器打开 http://localhost:8080
```

环境：Android SDK（build-tools 34）、**JDK 17**（勿用 JDK 25）、Python 3。

```bash
export ANDROID_HOME=/path/to/android-sdk
export JAVA_HOME=/path/to/jdk17
export KS_PASS=你的签名密码
./build_apk.sh          # aapt2 → javac → d8 → apksigner
```

产物：`suiyinji.apk`，可用 `aapt2 dump badging` 查看 versionCode 63，并用 `unzip -p suiyinji.apk assets/index.html | md5sum` 与源文件比对。

免构建校验发布包：

```bash
curl -LO https://github.com/wangnichen/sui-yin-ji/releases/download/v4.0-national/SuiYinJi_v4.0.apk
apksigner verify --print-certs SuiYinJi_v4.0.apk
aapt2 dump badging SuiYinJi_v4.0.apk | head -2      # versionCode='62'
```

> 签名 keystore 不随仓库分发。评审若需重新构建，请自备 keystore 并替换脚本中的签名参数；不影响对现有 APK 的安装与体验。

## 四、常见问题

| 现象 | 原因与处理 |
| --- | --- |
| 网页版打开空白 | 浏览器版本过低或禁用了脚本，换 Chrome 90+ |
| 端侧 AI 首次使用较慢 | 模型按需加载，约 3–10 秒，之后常驻内存 |
| 手机提示「未知来源」 | Android 正常安全提示，允许即可 |
| 导入 CSV 失败 | 请确认是微信/支付宝官方导出的账单文件，编码 UTF-8 或 GBK 均可 |
| 构建报 `Not an RSA private key` | JDK 版本过高（如 25）读 PKCS12 私钥不兼容；改用 JDK 17 |
| 数据在哪 | 全部在本机应用数据目录，卸载即删除；可在「我的 → 数据备份与恢复」查看快照 |
