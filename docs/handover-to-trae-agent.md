# 碎银记 v5.1 · 交接文档（给 Trae 个人 Agent）

> 交接时间：2026-12-16　｜　交接版本：v5.1（versionCode 74）　｜　仓库：`wangnichen/sui-yin-ji`（GitHub）
> 本文档自包含：读完即可接手继续开发、构建、打包与发布，不需要再翻对话记录。
> 工作区：`/workspace/sui-yin-ji-imafrfo8`（下称「仓库根」）。

---

## 0. 一分钟速查

| 项 | 值 |
| --- | --- |
| 当前分支 | `trae/agent-0eb4b7441b6ef7f3`（**不是** detached HEAD） |
| 本分支提交数 / 全仓可达提交 | 19 / 147（历史提交多数挂在 tag 上，见 §1.3） |
| 受版本管理文件 | 74 个（`git ls-files \| wc -l`） |
| 前端主程序 | `index.html`，10,638 行、633,551 字节，MD5 `a33ce14ec757bcd1de284473b1e4a24d` |
| APK | `SuiYinJi_v5.1.apk`，694,855,453 字节（663 MiB），versionCode 74 / versionName 5.1 |
| 端侧模型 | Qwen2.5-0.5B-Instruct **Q8_0**，675,710,816 字节（645 MiB），随 APK 分发 |
| 技术文档 | `docs/tech.pdf`，15 页（要求 ≤30 页） |
| 介绍页 | `docs/09-intro.html`，467,515 字节，零外部请求 |
| 线上现状 | 仍是 **v5.0**（未推送，见 §2） |

---

## 1. 当前交付现状

### 1.1 产物清单

全部产物都在仓库根目录，且已被 `.gitignore` 排除（不入库，只随 Release 发布）：

| 产物 | 大小 | 说明 |
| --- | --- | --- |
| `碎银记V5.1.html` | 633,551 B | 单文件网页版，MD5 与 `index.html` 完全一致 |
| `碎银记V5.1.zip` | 692,496,712 B（660 MiB） | 作品完整包：`web/` + `apk/` + `docs/` + `screenshots/` + `demo/` + `source/` |
| `SuiYinJi_v5.1.apk` | 694,855,453 B（663 MiB） | 可安装安卓包，已签名，包内页面与仓库页面同 MD5 |
| `SuiYinJi_v5.1-contest-materials.zip` | 12,829,775 B（12.2 MiB） | 参赛材料包：提交指南 / 介绍页 HTML+MD / 技术文档 PDF / 10 分钟复现 / Prompt 迭代 / AI 记录 / 演示脚本 / 24 张截图 |
| `sui-yin-ji-v5.1.bundle` | 174,741,213 B（167 MiB） | 完整 git 历史（`git bundle`），供无法直连 GitHub 的机器取用 |

### 1.2 已执行的校验（可直接复跑）

```bash
# 版本号与包名
$ANDROID_HOME/build-tools/34.0.0/aapt2 dump badging SuiYinJi_v5.1.apk | head -2
# package: name='com.xiaozhangben.app' versionCode='74' versionName='5.1'
# sdkVersion:'21'

# 签名（新证书，SHA-256 见 §4.3）
$ANDROID_HOME/build-tools/34.0.0/apksigner verify --print-certs SuiYinJi_v5.1.apk

# 包内页面 = 仓库页面
unzip -p SuiYinJi_v5.1.apk assets/index.html | md5sum   # a33ce14ec757bcd1de284473b1e4a24d
md5sum index.html                                       # a33ce14ec757bcd1de284473b1e4a24d

# 模型确实在包内
unzip -l SuiYinJi_v5.1.apk | grep model.gguf
# 675710816  assets/offline-ai/llm/model.gguf

# 技术文档页数
pdfinfo docs/tech.pdf | grep Pages                      # Pages: 15
```

APK 整体 SHA-256 前 32 位：`4ac78f05e5cff827f7d77298da4cc1a2`（完整值请自行 `sha256sum` 复核，重新构建会变，属正常）。

### 1.3 仓库提交状态

- 本轮新增 19 次细粒度提交，全部在 `trae/agent-0eb4b7441b6ef7f3` 分支；提交信息按「模块 + 改了什么 + 为什么」书写，可直接用于评审。
- 仓库历史结构比较特殊：**远端 `main` 只有 1 个基线提交**（`b307c94`），2026-07 至 12 的 130 余次历史提交挂在 `v3.0` / `v3.5` / `v3.6` / `v4.0` / `v5.0` 等 tag 上。因此 `git rev-list --count HEAD` 只有 19，而 `git rev-list --count --all` 为 147。
- 工作区干净，`git status` 无输出；`.attachments/`（竞赛要求截图等原始素材）已移出版本管理并加入忽略。
- 本轮提交主题一览（`git log --oneline`，由近及远）：
  1. `docs(tech): 同步版本口径后重新生成 PDF（15 页）`
  2. `docs: 版本口径统一到 v5.1 / versionCode 74`
  3. `docs(tech): 补回技术文档 PDF …并同步模型放置说明`
  4. `docs: 校准端侧模型口径（Q8_0 / 675,710,816 字节 / APK 约 663MB）`
  5. `chore(repo): 交付产物（zip / APK / 单文件 HTML）不入库`
  6. `docs: 校准模型体积口径…`
  7. `build(apk): versionCode 74 / versionName 5.1`
  8. `docs(release): README / CHANGELOG / 参赛指南同步 v5.1`
  9. `docs(tech): 技术文档补充意图控制图与 v5.1 实现`
  10. `docs(video): 5 分钟脚本更新为 2:40 功能 + 2:20 AI 协同`
  11. `docs(reproduce): 新增 10 分钟极速复现路径`
  12. `docs(prompts): 三组核心功能 Prompt 迭代记录`
  13. `docs(intro): 作品介绍页整页重做`
  14. `feat(app): v5.1 搜索 2.0 / 账本自检 / 今日碎语 / AI 解析可解释 / 无障碍与性能`
  15. `chore(repo): 评审上传附件移出版本管理`

### 1.4 线上地址现状（重要）

**本环境没有任何 GitHub 凭据**（`gh auth status` → not logged in），本轮所有改动**都没有推送**。下面三个地址目前仍是 v5.0 的内容：

| 入口 | 地址 | 实际状态 |
| --- | --- | --- |
| 作品介绍 | https://wangnichen.github.io/sui-yin-ji/09-intro.html | v5.0 旧版介绍页（1.48MB） |
| 在线体验 | https://wangnichen.github.io/sui-yin-ji/app.html | v5.0 页面（`docs/app.html` 已同步 v5.1，待推送） |
| Release | https://github.com/wangnichen/sui-yin-ji/releases/tag/v5.0 | 只有 v5.0 附件 |

GitHub Pages 的发布源是仓库 **`/docs` 目录**（所以站内路径是 `/09-intro.html`、`/app.html`，而不是 `/docs/...`）。推送 `docs/` 下的改动即等于更新站点。

---

## 2. 未完成或受阻事项

| 事项 | 现状 | 前置条件 | 具体步骤 | 验收标准 |
| --- | --- | --- | --- | --- |
| **A. 推送代码** | 受阻：无凭据 | 一个拥有 `repo` 权限的 GitHub PAT（或 `gh auth login` 设备码） | `git remote -v` 确认为 `wangnichen/sui-yin-ji`；`git push origin HEAD:main`；若被拒先 `git fetch origin && git rebase origin/main` | `git log origin/main` 能看到 19 次新提交；Pages 自动重建 |
| **B. Pages 生效** | 受阻：依赖 A | A 完成 | 推送后等待 1–3 分钟；打开两个线上地址；移动端再开一次 | 介绍页显示 v5.1 新版首屏（衬线大标题 + 663MB 口径）；在线体验页「我的」页显示 v5.1 |
| **C. 创建 v5.1 Release** | 未做：依赖 A | A 完成 | GitHub → Releases → Draft a new release → tag `v5.1`（target `main`）→ 标题「碎银记 v5.1 国赛参赛版」→ 上传三个附件：`SuiYinJi_v5.1.apk`、`碎银记V5.1.zip`、`SuiYinJi_v5.1-contest-materials.zip` | Release 页三个附件可下载；`releases/latest/download/SuiYinJi_v5.1.apk` 可 200；README 内链接全部可达 |
| **D. 演示视频** | 未做：需本人出镜/出声 | 手机或模拟器（录屏 1080P）、安静环境 | 按 `docs/05-script.md` 的分段时间轴录制；字幕用 `demo/subtitle.srt`；导出 MP4 后上传（B 站/网盘），把链接回填到 `docs/08-video.md` 与 README | 成片 5:00±10s，其中 2:20 为 AI 协同过程；视频里飞行模式图标可见 |
| **E. 数据口径复核** | 待做（可选） | 无 | 若后续再提交代码，`docs/09-intro.html` 里的「140+ 次提交」「10,638 行」需重新核对；改 `docs/09-intro.html` 内的静态数字（同时 `data-count` 属性）或按 §4.6 重新生成 | 页面数字与 `git rev-list --count --all`、`wc -l index.html` 一致 |
| **F. 体积优化（可选）** | 未做 | 需修改原生壳加载逻辑 | 见 §3.2 的 P2 建议（模型首次启动下载 / ABI split），需评估「离线可用」约束后再动 | APK < 100MB 且断网首次启动仍可用（或明确接受首次联网下载） |

> 说明：A 是唯一的硬阻塞，B/C 都依赖它。D 不依赖任何外部条件，可以立刻开始。

---

## 3. 优化思路与方向清单

优先级定义：**P0 = 不做会影响参赛资格或评审第一印象**；**P1 = 明显提升得分或体验**；**P2 = 加分项，时间允许再做**。

### 3.1 介绍页审美（`docs/09-intro.html`）

| 优先级 | 目标 | 具体做法 | 验收标准 |
| --- | --- | --- | --- |
| P0 | 首屏 5 秒内说清「是什么、凭什么信」 | 已完成：大标题 + 三项硬指标 + 双 CTA + 手机实拍；保持不改 | 1440×900 与 390×844 首屏均无溢出、无空白断层 |
| P1 | 证据更「可点」 | 把 §04 的构建链做成可展开的命令块，增加「一键复制」；把性能表改为带阈值色块（≤16.7ms 绿） | 点击复制成功；色块与 `docs/performance.md` 数据一致 |
| P1 | 移动端阅读节奏 | 目录锚点改为吸顶胶囊；长段落在 <560px 时压缩行高；Bento 卡片在 390 宽下改为单列（已实现，复核即可） | 390 宽下无横向滚动；锚点跳转不遮挡标题 |
| P1 | 视觉一致性 | 统一圆角（卡片 20 / 弹层 24）与描边透明度；深色模式下检查对比度 ≥4.5:1 | 深浅两套截图对照无「脏灰」边 |
| P2 | 增加「一页纸」版本 | 新增 `09-intro-print.html`（A4 单页摘要），供评委打印 | 打印预览 1 页、无截断 |

> 注意：介绍页所有图片都是 base64 内联（webp），新增图片须先 `ffmpeg -vf scale=720:-1 -c:v libwebp -quality 74` 压缩再内联，否则文件会迅速回到 MB 级。

### 3.2 App 功能丰富度（`index.html`）

| 优先级 | 目标 | 具体做法 | 验收标准 |
| --- | --- | --- | --- |
| P0 | 稳定性 | 每次改动后跑 2000 条账目压测（脚本见 §4.5）与「账本自检→修复→回滚」链路 | 控制台 0 error；渲染 <10ms；修复后账目数回原值 |
| P0 | 升级不丢数据 | 保留 `xzb__migrated` 迁移护栏；改动存储结构必须写迁移函数 | 旧版数据 → 新版启动后账目、预算、扩展数据齐全 |
| P1 | 让搜索成为入口 | 搜索结果支持「保存为常用筛选」；搜索框聚焦时展示最近 3 条查询 | 保存后一键复现；刷新后仍在 |
| P1 | 周期账 | 房租/会员按「每月/每周」自动生成待确认账目（不自动入账） | 到期出现待确认卡；确认后只生成一条；取消不再提示 |
| P1 | 月报复盘 | 复用「月度战报」生成 600×900 分享卡，增加「本月 vs 上月」对比行 | 卡片可保存 PNG，数字与统计页一致 |
| P1 | 数据自检可视化 | 自检弹层加「问题分布」小条形图（五类占比） | 与列表条数一致 |
| P2 | 语音输入 | 复用 WebView 的语音识别或端侧 Whisper tiny（体积与性能需评估） | 断网可用或不提供该入口（不得引入云端 API） |
| P2 | APK 瘦身 | 模型改为首启下载（带校验）或提供 lite 变体（无 LLM，仅 OCR+规则） | lite 包 <100MB 且核心记账/统计/自检全可用 |

**红线**（来自项目五条硬约束，任何新功能都不得突破）：零业务网络请求、数据不出设备、前端单文件、断网可用、自动改数据必须可回滚。

### 3.3 GitHub 仓库展示

| 优先级 | 目标 | 具体做法 | 验收标准 |
| --- | --- | --- | --- |
| P0 | 评审 30 秒能上手 | README 首屏保留「评审快速通道」表；把 663MB 下载与网页版体验的优先级写清楚 | 首屏（约 900px）内能看到在线体验与 APK 两个入口 |
| P0 | 仓库元信息 | About 填：`本地优先 · 端侧 AI 记账 · 零账号零云端`；Topics：`android` `offline-first` `local-first` `llama-cpp` `wasm` `ocr` `privacy` `expense-tracker`；上传 Social preview（用 `screenshots/21.png` 裁 1280×640） | 仓库首页右侧出现简介、Topics 与预览图 |
| P1 | README 减负 | 现 README 约 27KB、功能条目 30+；把「功能一览」折叠为 `<details>`，正文只留 8 条核心能力 | 首屏到「复现」不超过 2 屏 |
| P1 | 截图瘦身 | `screenshots/` 20+ 张 PNG 共约 9MB；转 webp（质量 78）可降到 ~2MB，README 引用同步改后缀 | `du -sh screenshots` <3MB，图片仍清晰 |
| P1 | 提交历史可读 | 后续提交继续按 `feat/fix/docs/chore(scope):` 前缀；每条说明「改了什么 + 为什么」 | `git log --oneline` 无需额外解释即可读懂 |
| P2 | 协作入口 | 加 `.github/ISSUE_TEMPLATE/bug.md`、`SECURITY.md`（个人项目可选） | 新建 issue 时出现模板 |

### 3.4 参赛材料

| 优先级 | 目标 | 具体做法 | 验收标准 |
| --- | --- | --- | --- |
| P0 | 5 分钟演示视频 | 按 `docs/05-script.md` 录制（2:40 功能 + 2:20 AI 协同） | 见 §2-D |
| P0 | 材料与 Release 一致 | 上传三个附件后，逐个下载校验 MD5 与本地一致 | 3/3 一致 |
| P1 | 技术文档配图 | 把 §5.1 意图控制图、§2.2 分层图导出为 PNG 放进 `docs/img/`，PDF 中保留矢量版 | PDF 仍 ≤30 页，图片不模糊 |
| P1 | 复现录屏 | 从 `git clone` 到 `adb install` 全程录屏 10 分钟，作为「10 分钟极速复现」的补充证据 | 视频里能看到版本号 74 与 MD5 比对 |
| P1 | 评分自查单页 | 把 `docs/09-intro.html` §08 的自查表单独导出 1 页 PDF，提交时附在材料首页 | 7 个维度与证据路径一一对应 |
| P2 | 答辩备用 | 准备 5 页「可能被追问」的问答（模型为何 0.5B、为何不用 SQLite、663MB 合理性、隐私如何证明、跨平台账本口径） | 每问 60 秒内可答完并指到文档 |

**国赛评分维度映射**（材料要能一眼对上）：

| 维度 | 现有证据 | 还缺什么 |
| --- | --- | --- |
| 过程可复现（约 25%） | 147 次可达提交、`06-ai-log`、`10-prompts`、`07-reproduce`、MD5 校验 | 推送后 Release 附件；复现录屏（P1） |
| 问题有效性（约 25%） | `09-intro` §01 痛点三段 + 对比表、`cross-platform.md` | 真实用户访谈/问卷（可选加分） |
| 方法创新性（约 20%） | 端侧多 Agent、规则优先 + 模型兜底、账本自检回滚、SDF 液态玻璃四档降级 | 技术文档中的对比实验数据（P2） |
| 工程质量（约 15%） | 2000 条压测、无障碍、构建脚本化、15 页技术文档 | CI（可选）：一个只跑 MD5/页数校验的 workflow |
| 用户体验（约 15%） | 悬浮球六入口、搜索 2.0、今日碎语、深浅色与 320 宽适配 | 视频里的真实操作手感 |

---

## 4. 交接说明：环境、命令与坑

### 4.1 环境与依赖

| 项 | 本轮实际使用 | 说明 |
| --- | --- | --- |
| JDK | 17（`/tmp/toolchain/jdk-17.0.21.1+2`） | **必须 17**；JDK 21/25 会让 d8 或 apksigner 报错 |
| Android SDK | `/tmp/android-sdk`（build-tools 34.0.0、platforms android-34） | 无 Gradle，脚本直接调用 aapt2/javac/d8/apksigner |
| Python | 3.x | 仅用于本地 http 服务与文档构建脚本 |
| Chrome / Chromium | `/opt/google/chrome/chrome` | 生成 PDF、跑无头回归 |
| poppler | `pdftotext` / `pdfinfo` | 文档两遍排版取页码、校验页数 |
| ffmpeg | 系统自带（含 libwebp） | 截图转 webp、图片压缩 |
| Node（可选） | puppeteer-core（临时目录） | 只在本地跑 UI 回归，仓库不依赖 |

### 4.2 构建 APK（可复现命令）

```bash
cd <仓库根>

# 1) 签名材料（不入库；已有可跳过）
export JAVA_HOME=/tmp/toolchain/jdk-17.0.21.1+2
$JAVA_HOME/bin/keytool -genkeypair -keystore android/release.keystore \
  -storetype PKCS12 -alias suiyinji -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass "<你的密码>" -keypass "<你的密码>" \
  -dname "CN=SuiYinJi, OU=Dev, O=WangNichen, L=Nanjing, ST=Jiangsu, C=CN"

# 2) 模型（不入库，必须放在这里才能产出「内置 AI」的包）
#    Qwen2.5-0.5B-Instruct Q8_0 → 675,710,816 字节
cp /path/to/model.gguf android/app/src/main/assets/offline-ai/llm/model.gguf

# 3) 构建
export ANDROID_HOME=/tmp/android-sdk
export PATH="$JAVA_HOME/bin:$PATH"          # 关键：d8 脚本里直接调 java
export KS_FILE="$PWD/android/release.keystore" KS_ALIAS=suyinji KS_PASS="<你的密码>"
./build_apk.sh
# 产物：<仓库根>/suiyinji.apk
```

> `build_apk.sh` 会自动把 `index.html` 同步到 `android/app/src/main/assets/index.html`，所以**不需要手动拷贝页面**；版本号在脚本顶部 `VERSION_CODE=74` / `VERSION_NAME="5.1"`，下次升级改这两行。

### 4.3 签名与证书

- 本轮生成的是**全新发布证书**（与 v5.0 及更早版本不是同一把密钥）：
  `CN=SuiYinJi, OU=Dev, O=WangNichen, L=Nanjing, ST=Jiangsu, C=CN`
  SHA-256：`96286e8e39e16e09d395bdaffc8ed3b79ec3efcc5f8c971173a2410d53d0c295`
- 证书与密码**只存在于本工作区** `android/release.keystore`，已被 `.gitignore` 排除；仓库里没有任何私钥。
- 后果：**v5.0 用户不能直接覆盖安装 v5.1**，必须先导出 JSON 备份 → 卸载 → 安装 → 导入。README、CHANGELOG 与 Release 说明中已写明。
- 若希望以后能覆盖升级，请把这一把 keystore 离线备份好，后续版本继续用它签名。

### 4.4 打包与校验命令

```bash
# 单文件网页版
cp index.html 碎银记V5.1.html

# 作品包（web / apk / docs / screenshots / demo / source）
mkdir -p /tmp/pack/work/{web,apk,docs,screenshots,demo,source}
cp index.html /tmp/pack/work/web/index.html
cp 碎银记V5.1.html /tmp/pack/work/
cp SuiYinJi_v5.1.apk /tmp/pack/work/apk/
cp docs/{09-intro.html,09-intro.md,tech.pdf,05-script.md,07-reproduce.md,10-prompts.md,00-guide.md,06-ai-log.md} /tmp/pack/work/docs/
cp screenshots/*.png /tmp/pack/work/screenshots/
cp demo/subtitle.srt /tmp/pack/work/demo/
cp -r android /tmp/pack/work/source/ && rm -rf /tmp/pack/work/source/android/build \
  /tmp/pack/work/source/android/app/src/main/assets/offline-ai/llm/model.gguf \
  /tmp/pack/work/source/android/release.keystore
(cd /tmp/pack/work && zip -qr <仓库根>/碎银记V5.1.zip .)

# 校验三件套
unzip -p SuiYinJi_v5.1.apk assets/index.html | md5sum   # = md5sum index.html
$ANDROID_HOME/build-tools/34.0.0/aapt2 dump badging SuiYinJi_v5.1.apk | head -2
$ANDROID_HOME/build-tools/34.0.0/apksigner verify --print-certs SuiYinJi_v5.1.apk
```

### 4.5 回归与压测（无头浏览器，可选）

```bash
cd <仓库根> && python3 -m http.server 8130 &     # 本地 http 源（端侧 AI 需要 http，file:// 不行）
# 用 puppeteer-core 打开 http://127.0.0.1:8130/index.html
#   App.closeModal(); App._doLoadDemo();            → 载入 48 笔演示账本
#   2000 条压测：取演示数据复制扩容后调 App.renderBills() / App.renderStats()，读 performance.now()
# 关注：console 0 error、账单渲染 <10ms、搜索 ~3ms、DOM 节点 ~735
```

### 4.6 文档构建（两遍排版，目录自动带页码）

```bash
CHROME=/opt/google/chrome/chrome ./build_docs_pdf.sh
# 内部流程：docs/tech.md → HTML → 打印第 1 遍 → pdftotext 定位各章节页码 → 回填目录 → 打印第 2 遍
# 输出：docs/tech.pdf（当前 15 页）
# 注意：脚本会先删除旧 PDF 再生成，**构建过程中不要提交 docs/tech.pdf**（本轮踩过坑，见 §4.7-6）
```

### 4.7 已知的坑（按踩坑概率排序）

| # | 现象 | 原因 | 处理 |
| --- | --- | --- | --- |
| 1 | `d8: exec: java: not found` | 只设了 `JAVA_HOME`，但 d8 脚本直接调用 `java` | 把 `$JAVA_HOME/bin` 加进 `PATH` 再构建 |
| 2 | APK 663MB，上传/下载都慢 | 端侧模型 Q8_0 共 645MB 随包分发，这是「断网可用」的成本 | 评审场景可只提供网页版 + APK 网盘链接；不要为了好看删模型（会破「内置 AI」承诺） |
| 3 | 旧文档写「487MB / 469MB / Q4_K_M」 | 上一轮口径已被本轮修正 | 全仓已统一为 **663MB APK / 645MB 模型 / Q8_0 / 675,710,816 字节**；若再看到 487/469 属漏改，按此口径修正 |
| 4 | 覆盖安装失败（签名不一致） | 本轮换了新证书 | 先备份再卸载安装；或在 Release 说明中明确「不能直接覆盖」 |
| 5 | keystore 找不到 | 从未入库，`git clean -xdf` 会删掉 | 提前离线备份 `android/release.keystore`；遗失则只能再换一次证书 |
| 6 | `docs/tech.pdf` 在提交里消失 | 构建脚本 `rm -f` 了旧 PDF，恰好此时执行了 `git add -A` | 改动文档后**先构建、再提交**；`git status` 确认 `tech.pdf` 是修改而非删除 |
| 7 | 文档构建报「未找到 pandoc」 | 旧脚本依赖 pandoc，本环境没有 | 已改为 `build_docs_pdf.py`（内置 Markdown 转换），只需 python3 + Chrome + poppler |
| 8 | 图片样式正常但文件 1.4MB+ | 截图以 PNG base64 内联 | 先转 webp（`ffmpeg … -c:v libwebp -quality 74`）再内联，当前整页 456KB |
| 9 | 推送报 `could not read Username` | 环境无 git 凭据 | 用 PAT：`git push https://<user>:<token>@github.com/wangnichen/sui-yin-ji.git HEAD:main`；或先 `gh auth login` |
| 10 | 推送后 Pages 仍是旧内容 | Pages 源是 `/docs` 目录，且发布会延迟 1–3 分钟 | 确认改的是 `docs/09-intro.html`、`docs/app.html`；等 Actions 完成再刷新（带 `?v=2` 破缓存） |
| 11 | 模型下载失败（SSL / 超时） | 直连 huggingface 偶发失败 | 用镜像 `https://hf-mirror.com/...`；下载后校验 `GGUF` 魔数与前 24 字节头 |
| 12 | 介绍页数字与实际不符 | 提交数、代码行数会随开发变化 | 改的是 `docs/09-intro.html` 内的静态文本 + `data-count` 属性；重建流程见 §4.6 之外的手工替换（当前介绍页由模板生成，模板未入库） |

> 关于介绍页模板：本轮介绍页是「模板 + 图片内联」生成的，模板放在临时目录、未入库。**后续如需大改，直接编辑 `docs/09-intro.html` 即可**（图片已是 base64，改文字不影响）；若要做整体重排，建议反过来：抽出 `docs/09-intro.src.html` + 构建脚本入库，避免下次再丢模板。

### 4.8 版本升级时要同步的位置

| 位置 | 内容 |
| --- | --- |
| `build_apk.sh` | `VERSION_CODE` / `VERSION_NAME` |
| `index.html` | `_showWelcome()` 里的版本号与公告文案、`author-ver` 文案 |
| `README.md` | 顶部版本行、评审通道表、下载链接、版本历史表 |
| `CHANGELOG.md` | 顶部索引表 + 新版本章节 |
| `docs/00-guide.md` | 材料清单里的 versionCode |
| `docs/07-reproduce.md` / `docs/tech.md` | 校验命令里的 versionCode 与页数 |
| `docs/09-intro.html` / `docs/09-intro.md` | 版本号、体积、提交数、代码行数 |

---

## 5. 建议执行顺序

按依赖关系排列，每一步都有明确验收，做完即可交给下一位：

| 步骤 | 做什么 | 产出 / 验收 | 预计依赖 |
| --- | --- | --- | --- |
| 0 | 通读本文档 + `README.md` + `docs/00-guide.md` | 能说清 v5.1 与 v5.0 的差异 | 无 |
| 1 | 本地起服务，跑一遍「评审 3 分钟路径」 | 演示账本 48 笔、财务体检、搜索 `>20`、账本自检均正常 | 无 |
| 2 | **推送代码**（§2-A，需要 PAT） | `origin/main` 包含 19 次新提交 | GitHub 凭据 |
| 3 | 等待 Pages 重建，检查两个线上地址 | 介绍页与在线体验均为 v5.1 | 步骤 2 |
| 4 | **创建 v5.1 Release** 并上传三个附件（§2-C） | Release 页可下载，README 链接可达 | 步骤 2 |
| 5 | 复核 Release 附件 MD5 与本地一致（§4.4） | 3/3 一致 | 步骤 4 |
| 6 | 按脚本录制 5 分钟视频（§2-D） | MP4 5:00，含 2:20 AI 协同 | 无（可与 2–5 并行） |
| 7 | 回填视频链接到 `docs/08-video.md` 与 README，重新提交推送 | 文档内链接可点 | 步骤 6 |
| 8 | 按 §3.3 做仓库展示优化（About / Topics / Social preview / README 折叠） | 仓库首页 30 秒可读 | 步骤 2 |
| 9 | 按 §3.2 选 1–2 个 P1 功能迭代（推荐「保存筛选」+「周期账」） | 压测通过、0 error、快照可回滚 | 步骤 1 |
| 10 | 按 §3.1/§3.4 做介绍页与材料打磨（配图、单页自查、复现录屏） | 材料包重新打包并随 Release 更新 | 步骤 3 |
| 11 | 版本升到 v5.2（若步骤 9 有功能改动）：按 §4.8 全量同步、重新构建与校验 | 新 APK 通过 §1.2 全部校验 | 步骤 9 |

---

## 附：关键文件地图

```
index.html                    前端主程序（单文件，10,638 行）
build_apk.sh                  APK 构建（aapt2 → javac → d8 → apksigner）
build_docs_pdf.sh / .py       技术文档 PDF 构建（内置 Markdown 转换，两遍排版）
docs/09-intro.html            作品介绍页（自包含，可离线打开）
docs/09-intro.md              同上的 Markdown 版（7 项要求）
docs/tech.md / tech.pdf       技术文档（15 页，含意图控制图与架构）
docs/07-reproduce.md          10 分钟极速复现 + 一致性校验
docs/10-prompts.md            三组核心功能的 Prompt 迭代记录
docs/06-ai-log.md             十五个完整 AI 协作迭代
docs/05-script.md             5 分钟演示解说词（2:40 功能 + 2:20 AI 协同）
docs/08-video.md              录制参数与镜头清单
docs/00-guide.md              参赛材料清单与提交检查
screenshots/01–24.png         390×844 真机尺寸截图
android/app/src/main/assets/offline-ai/   端侧 AI 运行时 / OCR / （模型需自备）
```

*—— 交接完毕。任何与本文件不一致的地方，以仓库当前代码与 `git log` 为准。*
