# 碎银记

**v5.0 国赛参赛版（定稿）** · MIT License · Android 8.0+ / 现代浏览器 · 零账号 · 零云端 · 零外部请求

纯本地记账应用：账目只存设备，内置端侧离线 AI（拍小票记账、对话记账、理财报告），推理全程不发任何网络请求。

**🏆 2026 第九届传智杯 · AI 创新应用挑战赛 B 组 · 省赛三等奖**（证书编号 CZB10039G013701，指导教师 朱慧）
**作者**：王倪晨 · 三江学院 · 计算机科学与技术 · 大一在读

[在线介绍](https://wangnichen.github.io/sui-yin-ji/09-intro.html) · [网页版](https://wangnichen.github.io/sui-yin-ji/app.html) · [下载 APK](https://github.com/wangnichen/sui-yin-ji/releases/latest/download/SuiYinJi_v5.0.apk) · [Release v5.0](https://github.com/wangnichen/sui-yin-ji/releases/tag/v5.0) · [AI 协作记录](docs/06-ai-log.md) · [复现性声明](docs/07-reproduce.md) · [技术文档 PDF](docs/tech.pdf) · [CHANGELOG](CHANGELOG.md)

## 评审快速通道（3 分钟）

| 想看什么 | 入口 |
| --- | --- |
| 作品介绍（功能 / 技术 / 截图 / FAQ） | <https://wangnichen.github.io/sui-yin-ji/09-intro.html> |
| 直接体验网页版（零安装，含演示账本） | <https://wangnichen.github.io/sui-yin-ji/app.html> |
| 下载 APK（约 488MB，内置端侧模型） | [SuiYinJi_v5.0.apk](https://github.com/wangnichen/sui-yin-ji/releases/latest/download/SuiYinJi_v5.0.apk) |
| Release v5.0（APK / 网页版 / 完整包 / 材料包） | [releases/tag/v5.0](https://github.com/wangnichen/sui-yin-ji/releases/tag/v5.0) |
| 评分五项对照与提交前自检（过程 25 / 有效 25 / 创新 20 / 工程 15 / 体验 15） | [`docs/00-guide.md`](docs/00-guide.md) |
| 10 分钟复现声明（环境、依赖、变量模板、MD5 校验） | [`docs/07-reproduce.md`](docs/07-reproduce.md) |

最快的评审路径：打开网页版 → 首次弹窗点「载入演示账本」→ 统计页「财务体检」→ 右下角 AI 中枢 → 我的 → 数据备份。全程不用注册、不用输入任何数据。网页版不含 470MB 端侧模型，记账、统计、预算、演示账本与财务体检全部可用。

<p align="center">
  <img src="screenshots/02.png" width="160" alt="记账页">
  <img src="screenshots/04.png" width="160" alt="统计页">
  <img src="screenshots/11.png" width="160" alt="AI 中枢">
  <img src="screenshots/15.png" width="160" alt="数据备份">
</p>
<p align="center"><sub>记账页 · 统计页 · AI 中枢 · 数据备份（完整 23 张见 <a href="screenshots/">screenshots/</a>）</sub></p>

## 它解决什么问题

- **云端记账不放心**：主流记账要手机号注册、要联网、要上传。碎银记把数据锁在本机 localStorage，删应用即删数据，无任何遥测与上报。
- **手动记账坚持不下去**：OCR 与 0.8B 模型直接装进手机（WASM 本地推理），拍一张小票、说一句「昨天打车 23」就能记账，断网也能用。
- **为什么不是支付工具的附属功能**：微信看不见支付宝、支付宝看不见微信、银行看不见零钱，没有一家有动机汇总对手的流水。只有中立的本地工具才能给出「这个月一共花了多少」——这就是**跨平台账本**与**年度账单**，见 [`docs/cross-platform.md`](docs/cross-platform.md)。

## 功能一览

- **记账核心**：支出 / 收入、分类（可不选＝未分类）、备注、日期补记、预算、储蓄目标、5 秒内撤销
- **零手动输入四条通路**：微信 / 支付宝账单 CSV 导入（新旧列名、UTF-8/GBK、交易单号去重）、截图 OCR、剪贴板支付通知识别、快捷记账条（收支双向）
- **端侧离线 AI**：PP-OCR 小票识别 + Qwen3.5-0.8B（IQ4_XS，实际 492,605,696 字节）对话记账与理财报告；**AI 三师会诊**（记账师 / 分析师 / 毒舌教练流式看板）；**省钱实验室**（What-if 推演）；**端侧 AI 体检**（实时审计外部域名请求 0 条）；**对话即记账**（确认后才写入，可撤销）
- **AI 中枢与悬浮球**：拖动、松手贴边，四套玻璃皮肤可开关；一屏八入口（报告 / 会诊 / 追问 / 省钱实验室 / 拍照识别 / 文字导入 / 账单 CSV / 模型体检）
- **主动洞察**：异常消费提醒（>2.5σ 且 ≥50 元）、固定支出自动发现、拿铁因子、财务体检（0–100 分五项）、月度战报、年度账单
- **家庭与固定开销**：预算管家（月末外推 + 今日安全可花）、订阅管家、借还记录、AA 分账、心愿单（Steam 式，「买」即记账）
- **数据安全**：本地自动快照（7/5/3 份滚动 + 恢复前快照）、JSON 文件备份 / 系统分享（含七类扩展数据）、CSV 导入导出
- **统计可视化**：饼图 / 趋势 / 排行 / 日历 / 星图 / 心跳 / 月度对比；**默认进入组件瀑布流且 10 个组件全开**，可一键切回列表或在「管理组件」里逐项开关；星图动画只在统计页前台且可见时运行（约 30fps，后台 / 弹窗 / 低端机自动暂停或降为静态）
- **液态玻璃 UI**：SDF 折射 + 菲涅尔高光 + 色散，lg / lg-lite / perf-low 三档自动降级；深色模式与定时切换
- **交互细节**：果冻 Dock 滑块、横滑方向锁定、19 条功能提示轮播（5 种动画）、时间胶囊、自定义分类、认人记账（商户分类记忆）

## 10 分钟复现指南

### 方式一：浏览器运行（约 1 分钟）

```bash
git clone https://github.com/wangnichen/sui-yin-ji.git
cd sui-yin-ji
python3 -m http.server 8080
# 打开 http://localhost:8080 （或直接看在线版 https://wangnichen.github.io/sui-yin-ji/app.html）
```

零第三方依赖、无构建步骤。端侧 AI 需经 http 访问（COOP/COEP 隔离），其余功能双击 `index.html` 也能用。

### 方式二：构建 Android APK（约 10 分钟）

环境：JDK 17 + Android SDK（build-tools 34.0.0、platforms android-34），无需 Gradle：

```bash
# 1. 生成签名 keystore（不入库；已有可跳过）
keytool -genkeypair -v -keystore android/release.keystore \
  -alias suyinji -keyalg RSA -keysize 2048 -validity 10000

# 2. 设置环境变量（完整模板见下）
export ANDROID_HOME=$HOME/Android/Sdk
export JAVA_HOME=/usr/lib/jvm/jdk-17      # 勿用 JDK 25：与 build-tools 34 的 d8 不兼容
export KS_PASS=你的keystore密码

# 3. 一键构建（同步页面 → aapt2 → javac → d8 → apksigner）
./build_apk.sh

# 4. 安装
adb install suiyinji.apk
```

### 方式三：直接用 Release 产物（免构建）

```bash
curl -LO https://github.com/wangnichen/sui-yin-ji/releases/download/v5.0/SuiYinJi_v5.0.apk
apksigner verify --print-certs SuiYinJi_v5.0.apk
aapt2 dump badging SuiYinJi_v5.0.apk | head -2        # 应显示 versionCode='93'
unzip -p SuiYinJi_v5.0.apk assets/index.html | md5sum
md5sum index.html                                     # 两行应一致（包内页面 = 仓库页面）
```

Release 同时提供：`V5.0.html`（单文件网页版）、`V5.0.zip`（APK / 网页 / 文档 / 截图 / 源码合集）、`SuiYinJi_v5.0_contest-materials.zip`（不含大模型的仓库材料包）。

> **升级安装与签名链**：v5.0 的 v3 签名带「v3.0 旧证书 → v5.0 新证书」轮换证明（`android/signing-lineage.bin`）。已装 v3.0 可直接覆盖；已装 v4.0 在 Android 9+ 可覆盖，Android 8 及以下请先备份、卸载重装。请直接安装 v5.0，不要先装 v4.0。

### 常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| `d8` 报错 / 构建中断 | JDK 版本过高（如 25）与 build-tools 34 不兼容 | `export JAVA_HOME=/path/to/jdk-17` |
| `apksigner sign` 报 `Not an RSA private key` | 新版 JDK 读 PKCS12 私钥不兼容 | 用 openssl 导出后再签（见下） |
| `aapt2: command not found` | `ANDROID_HOME` 未指向 SDK | 确认 `$ANDROID_HOME/build-tools/34.0.0/aapt2` 存在 |

```bash
# JDK 25 下手工签名（build_apk.sh 已产出未签名 android/build/apk/base.apk）
openssl pkcs12 -in android/release.keystore -passin pass:$KS_PASS -nokeys -clcerts \
  | openssl x509 -outform DER -out /tmp/cert.der
openssl pkcs12 -in android/release.keystore -passin pass:$KS_PASS -nocerts -nodes \
  | openssl pkcs8 -topk8 -nocrypt -outform DER -out /tmp/key.der
$ANDROID_HOME/build-tools/34.0.0/apksigner sign \
  --key /tmp/key.der --cert /tmp/cert.der \
  --out suiyinji.apk android/build/apk/base.apk
```

### 依赖清单

| 层级 | 依赖 | 版本要求 | 说明 |
| --- | --- | --- | --- |
| 浏览器运行 | 现代浏览器 | Chrome / Edge 90+、Safari 15+ | **零第三方依赖**：无 npm、无 node_modules、无构建步骤 |
| APK 构建 | JDK | **17**（勿用 25） | JDK 25 与 build-tools 34 的 d8 不兼容 |
| APK 构建 | Android SDK build-tools | 34.0.0 | aapt2 / apksigner |
| APK 构建 | Android SDK platforms | android-34 | javac 编译 android.jar |
| 安装调试 | adb | platform-tools | 仅安装用 |
| 可选：AI 运行时重组 | Node.js + esbuild | Node 18+ | `node tools/build-offline-ai.mjs` |
| 可选：端侧模型 | model.gguf（470MB）、PP-OCR | — | 体积大不入库，路径见 `assets/offline-ai/README.md` |

### 环境变量模板

浏览器方式无需任何环境变量；APK 构建需要以下三项（缺失时 `build_apk.sh` 会明确报错）：

```bash
export ANDROID_HOME=$HOME/Android/Sdk     # Android SDK 根目录（含 build-tools/34.0.0）
export JAVA_HOME=/usr/lib/jvm/jdk-17      # JDK 17（勿用 JDK 25）
export KS_PASS=你的keystore密码            # 自行 keytool 生成，不入库
# export PATH=$ANDROID_HOME/platform-tools:$PATH
# 发布者可选：兼容 v3.0 覆盖安装的旧证书
# export OLD_KS_FILE=/path/to/v3-release.keystore
# export OLD_KS_PASS=旧keystore密码
```

### （可选）重新组装端侧 AI 运行时

`android/app/src/main/assets/offline-ai/` 已带组装好的单 ESM bundle；如需重打包：`node tools/build-offline-ai.mjs`（依赖 esbuild）。模型文件不入库，放置说明见 `android/app/src/main/assets/offline-ai/README.md`。

## 交付材料索引

| 材料 | 位置 |
| --- | --- |
| 网页版（单文件） | [`index.html`](index.html) · 在线版 <https://wangnichen.github.io/sui-yin-ji/app.html> |
| 作品介绍 | [在线版](https://wangnichen.github.io/sui-yin-ji/09-intro.html) · [`docs/09-intro.md`](docs/09-intro.md) |
| 技术文档（19 页 PDF） | [`docs/tech.pdf`](docs/tech.pdf)（源 [`docs/tech.md`](docs/tech.md)） |
| AI 协同对话记录（18 个迭代，含 3 条完整 Prompt 链） | [`docs/06-ai-log.md`](docs/06-ai-log.md) |
| 复现性声明 / 评分对照 / 演示脚本 / 性能适配 | [`07-reproduce.md`](docs/07-reproduce.md) · [`00-guide.md`](docs/00-guide.md) · [`05-script.md`](docs/05-script.md) · [`performance.md`](docs/performance.md) |
| 截图（23 张 390×844） | [`screenshots/`](screenshots/) |
| 演进记录（153 次提交 / 93 个构建版本） | [`CHANGELOG.md`](CHANGELOG.md) |

## 过程与演进

2026-07-19 22:09 第一个 commit（同日上线 734KB 的 v1.4），之后五个月长到 **153 次细粒度提交 / 93 个构建版本 / 18 个 AI 协作迭代**。每一次改动都写清现象、根因、方案与实测，每次 AI 协作都留存原始 Prompt、AI 输出、人工纠偏与验证证据——见 [`CHANGELOG.md`](CHANGELOG.md) 与 [`docs/06-ai-log.md`](docs/06-ai-log.md)。

## 技术架构

```
Android WebView 壳（com.xiaozhangben.app）    手写构建链 aapt2 → javac → d8 → apksigner，壳层仅 3 个 Java 文件
  └─ 单文件前端 index.html（约 660KB、11,200 行）  零框架 / 零构建 / 零外部请求；localStorage + 渲染版本缓存
       └─ 端侧 AI 运行时（assets/offline-ai/ 单 ESM）  PP-OCR + ONNX Runtime Web + wllama，本地 http + COOP/COEP，零网络请求
```

**为什么是零框架单文件**：要解决的是「数据不出手机的可信记账」与「评委 10 分钟内能跑起来」。单文件零依赖让复现只需一条 `python3 -m http.server`；WebView 壳直接复用系统内核，minSdk 21 老设备可用；端侧 AI 打包进 APK，不接任何云端 API。

## 合规声明

- 所有数据仅存于设备本地（localStorage），无云端接口、无遥测、无用户数据采集
- 应用内无商业推广、付费引导或收款内容
- keystore 与密码不入库，由构建者自行提供；第三方组件与模型许可证见 [`docs/04-original.md`](docs/04-original.md)

## 版本历史

版本号即里程碑：**v5.0 国赛参赛版（当前）** · **v4.0 省赛参赛版（历史）**。

| 版本 | 阶段 | 主题 |
| --- | --- | --- |
| [v5.0](CHANGELOG.md#v5-0) | 国赛参赛版（当前） | Qwen3.5-0.8B 端侧模型、省钱实验室、端侧 AI 体检、对话即记账、星图后台门控 |
| [v4.0](CHANGELOG.md#v4-0-s) | 省赛参赛版 | AI 悬浮球与中枢、液态玻璃、订阅管家、战报、心愿单、AA 分账、借还 |
| [v3.5 ~ v3.6](CHANGELOG.md#v3-5) | 视觉 / AI 中枢 | 液态玻璃 v5/v6、大圆角、AI 能力一屏直达 |
| [v3.0](CHANGELOG.md#v3-0) | 稳定基线 | 预算管家、本地快照、端侧 AI 按需加载、账单 CSV 导入 |
| [v2.0 ~ v2.9](CHANGELOG.md#v2-0) | 主题成型 | 沉浸式页面、紫色液态玻璃、SDF 折射、滑块与补记修复 |
| [v1.0 ~ v1.5](CHANGELOG.md#v1-0) | 起点 | 基础记账 → 碎银创想 |

逐条修复的现象、根因、方案与实测见 [CHANGELOG.md](CHANGELOG.md)；需求与 AI 纠偏过程见 [docs/06-ai-log.md](docs/06-ai-log.md)。
