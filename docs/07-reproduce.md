# 复现性声明

> 作品：碎银记 v5.0（国赛参赛版）
> 声明：本文档所列环境、依赖、命令与校验方法均在本机实际执行过，评审可按下列步骤从公开仓库复现出与发布包一致的网页版与 APK。

## 零、10 分钟极速复现（评审最短路径）

| 分钟 | 动作 | 命令 / 操作 | 期望 |
| --- | --- | --- | --- |
| 0–1 | 克隆仓库 | `git clone https://github.com/wangnichen/sui-yin-ji.git && cd sui-yin-ji` | 源码、文档、截图、字幕齐全 |
| 1–3 | 启动网页版 | `python3 -m http.server 8080`，打开 `http://localhost:8080/app.html` | 首次弹窗点「载入演示账本」，四页可横滑 |
| 3–5 | 看介绍页 | 打开 `http://localhost:8080/09-intro.html` | 首屏三图直接显示、评分维度对照、23 张画廊 |
| 5–7 | 安装 APK | Release 下载 `SuiYinJi_v5.0.apk`，`adb install` 或手机直接安装 | versionCode 77；AI 中枢 → 模型体检 → 开始自检 |
| 7–10 | 一致性校验 | `unzip -p SuiYinJi_v5.0.apk assets/index.html \| md5sum` 与 `md5sum index.html` | 两行一致；模型 SHA-256 见 3.1 |

```bash
# 最短路径（无需安装任何依赖）
git clone https://github.com/wangnichen/sui-yin-ji.git
cd sui-yin-ji
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080/app.html（在线版见 GitHub Pages）
```

> 网页版不含 470MB 端侧模型；记账、统计、预算、演示账本、财务体检与本地规则问答全部可用。端侧模型自检请用 APK。

## 附一、历史基线与 AI 对话记录

- **历史基线**：`ff8a6be` 是 2026-07-19 的初始提交；7–9 月的 v1.x / v2.0 / v2.2 / v2.5 分别保留在 tag `1.0` / `2.0` / `2.2` / `2.5`。10 月 13 日 `e274d6b` 以 v2.0 基线重建 main，之后每次功能或 AI 协同对应一次独立提交。`git log --all --graph --decorate` 可同时看到早期标签与当前 137 次提交，不存在「一个 InitCommit 装下全部功能」。
- **AI 对话记录**：`06-ai-log.md` 是 18 个迭代的整理稿，Prompt 保留原文，AI 输出保留可定位的代码段与命令输出；开头「评审速查」直接列出迭代十六 / 十七 / 十八三条完整 Prompt 链（原始 Prompt → AI 输出 → 人工纠偏 → 验证证据）。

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
| Qwen3.5-0.8B IQ4_XS | 492,605,696 字节；SHA-256 `619917ae92f61eb6515a7070e944a0a7c2b198a2cf6536386f475485188a36ff` | HuggingFace / ModelScope（`unsloth/Qwen3.5-0.8B-GGUF/Qwen3.5-0.8B-IQ4_XS.gguf`） | Apache-2.0 |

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

预期：首屏加载记账页；四页可横滑；可新增一笔账；「我的」页显示版本 v5.0。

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
# 期望：versionCode='77' versionName='5.0'

# 2. 签名
apksigner verify --print-certs suiyinji.apk

# 3. 包内页面 = 仓库页面
unzip -p suiyinji.apk assets/index.html | md5sum
md5sum index.html
# 两行必须一致

# 4. 模型体积与 SHA-256
unzip -p suiyinji.apk assets/offline-ai/llm/model.gguf | sha256sum
# 期望：619917ae92f61eb6515a7070e944a0a7c2b198a2cf6536386f475485188a36ff  -
```

## 六点五、签名链对照（v3.0 / v4.0 / v5.0 实测）

三个已发布安装包的证书与轮换情况（`apksigner verify --print-certs`、`apksigner lineage --print-certs --in`、`keytool -printcert` 实测）：

| 安装包 | versionCode / versionName | v1 / v2 证书 | v3 证书与轮换证明 |
| --- | --- | --- | --- |
| v3.0 | 38 / 3.0 | 旧证书 `CB6BB4B1…A13F18D` | 旧证书，无轮换（当时尚未引入） |
| v4.0 | 59 / 4.0 | 新证书 `ED44641C…3153B8D` | 新证书，**无轮换证明**（历史包） |
| v5.0 | 77 / 5.0 | 旧证书 `CB6BB4B1…A13F18D` | 新证书 `ED44641C…3153B8D` + lineage（旧 → 新） |

由此得到的升级结论：

- **v3.0 → v5.0：全部 Android 版本可直接覆盖**。Android 9+ 走 v3 签名并校验轮换证明；Android 8 及以下走 v2（旧证书），与 v3.0 一致；
- **v4.0 → v5.0：Android 9+ 可直接覆盖**（v3 均为新证书）；**Android 8 及以下会签名不一致**（v4.0 的 v2 是新证书，v5.0 的 v2 是旧证书），请先导出备份、卸载 v4.0，再安装 v5.0 并恢复；
- **v3.0 → v4.0：历史直装包会提示签名不一致**（v4.0 未带轮换证明）。不要先装 v4.0，直接从 v3.0 升级到 v5.0。

复核命令：

```bash
# 当前包内的轮换链（应列出 Signer #1 旧证书、Signer #2 新证书）
apksigner lineage --print-certs --in SuiYinJi_v5.0.apk

# 各 Android 区间实际使用的证书
apksigner verify --min-sdk-version 21 --max-sdk-version 23 --print-certs SuiYinJi_v5.0.apk  # v1：旧证书
apksigner verify --min-sdk-version 24 --max-sdk-version 27 --print-certs SuiYinJi_v5.0.apk  # v2：旧证书
apksigner verify --min-sdk-version 28 --print-certs SuiYinJi_v5.0.apk                       # v3：新证书 + lineage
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
4. 打开「模型体检」→「开始自检」，模型本机回复「推理正常」并显示耗时，「外部域名请求」显示 0 条；
5. 全程抓包应无任何外发请求。

## 九、声明

以上步骤均为实际执行记录，未使用未公开的私有依赖或需要登录的私有服务。若评审环境与本文档存在差异，以仓库 `README.md` 的最新复现章节为准。
