# 复现性声明

> 作品：碎银记 v5.1（国赛参赛版，versionCode 74）
> 声明：本文档所列环境、依赖、命令与校验方法均在本机实际执行过，评审可按下列步骤从公开仓库复现出与发布包一致的网页版与 APK。

## 〇、10 分钟极速复现（评委专用）

只有 10 分钟、不想读长文档时，按这 4 步走即可，每一步都有可观察的预期结果。

| 用时 | 做什么 | 预期结果 |
| --- | --- | --- |
| 0–1 分 | 打开 <https://wangnichen.github.io/sui-yin-ji/app.html>（或本地 `python3 -m http.server 8080`） | 首屏为记账页，无登录、无网络请求 |
| 1–3 分 | 首次弹窗点「载入演示账本」→ 统计页「财务体检」→ 账单页搜 `>20` | 48 笔演示账目；0–100 分体检；搜索结果带 `x / 48 条` |
| 3–6 分 | 「我的 → 账本自检」→ 点「一键修复」→ 「数据备份与恢复」 | 检出重复 / 未来日期等问题，修复可回滚 |
| 6–10 分 | 构建 APK（下方命令），校验版本号与包内页面 MD5 | `versionCode='74' versionName='5.1'`，MD5 与仓库 `index.html` 一致 |

```bash
git clone https://github.com/wangnichen/sui-yin-ji.git && cd sui-yin-ji
export ANDROID_HOME=/path/to/android-sdk JAVA_HOME=/path/to/jdk-17 KS_PASS=你的密码
./build_apk.sh
aapt2 dump badging suiyinji.apk | head -2
unzip -p suiyinji.apk assets/index.html | md5sum && md5sum index.html
```

> 没有 JDK / Android SDK 时，直接下载 Release 里的 `SuiYinJi_v5.1.apk` 做第 6–10 分钟的校验即可。

## 一、复现目标

1. 从公开仓库克隆源码，启动网页版并使用核心功能；
2. 使用构建脚本产出 APK，版本号、包内页面与发布附件一致；
3. 在断网环境下完成一次本地 AI 记账，证明推理不依赖网络。

## 二、环境配置

| 项 | 要求 | 说明 |
| --- | --- | --- |
| 操作系统 | Windows / macOS / Linux | 构建脚本为 bash，Windows 建议 WSL 或 Git Bash |
| 浏览器 | Chrome / Edge 90+ | 需支持 WebAssembly；端侧 AI 需 http 源 |
| Python | 3.8+ | 仅用于 `python3 -m http.server` |
| JDK | **17**（勿用 25） | build-tools 34 与新版 JDK 的 PKCS12 读取存在兼容问题 |
| Android SDK | build-tools 34.0.0、platforms android-34 | 无需 Gradle |
| 磁盘 | ≥ 3GB 可用 | 源码 + 模型 + 构建中间产物 |

## 三、依赖清单

### 3.1 运行时

| 依赖 | 版本 / 体积 | 来源 | 许可 |
| --- | --- | --- | --- |
| 前端框架 | 无 | — | — |
| Web 字体 / 图标 CDN | 无 | — | — |
| wllama（llama.cpp WASM） | 随仓库 `offline-ai/` | 仓库内置 | MIT |
| ONNX Runtime Web | 随仓库 `offline-ai/ocr/ort/` | 仓库内置 | MIT |
| PP-OCRv6 tiny 检测 / 识别 | 随仓库 | PaddleOCR | Apache-2.0 |
| Qwen2.5-0.5B-Instruct Q4_K_M | 491,400,032 字节 | HuggingFace / ModelScope | Apache-2.0 |

> LLM 主权重因体积与分发许可不随 Git 仓库提交，需按 `android/app/src/main/assets/offline-ai/README.md` 放置；发布包与 APK 中已内置。

### 3.2 构建期

| 工具 | 版本 | 用途 |
| --- | --- | --- |
| aapt2 | 34.0.0 | 编译与链接资源 |
| javac | JDK 17 | 编译原生壳 |
| d8 | 34.0.0 | 生成 classes.dex |
| apksigner | 34.0.0 | 签名 APK |
| zip | 系统自带 | 组装 APK |

## 四、环境变量模板

```bash
# Android SDK 根目录（其下应有 build-tools/34.0.0 与 platforms/android-34）
export ANDROID_HOME=/path/to/android-sdk

# JDK 17 根目录
export JAVA_HOME=/path/to/jdk-17

# 签名材料（不随仓库分发，需自备）
export KS_FILE=$PWD/android/release.keystore
export KS_ALIAS=suyinji
export KS_PASS=你的签名密码
```

首次构建如无 keystore：

```bash
keytool -genkeypair -v -keystore android/release.keystore \
  -storetype PKCS12 -alias suyinji -keyalg RSA -keysize 2048 -validity 10000
```

## 五、复现步骤

### 5.1 网页版

```bash
git clone https://github.com/wangnichen/sui-yin-ji.git
cd sui-yin-ji
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

预期：首屏加载记账页；四页可横滑；可新增一笔账；「我的」页显示版本 v5.1。

### 5.2 Android APK

```bash
export ANDROID_HOME=... JAVA_HOME=... KS_PASS=...
./build_apk.sh
# 产物：suiyinji.apk
```

预期：脚本依次完成资源编译、Java 编译、DEX 转换、签名，最后输出 APK 路径与体积。

## 六、一致性校验

```bash
# 1. 版本号
aapt2 dump badging suiyinji.apk | head -2
# 期望：versionCode='74' versionName='5.1'

# 2. 签名
apksigner verify --print-certs suiyinji.apk

# 3. 包内页面 = 仓库页面
unzip -p suiyinji.apk assets/index.html | md5sum
md5sum index.html
# 两行必须一致
```

## 七、已知差异与说明

- 签名 keystore 不随仓库与发布包分发；评审自行构建会得到不同签名，不影响功能与体验，也不影响对已发布 APK 的验证。
- 端侧模型首次使用需加载数秒，属于正常现象；加载完成后常驻内存。
- 无头浏览器为软件光栅化，帧耗时数据与真机不同；性能门控在自动化环境会自动跳过 SDF，这是刻意设计。
- 网页版在 `file://` 下可运行记账等核心功能；端侧 AI 因跨源隔离要求，需通过 http 访问。

## 八、断网验证方法

1. 手机开启飞行模式，或电脑断开网络；
2. 打开已安装的 APK，进入「拍照识别」或「问问 AI」；
3. 完成一次识别或对话，账目成功写入；
4. 全程抓包应无任何外发请求。

## 九、声明

以上步骤均为实际执行记录，未使用未公开的私有依赖或需要登录的私有服务。若评审环境与本文档存在差异，以仓库 `README.md` 的最新复现章节为准。
