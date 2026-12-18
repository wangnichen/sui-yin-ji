# 碎银记

**v5.0 参赛版** · MIT License · Android 8.0+ / 现代浏览器 · 零账号 · 零云端 · 零外部请求

**v5.0 国赛参赛版** · 一款纯本地运行的记账应用：零账号、零云端、零框架依赖，账目数据永不离开你的设备。

**🏆 2026 年度全国大学生计算机应用能力与数字素养大赛暨第九届传智杯 · AI 创新应用挑战赛 B 组省赛三等奖**（证书编号 CZB10039G013701，指导教师 朱慧）
内置端侧离线 AI——拍小票自动记账、自然语言对话记账、AI 理财报告，推理全程不发出任何网络请求。

> **作者**：三江学院 · 计算机科学与技术 · 大一在读。一个人写、一个人维护，数据只存在你的设备里。
>
> **作品介绍文档**：[在线版](https://wangnichen.github.io/sui-yin-ji/09-intro.html) · [Markdown](docs/09-intro.md)（按 Vibe Coding 赛道要求与 5 项评分维度组织）

## 评审快速通道

| 3 分钟看到什么 | 入口 |
| --- | --- |
| 在线作品介绍（赛道要求 + 评分维度 + 技术架构 + 对比 + FAQ） | <https://wangnichen.github.io/sui-yin-ji/09-intro.html> |
| 直接体验网页版（零安装，含演示账本） | <https://wangnichen.github.io/sui-yin-ji/app.html> |
| 直接下载 APK（点击即下） | [SuiYinJi_v5.0.apk](https://github.com/wangnichen/sui-yin-ji/releases/latest/download/SuiYinJi_v5.0.apk) |
| 安装 APK / 下载完整包 | [Release v5.0](https://github.com/wangnichen/sui-yin-ji/releases/tag/v5.0) |
| 仓库主页 | <https://github.com/wangnichen/sui-yin-ji> |

最快的评审路径：打开网页版 → 首次弹窗点「载入演示账本」→ 统计页「财务体检」→ 右下角 AI 中枢 → 我的 → 数据备份。全程不用注册、不用输入任何数据。网页版不含 470MB 端侧模型，记账、统计、预算、演示账本与财务体检全部可用。

## 赛道要求对照（传智杯 Vibe Coding 赛道）

| 官方要求 | 本作品对应材料 |
| --- | --- |
| 2.1 代码仓库 Public + 细粒度提交 | 137 次提交；`git log` 逐条说明改了什么、为什么；早期历史见 tag `1.0` / `2.0` / `2.2` / `2.5` |
| 2.1 AI 对话历史（≥3 个核心迭代完整 Prompt 链） | [06-ai-log.md](docs/06-ai-log.md) 的「评审速查」直接列出迭代十六 / 十七 / 十八，含原始 Prompt、AI 输出、人工纠偏、验证 |
| 2.2 复现性声明 + 10 分钟极速复现 | [07-reproduce.md](docs/07-reproduce.md) 开头的「10 分钟极速复现」+ 本文「10 分钟复现指南」；环境、依赖、环境变量模板齐全 |
| 2.3 演示视频 5–8 分钟、AI 协同 ≥2 分钟 | [08-video.md](docs/08-video.md) + [05-script.md](docs/05-script.md) + [subtitle.srt](demo/subtitle.srt)（当前 5:00，AI 协同段 3:00–5:00） |
| 2.3 技术文档 PDF ≤30 页 | [tech.pdf](docs/tech.pdf)（18 页，含意图控制策略、架构约束、可复现性论证） |
| 评分五维 | 在线介绍页的「赛道评分维度对照」：过程 25 / 问题 25 / 创新 20 / 工程 15 / 体验 15，逐条对应证据 |

## 从 7 月 19 日 22:09 说起

2026 年 7 月 19 日，高考结束后的暑假。我想找一个记账 App，连续试了几个：要手机号注册、要通讯录权限、要把账单上传到云端。一个只是想知道「这个月钱花哪了」的人，为什么要把最私人的数据交出去？

那天晚上 22:09，我敲下第一个 commit，只有一个两行的 README；三分钟后上传第一版代码：2882 行 HTML、206 行 Java 桥接、一个打包脚本，以及一个 **734KB 的 APK**。当时的 README 里写着：「刚刚走完高考的独木桥，在漫长的暑假里，用代码打磨了这个小工具。没有 KPI，没有投资人，只有一颗想让你用得顺手的心。」

后来的五个月，这个暑假里的小工具被一次次「如果……会不会更好」推着长大：

| 时间 | 里程碑 |
| --- | --- |
| 2026-07-19 | 第一个 commit；同日上传 v1.4（734KB） |
| 2026-09-29 | v2.0 / v2.2：紫色液态玻璃、沉浸式页面 |
| 2026-10-07 | v2.5：端侧离线 OCR + LLM 记账上线 |
| 2026-10-13 | 重建 main 版本基线，开始细粒度提交 |
| 2026-11-15 | v3.0：预算管家、本地快照、账单 CSV 导入 |
| 2026-12-03 | v3.5 / v3.6：液态玻璃 v5/v6、AI 悬浮球与 AI 中枢 |
| 2026-12-06 | v4.0：心愿冷静期、AA 分账、借还、文件备份、主动洞察 |
| 2026-12-12 | v5.0：AI / OCR / 头像全链路巡检，介绍页压缩，版本体系升级 |
| 2026-12-17 | v5.0：Qwen3.5-0.8B 端侧模型、省钱实验室、端侧 AI 体检、对话即记账（极简写法 + toast 撤销）、介绍页首屏三机直嵌 |

137 次提交里，没有一次是「一次性倒进去的大礼包」：每条提交信息都写清楚改了什么、为什么改；每次 AI 协作都保留原始 Prompt、AI 输出、人工纠偏与验证证据（见 [AI 协作记录](docs/06-ai-log.md)）。这就是一个普通大一学生，用一个暑假和之后的每个周末，把「突发奇想」做成「可以交给别人用」的全部过程。

> **历史基线说明**：2026-07-19 的 `ff8a6be` 是初始提交；7–9 月历史保留在 tag `1.0` / `2.0` / `2.2` / `2.5`。10 月 13 日 `e274d6b` 以 v2.0 基线重建 main，之后每次功能或 AI 协同对应一次独立提交。`git log --all --graph --decorate` 可同时看到两段历史，不存在「一个 InitCommit 装下全部功能」。

<p align="center">
  <img src="screenshots/02.png" width="170" alt="记账页">
  <img src="screenshots/04.png" width="170" alt="统计页">
  <img src="screenshots/11.png" width="170" alt="AI 中枢">
  <img src="screenshots/15.png" width="170" alt="数据备份">
</p>
<p align="center"><sub>记账页 · 统计页 · AI 中枢 · 数据备份（完整 23 张见 <a href="screenshots/">screenshots/</a>）</sub></p>

## 它解决什么问题

记账应用的两个老大难：

1. **云端记账不放心**。账目是最私人的数据之一，主流 App 却普遍要求登录、上传、分析。碎银记把所有数据锁在浏览器 localStorage，删应用即删数据，无任何遥测与上报。
2. **手动记账坚持不下去**。碎银记把 OCR 和大模型直接装进手机（WASM 本地推理）：拍一张小票、或说一句「昨天打车花了 23」，AI 在本地完成识别、解析与理财报告生成——断网也能用。

## 为什么不是支付工具的附属功能

一个常见的疑问是「支付后没人会再手动记账，这类功能应该由支付工具或银行来做」。前半句完全正确，所以碎银记**不做手动输入**；后半句的前提值得商榷：

- **每一家支付机构只看得见自己平台的流水**：微信看不到支付宝、支付宝看不到微信、银行只看得见卡（看不到零钱/余额宝/花呗/食堂卡）。
- 用户真正的问题是「我这个月到底一共花了多少」——答案分散在 3~5 个互不通信的 App 里，**没有任何一家有动机和权限去汇总竞争对手的数据**。
- 所以能回答这个问题的，只有用户自己，或一个**中立、本地、不依赖平台授权的第三方工具**——这正是碎银记。

碎银记的做法是走平台官方出口（账单导出），在本机解析、汇总、决策，数据不出手机。产品上体现为**跨平台账本**与**年度账单**：一屏看到微信、支付宝、手动三类支出的合计与占比——这是任何单一支付 App 都给不出的数字。完整说明见 [跨平台记账的价值](docs/cross-platform.md)。

## 功能一览

- **记账核心**：支出 / 收入、分类（可不选＝真未分类）、备注、日期补记、预算、储蓄目标
- **端侧离线 AI**：PP-OCRv6 tiny 小票识别 + Qwen3.5-0.8B（IQ4_XS，实际模型文件 492,605,696 字节）对话记账与理财报告，wllama（llama.cpp WASM）推理
- **AI 三师会诊（多 Agent 财务看板）**：记账师 / 分析师 / 毒舌教练三位端侧顾问依次会诊同一账本，泳道看板呈现流水线状态与逐 token 流式输出，主持人自动合并为 3 条行动清单
- **AI 悬浮球 + AI 中枢**：像系统悬浮球一样**按住拖动、松手贴边停靠（正常 56px，不缩放不半隐）**，位置与所在边记住，横竖屏自动回夹；**「我的 → 悬浮球」可一键开关，并提供紫曜 / 鎏金 / 青瓷 / 暮夜四套玻璃皮肤**；**打开中枢关闭后、拖拽被系统手势打断时都会自动回贴边**；**页面滚动时只轻微变淡、不再忽大忽小**；球面图标为「玻璃硬币」——¥ 主字刻在球面、右上四芒金星点出 AI 灵感；球体走全站同一套 **SDF 液态玻璃折射**（圆形位移图 + 三通道色散 + 菲涅尔高光，高光跟手、拖拽轻微形变），低配/门控失败自动退回普通玻璃；点开是一屏 AI 能力面板——理财报告、三师会诊、对话追问、省钱实验室、拍照识别、文字导入、账单 CSV、模型体检八个入口，带**模型状态、一键预热与模型自检**、上次使用记忆
- **作品名片与分享**：开机欢迎页新增「在线介绍文档 / GitHub 仓库」两行，**点击整行复制、↗ 直接打开**；「分享碎银记」可分别分享软件网页版、介绍网站与仓库，Android 走系统分享面板，其他环境自动复制链接；顶栏「作品介绍」方块点击直接弹出这张名片
- **AI 对话与报告增强**：14 类问题本地秒答（花哪了 / 最大一笔 / 今天花了多少 / 预算剩余 / 记账习惯 / 收入结余 / 省钱建议 / 分类占比 / 奶茶外卖等专项词 / 比上月同期 / 最贵一天 / 最贵一周 / 少花 X% 推演 / 拿铁因子），10 个快捷问题；理财报告新增「本月最该做的一件事」，直接算出最大分类压 10% 能省多少钱；三师会诊的兜底结论改为按账本数据生成
- **省钱实验室（What-if 推演）**：选一个分类、拖动 10%–50%，实时算出每月 / 每年能多存多少，换算成奶茶与食堂，并自动关联预算与存钱目标；可选「AI 教练点评」，Android 版由端侧模型生成一句可执行建议
- **端侧 AI 体检**：一屏展示当前模型（Qwen3.5-0.8B · IQ4_XS，约 470MB）、OCR、推理引擎、上下文与「外部域名请求 0 条（Resource Timing 实时审计）」；点「开始自检」让模型在本机回一句「推理正常」并显示耗时，把「断网可用」变成可验证的演示
- **对话即记账（确认后才写入）**：在「问问 AI」里说「帮我记一笔：昨天打车 23」，本地规则 0 秒解析出类型 / 金额 / 分类 / 日期并弹出确认卡，也可以直接输入「打车 23」；点「确认记账」才写入账本，写错可当场撤销（确认成功的 toast 同样带「撤销」）；解析不出金额时只给示例，不加载 470MB 模型，模型不直接改账本
- **拿铁因子与记账撤销**：统计页自动识别当月「单笔 ≤30 元、同分类 ≥5 笔」的小额高频支出并给出减半后的年省金额；记账成功后 5 秒内可一键撤销，撤销会同步刷新今日收支、账单与统计
- **订阅管家**：会员、月租、话费这类每月固定扣款集中管理，记名称/金额/扣款日；到期点「记一笔」按当天入账，本月已记自动置灰防重复，主页显示每月合计
- **主动消费洞察**：记账当下做同分类异常检测（超过均值 2.5σ 且金额 ≥50 元时提示），统计页汇总本月异常；自动发现跨 3 个月稳定出现的固定支出（房租、会员），一键加入订阅管家。全部端侧统计，不依赖模型
- **财务体检**：统计页一键查看本月 0–100 分体检，拆成储蓄能力、预算遵守、记账连续、消费结构、固定支出五项；每项配一条可执行建议，评分环与进度条直观呈现。纯本地规则，不调用模型
- **演示账本**：首次欢迎弹窗或「我的 → 演示账本」一键载入 48 笔最近 30 天的示例账目，以及订阅 / 心愿 / 借还 / 快捷记账示例，评审无需手动输入就能看到完整界面；**载入后统计页顶部出现「演示账本已载入」状态条与「清除演示」按钮，我的页开关同步亮起**，随时一键清除，不动真实数据
- **借还记录**：室友 AA、朋友借钱的独立小账本，借出/借入分开记、按天汇总「待收回 / 待归还」，还清一键结清，与日常收支互不混淆
- **AA 分账**：输入总额、人数、附加费，实时算出每人应付；「只记我这份」直接入账，「我垫付了」顺手生成借出记录——聚餐、合租、拼单不用再手算
- **心愿冷静期**：想买的东西先放进冷却期（3/7/14/30 天），到期再决定——「还想要」一键记支出，「不想要了」累计成「帮你省下 ¥X」，把冲动消费变成可回看的决定
- **自定义分类**：记账页分类网格末尾「＋」建专属分类（宠物、旅行、恋爱…），名称/图标/颜色自选，上限 12 个；账单、筛选、饼图、AI 报告、CSV 全链路自动生效，删除时关联账目自动转未分类
- **技巧提示轮播**：记账页支出/收入与时钟之间一条窄提示，18 条功能入口小贴士，4.6 秒自动切换、点击立换；擦除/左右滑/上下滑/缩放/3D 翻页五种动画轮换，离开页面自动暂停
- **连续记账打卡**：碎银时钟实时显示「🔥连续 N 天」，数据不变不重算（与今日支出同键缓存）
- **月度战报**：AI 报告一键生成 600×900 分享卡，含收支、结余、支出 TOP3、最该做的一件事与最大一笔，可保存 PNG 分享
- **统计可视化**：饼图、趋势、分类排行、时光轴、星图、万花筒、月度 AI 报告、记账人格测试
- **预算管家**：月末日均外推预测、今日安全可花额度、三色超支预警，与 AI 报告上下文联动
- **快捷记账条**：把「吹头发 ¥30」「午饭 ¥15」这类固定开销做成「记一笔」上方的宽卡双列，一眼可见、点一下就记一笔（带按压缩放 + 高亮反馈）；右上角「管理」可逐条增删，不再藏在折叠面板里
- **本地自动快照**：每天自动留一份含账本/预算/资料的完整快照，保留份数随账目量自动收紧（7/5/3 份）；恢复前再存一份「恢复前快照」，误删都能一键回滚
- **文件备份（可带走 · 可分享）**：账本可导出成 JSON 存进手机「下载」目录，或直接调系统分享发微信 / QQ / 邮件；换机时选文件即可恢复。备份含账本、预算、资料与心愿 / 借还 / 订阅 / 常记项 / 自定义分类 / 时间胶囊 / 商户记忆七类扩展数据，导入前先预览记录数与日期范围，确认才覆盖。文件落在存储卡上，不占应用空间，数据全程不出设备
- **液态玻璃 UI**：SDF 位移场实时重采样背景 → 透镜扭曲 + 三通道色散彩边 + 菲涅尔边缘高光 + 按压弹簧形变，覆盖 Dock/弹层/toast；v5 再加背景纵深（固定渐变 + 天光 + 收敛层）、`lg-lite` 低配档（模糊 14→9px、砍两层常驻玻璃）、极光动画前后台暂停；v6 把全站圆角提升到「卡片 26px / 弹层 30px / Dock 32px」的大 R 角体系，并在 ≥700×640 的桌面/大平板上呈现 44px 圆角的悬浮屏。启动 2.5s 后 32 帧帧耗时门控，低端机自动降级为普通毛玻璃。原理与调参见 [液态玻璃实现说明](docs/glass.md)、[设备适配与性能说明](docs/performance.md)
- **分类图标圆盘**：记账页分类图标落在分类色半透明圆盘上，与账单行图标同一视觉语言；选中加主题色描边，整页分类一眼可辨
- **iOS 式视觉**：靛紫主色 `#6259D6` + `#F2F2F7` 分组背景 + 实心白卡 + 淡紫描边；深色用冷黑底 `#0C0C12` / 紫调卡片 `#1A1A21` / 提亮主色 `#8B82F0`
- **手感细节**：果冻 Dock 滑块、支出/收入滑块 1:1 跟手拖动、横滑方向锁定（弧度手势容错）、过中线触觉反馈
- **其他**：深浅色自动秒切、本地时间碎银时钟（零外部请求）、CSV 导入导出、头像裁剪
- **零手动输入四条通路**：微信 / 支付宝官方账单 CSV 一键导入（自动适配新旧列名、UTF-8/GBK 编码、按交易单号去重）· 截图 OCR · 剪贴板支付通知识别 · 固定开销一键记账
- **认人记账**：商户分类记忆——某商户改过一次分类，之后导入/识别自动套用（上限 300 个）
- **快捷记账支持收支双向**：固定开销可设为收入或支出，用颜色与正负号区分；截图识别自动判断收支方向并提取交易时间
- **跨平台账本**：微信 / 支付宝 / 手动三类支出各自的金额、笔数与占比，一屏合成一本总账
- **年度账单**：本年支出/收入/结余、日均、Top 分类与商户、最大一笔、最费钱月份、平台构成，可复制分享

## 交付材料索引

| 材料 | 位置 | 说明 |
| --- | --- | --- |
| 网页版（可直接运行） | [`index.html`](index.html) | 单文件，双击或用本地 http 打开 |
| 在线体验（GitHub Pages） | <https://wangnichen.github.io/sui-yin-ji/app.html> | 浏览器直接打开，含演示账本，适合评审快速体验 |
| 作品介绍文档 | [在线版](https://wangnichen.github.io/sui-yin-ji/09-intro.html) · [`09-intro.md`](docs/09-intro.md) | 按 Vibe Coding 赛道要求与 5 项评分维度组织：赛道对照、详情、亮点、AI 落地、关键技术、图片、获奖、原创说明 |
| Android 安装包 | [Release v5.0 附件](https://github.com/wangnichen/sui-yin-ji/releases/tag/v5.0) `SuiYinJi_v5.0.apk` | versionCode 77，内置端侧模型，约 488MB |
| 构建脚本 | [`build_apk.sh`](build_apk.sh) | 无 Gradle，aapt2 → javac → d8 → apksigner 四步完成 |
| 提交说明 | [`docs/00-guide.md`](docs/00-guide.md) | 官方要求对照、材料清单、提交前检查 |
| 技术文档 | [`docs/tech.pdf`](docs/tech.pdf) | 架构、核心实现、端侧 AI、Prompt 与 AI 协同、可复现性、工程化 |
| 复现性声明 | [`docs/07-reproduce.md`](docs/07-reproduce.md) | 环境、依赖清单、环境变量模板、复现步骤与一致性校验 |
| AI 协同对话记录 | [`docs/06-ai-log.md`](docs/06-ai-log.md) | 十八个完整迭代；开头「评审速查」含 3 条完整 Prompt 链（原始 Prompt / AI 输出 / 人工纠偏 / 验证） |
| 性能与适配 | [`docs/performance.md`](docs/performance.md) | 适配断点、性能预算、降级策略与实测数据 |
| 演示脚本 | [`docs/05-script.md`](docs/05-script.md) | 5 分钟解说词（3 分钟功能 + 2 分钟 AI 协同），字幕见 [`demo/subtitle.srt`](demo/subtitle.srt) |
| 截图 | [`screenshots/`](screenshots/) | 二十三张 390×844 界面截图（欢迎页 / 浅色 / 深色 / AI 中枢 / 借还 / AA 分账 / 心愿冷静期 / 分类管理 / 订阅管家 / 战报 / 分段选择器 / 文件备份 / 省钱实验室 / 端侧 AI 体检 / 对话即记账） |

## 10 分钟复现指南

### 方式一：浏览器直接运行（约 1 分钟）

在线体验：<https://wangnichen.github.io/sui-yin-ji/app.html>（含演示账本，适合评审）。

本地运行：

```bash
git clone https://github.com/wangnichen/sui-yin-ji.git
cd sui-yin-ji
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

无需安装任何依赖。端侧 AI 因 COOP/COEP 隔离要求需经 http 访问，其余功能直接双击 index.html 也可运行。

### 方式二：构建 Android APK（约 10 分钟）

环境要求：JDK 17、Android SDK（build-tools 34.0.0 与 platforms android-34）。无需 Gradle——构建链（aapt2 → javac → d8 → apksigner）全部由一个 bash 脚本驱动：

```bash
# 1. 生成自己的签名 keystore（不入库；已有可跳过）
keytool -genkeypair -v -keystore android/release.keystore \
  -alias suyinji -keyalg RSA -keysize 2048 -validity 10000

# 2. 设置环境变量
export ANDROID_HOME=$HOME/Android/Sdk     # 指向 Android SDK
export JAVA_HOME=/usr/lib/jvm/jdk-17      # 指向 JDK 17（勿用 JDK 25）
export KS_PASS=你的keystore密码
# 可选：生成兼容 v3.0 覆盖安装的包（需要旧 keystore，仅发布者持有）
# export OLD_KS_FILE=/path/to/v3-release.keystore
# export OLD_KS_PASS=旧keystore密码

# 3. 一键构建（自动同步页面 → 编译资源 → javac → d8 → 签名）
./build_apk.sh

# 4. 安装
adb install suiyinji.apk
```

### 方式三：直接用 V5.0.zip（无需构建）

不想装 JDK / Android SDK 的话，[Release v5.0](https://github.com/wangnichen/sui-yin-ji/releases/tag/v5.0) 已提供构建好的产物：

```bash
# 1. 下载（浏览器打开亦可）
curl -LO https://github.com/wangnichen/sui-yin-ji/releases/download/v5.0/SuiYinJi_v5.0.apk

# 2. 校验签名与版本号
apksigner verify --print-certs SuiYinJi_v5.0.apk
aapt2 dump badging SuiYinJi_v5.0.apk | head -2      # 应显示 versionCode='77'

# 3. 校验「包内页面 = 仓库页面」（防传输损坏 / 确认构建一致）
unzip -p SuiYinJi_v5.0.apk assets/index.html | md5sum
md5sum index.html                                  # 两行应完全一致
```

网页版同理：直接打开 Release 里的 `V5.0.html`，或解压 `V5.0.zip` 按目录取用（`apk/`、`web/`、`docs/`、`screenshots/`、`demo/`、`source/`）。

> **升级安装注意（签名链实测）**：v5.0 的 v3 签名使用新证书并内置「v3.0 旧证书 → v5.0 新证书」轮换证明（`android/signing-lineage.bin`）。
>
> | 已安装版本 | 直接覆盖到 v5.0 | 说明 |
> | --- | --- | --- |
> | v3.0（旧证书） | 可直接覆盖（全部 Android 版本） | v1/v2 用旧证书、v3 带轮换证明；Android 9+ 走 v3，Android 8 及以下走 v2 |
> | v4.0（新证书） | Android 9+ 可直接覆盖；Android 8 及以下需卸载重装 | Android 8 及以下请先导出备份，卸载旧版后再安装 v5.0 并恢复 |
>
> 历史版本 v3.0 → v4.0 的直装包未带轮换证明，会提示签名不一致；请**直接安装 v5.0**，不要先装 v4.0。装前都建议在「我的 → 数据备份与恢复」导出一次 JSON。

### 常见问题（构建踩坑）

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| `d8` 报错 / 构建中途退出 | JDK 版本过高（如 25）与 build-tools 34 不兼容 | 切到 JDK 17：`export JAVA_HOME=/path/to/jdk-17` |
| `apksigner sign` 报 `Not an RSA private key` | 新版 JDK 读 PKCS12 keystore 的私钥格式不兼容 | 用 openssl 手工导出再签（见下） |
| `aapt2: command not found` | `ANDROID_HOME` 没指向 SDK，或 build-tools 未装 | 确认 `$ANDROID_HOME/build-tools/34.0.0/aapt2` 存在 |

JDK 25 下手工签名（`build_apk.sh` 会先产出未签名的 `android/build/apk/base.apk`）：

```bash
openssl pkcs12 -in android/release.keystore -passin pass:$KS_PASS -nokeys -clcerts \
  | openssl x509 -outform DER -out /tmp/cert.der
openssl pkcs12 -in android/release.keystore -passin pass:$KS_PASS -nocerts -nodes \
  | openssl pkcs8 -topk8 -nocrypt -outform DER -out /tmp/key.der
$ANDROID_HOME/build-tools/34.0.0/apksigner sign \
  --key /tmp/key.der --cert /tmp/cert.der \
  --out suiyinji.apk android/build/apk/base.apk
```

### 依赖清单

| 复现层级 | 依赖 | 版本要求 | 说明 |
| --- | --- | --- | --- |
| 浏览器运行 | 现代浏览器 | Chrome 90+ / Edge 90+ / Safari 15+ 等 | **零第三方依赖**：无 npm、无 node_modules、无构建步骤 |
| APK 构建 | JDK | **17**（勿用 JDK 25） | JDK 25 与 build-tools 34 的 d8 不兼容（实测踩坑，见 CHANGELOG v2.x） |
| APK 构建 | Android SDK build-tools | 34.0.0 | 需要 aapt2 / apksigner |
| APK 构建 | Android SDK platforms | android-34 | javac 编译 android.jar |
| APK 构建 | adb | platform-tools | 仅安装调试用 |
| 可选：AI 运行时重组 | Node.js + esbuild | Node 18+ | `node tools/build-offline-ai.mjs` |
| 可选：端侧模型 | model.gguf（470MB）、PP-OCR 模型 | — | 体积大不入库，放置路径见 `android/app/src/main/assets/offline-ai/README.md` |

### 环境变量模板

浏览器方式（方式一）**无需任何环境变量**；APK 构建需要以下三项。复制为 `.env` 或直接 export：

```bash
# ===== APK 构建环境变量模板 =====
export ANDROID_HOME=$HOME/Android/Sdk     # Android SDK 根目录（含 build-tools/34.0.0）
export JAVA_HOME=/usr/lib/jvm/jdk-17      # JDK 17 路径（勿用 JDK 25：与 build-tools 34 d8 不兼容）
export KS_PASS=你的keystore密码            # 签名 keystore 密码（自行 keytool 生成，不入库）

# 可选：adb 不在 PATH 时
# export PATH=$ANDROID_HOME/platform-tools:$PATH

# 无默认值，缺失时 build_apk.sh 会给出明确报错提示
```

### （可选）重新组装端侧 AI 运行时

`android/app/src/main/assets/offline-ai/` 已包含组装好的运行时（单 ESM bundle）。如需自行重新打包：

```bash
node tools/build-offline-ai.mjs   # 依赖 esbuild
```

OCR / LLM 模型文件体积较大，不入 git 仓库（.gitignore 已排除），放置说明见 `android/app/src/main/assets/offline-ai/README.md`。

## 技术架构

```
┌─ Android WebView 壳（com.xiaozhangben.app）
│    手写构建链 aapt2 → javac → d8 → apksigner，不用 Gradle，构建只跑一个 bash 脚本
│    壳层只做三件事：相册/相机本地文件桥、生命周期省电（后台暂停定时器与渲染）、返回键接管
├─ 单文件前端 index.html（约 641KB、10,987 行）
│    零框架、零构建、零外部请求；localStorage 持久化 + 数据版本号渲染缓存
└─ 端侧 AI 运行时（assets/offline-ai/，单 ESM bundle）
     PP-OCR（OCR）+ ONNX Runtime Web + wllama（llama.cpp WASM）
     本地 http 源 + COOP/COEP 隔离，推理全程零网络请求，模型分块 Range 读取不整包驻留内存
```

## 技术选择说明

本项目**有意选择零框架单文件 + Android WebView 壳**，这是主动的设计决策：

| 维度 | 常见做法 | 本项目的选择与理由 |
| --- | --- | --- |
| 10 分钟复现 | 需 npm/pnpm 安装依赖、构建打包 | 单文件零依赖：`git clone` + 一条 `python3 -m http.server` 即跑，双击 index.html 也能用 |
| 移动端交付 | Flutter / React Native 或 Web 套壳 | 直接复用系统 WebView：壳层仅 3 个 Java 文件，无框架运行时开销，minSdk 21 老设备可用 |
| 性能与兼容 | 依赖框架版本与 polyfill 策略 | 代码里逐一兜底老 WebView 缺陷（无 PointerEvent 的 touch 适配、清除可选链 SyntaxError） |
| 端侧 AI | 通常接云端大模型 API | 0.8B 模型 + OCR 直接打包进 APK，WASM 本地推理，零网络请求 |

一句话：**框架解决的是规模化协作的工程问题，本项目要解决的是「数据不出手机的可信记账」；在后一个目标下，零依赖单文件反而是最优解。**

## 合规声明

- 所有数据仅存于设备本地（localStorage），应用不请求任何云端接口、不采集任何用户数据
- 应用内不含任何商业推广、付费引导或收款内容
- 签名 keystore 与密码不进入仓库，由构建者自行提供

## 版本历史

版本号即里程碑：**v5.0 国赛参赛版（当前）**、**v4.0 历史版本（国赛初版 / 省赛版）**，更早的版本按 vX.Y 排列。

| 版本 | 阶段 | 主题 |
| --- | --- | --- |
| [v5.0](CHANGELOG.md#v5-0) | 国赛参赛版（当前发布） | Qwen3.5-0.8B 端侧模型、省钱实验室、端侧 AI 体检、对话即记账（极简写法 + toast 撤销）、介绍页首屏三机直嵌 |
| [v4.0（国赛初版）](CHANGELOG.md#v4-0-g) | 历史版本（已被 v5.0 取代） | 心愿冷静期、AA 分账、借还记录、连续记账打卡、悬浮球滚动让路 |
| [v4.0（省赛）](CHANGELOG.md#v4-0-s) | 省赛参赛版 | AI 悬浮球与 AI 中枢、液态玻璃、参赛材料体系、订阅管家、月度战报 |
| [v3.6](CHANGELOG.md#v3-6) | AI 中枢 | AI 悬浮球 + 液态玻璃 AI 中枢、AI 能力一屏直达 |
| [v3.5](CHANGELOG.md#v3-5) | 视觉体系 | 液态玻璃 v5/v6、大圆角体系、桌面悬浮屏、顶栏北京时间到秒 |
| [v3.0](CHANGELOG.md#v3-0) | 稳定基线 | 预算管家、本地自动快照、端侧 AI 按需加载、账单 CSV 导入 |
| [v2.9](CHANGELOG.md#v2-9) | 手感 | 滑块按住拖动、横滑方向锁定放宽 |
| [v2.8](CHANGELOG.md#v2-8) | 数据准确性 | 不选分类＝真未分类 |
| [v2.7](CHANGELOG.md#v2-7) | 补记体验 | 补记后日期不跳回今天 |
| [v2.6](CHANGELOG.md#v2-6) | 导航 | Dock 滑块越界/多指/指针捕获修复 |
| [v2.5](CHANGELOG.md#v2-5) | 视觉/性能 | 液态玻璃增强、Dock 触控光斑、定时器治理 |
| [v2.0 ~ v2.0.4](CHANGELOG.md#v2-0) | 主题成型 | 沉浸式页面、紫色液态玻璃、SDF 边缘折射、碎银时钟 |
| [v1.0 ~ v1.5](CHANGELOG.md#v1-0) | 起点 | 基础记账 → 碎银创想 |

每一次改动的**现象、根因、修复方案与实测结论**都记录在 [CHANGELOG.md](CHANGELOG.md)，完整需求与纠偏过程见 [docs/06-ai-log.md](docs/06-ai-log.md)。
