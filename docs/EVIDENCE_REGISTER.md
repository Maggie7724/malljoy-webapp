# 证据登记与来源边界

Evidence ID 是可追溯材料的唯一编号，不是可信度背书。研究材料必须确实存在后才能分配 ID。计划中的访谈、参与者和测试不能提前登记成已取得证据。

编号：`EVD-YYYYMMDD-NNN`；测试用 `TEST-YYYYMMDD-NNN`；决策用 `DEC-NNN`。编号一经使用不复用。原始观察、团队解释、用户要求和工程检查分开记录。

本次检查仅覆盖本地仓库，不验证远端是否有额外提交。以下材料均本地保存，尚未 Commit／Push，不等于团队共享备份已完成。

## 已存在材料

<a id="evd-20261110-001"></a>
### EVD-20261110-001 — 本地 Git 审计

- 类型：本次直接工程检查；采集日期 2026-11-10，执行者 Codex。
- 原始材料：[git-history.txt](releases/v0.1-candidate/audit-2026-11-10-01/git-history.txt)、[head-files.txt](releases/v0.1-candidate/audit-2026-11-10-01/head-files.txt)、[git-status-before.txt](releases/v0.1-candidate/audit-2026-11-10-01/git-status-before.txt)、[分支与 Tag 核验](releases/v0.1-candidate/audit-2026-11-10-01/audit-facts.json)。
- 命令：本地 `git log --all`、`git ls-tree -r --name-only HEAD`、`git status --porcelain=v1`、`git branch --show-current`、`git tag --list`；使用单次 safe.directory 参数，不修改 Git 配置。
- 观察：分支 feat/malljoy-mvp；仅一次 Initial commit，完整 Hash `bfae2de1392b1693ebe3cd68a6242b1bfeef9b9c`；HEAD 仅 README；Tag 列表为空。状态记录为管理文档创建前的快照。
- 限制：没有 fetch，不说明 GitHub 远端最新情况；该 Hash 不能用于恢复当前应用。

<a id="evd-20261110-002"></a>
### EVD-20261110-002 — 当前应用源码快照

- 类型：本次直接文件核验；采集日期 2026-11-10，执行者 Codex。
- 原始材料：[source-working-tree.zip](releases/v0.1-candidate/audit-2026-11-10-01/source-working-tree.zip)、[source-manifest.json](releases/v0.1-candidate/audit-2026-11-10-01/source-manifest.json)。
- 范围：src/、public/、HTML、package.json、package-lock.json、Vite／TypeScript 配置和 .gitignore。ZIP 不包含 .git、node_modules、dist、密钥或研究个人信息，不递归打包自身。
- 观察：注册了首页、搜索、发现、详情、导览、设施、活动、路线、个人、偏好原型及 404；数据仍为模拟。保存每个源文件的 SHA-256 与大小，支持后续确认源码是否变化。
- 限制：这是未提交工作树的本地候选快照，没有正式发布 Hash。只能恢复本次源码状态，不能恢复 UI 升级前完整源码；不证明浏览器或游客任务成功。

<a id="evd-20261110-003"></a>
### EVD-20261110-003 — 本次类型与构建检查

- 类型：本次直接工程验证；执行者 Codex。
- 材料：[validation-summary.json](releases/v0.1-candidate/audit-2026-11-10-01/validation-summary.json)、[typecheck-output.txt](releases/v0.1-candidate/audit-2026-11-10-01/typecheck-output.txt)、[build-output.txt](releases/v0.1-candidate/audit-2026-11-10-01/build-output.txt)。JSON 保留实际开始／结束 UTC 时间，日期记录采用 Asia/Shanghai。
- 环境：Windows PowerShell、Node v24.22.1、npm.cmd 12.2.2，已有本地依赖。未修改执行策略，未重新安装依赖。
- 结果：`npm.cmd run typecheck`、`npm.cmd run build` 退出码均为 0；源码快照与检查对象一致，本次未改应用文件。
- 实际工程测试记录：[TEST-20261110-001](testing/TEST-20261110-001.md)，参与者不适用，未收集用户反馈。
- 限制：未运行 npm.cmd ci，不能证明干净环境重建；未重新进行浏览器、真实手机或用户测试。build 产物是临时输出，不作为研究证据。

<a id="evd-20261110-004"></a>
### EVD-20261110-004 — 既有浏览器自动化材料

- 类型：既有本地文件的本次保全；不是本次重新执行浏览器测试，不是真人研究。
- 来源：Git 忽略目录 `.qa/`；本次 2026-11-10 复制到 [ui-upgrade-results.json](releases/v0.1-candidate/audit-2026-11-10-01/ui-upgrade-results.json)、[对应脚本](releases/v0.1-candidate/audit-2026-11-10-01/ui-upgrade-check.cjs)、[较早脚本](releases/v0.1-candidate/audit-2026-11-10-01/browser-check.cjs)。未改原文件。
- 材料记载：14 个地址、六种宽度、搜索／导航／分类／设施／偏好控件、触控尺寸与对比度检查，报告 status 为 passed。
- 限制：原报告未保存应用 Commit、源码 Hash 和完整运行时间链；脚本有本机路径与端口，不能假定其他电脑可直接运行。只记录“既有报告记载通过”，不冒充本次当前快照重新测试通过。执行者及运行环境的独立证明未附，故仍需团队复测。

<a id="evd-20261110-005"></a>
### EVD-20261110-005 — 既有品牌 UI 与偏好页截图

- 类型：视觉材料；本次保全，非真人测试结果。
- 来源：`.qa/home-brand-375.png`、`home-brand-430.png`、`home-brand-1280.png`、`plan-375.png`。
- 副本：[375px 首页](releases/v0.1-candidate/audit-2026-11-10-01/screenshots/home-brand-375.png)、[430px 首页](releases/v0.1-candidate/audit-2026-11-10-01/screenshots/home-brand-430.png)、[桌面首页](releases/v0.1-candidate/audit-2026-11-10-01/screenshots/home-brand-1280.png)、[偏好页](releases/v0.1-candidate/audit-2026-11-10-01/screenshots/plan-375.png)。
- 观察：品牌图标、AI 形象、橙／薄荷视觉和偏好页在材料中可见。全页长截图可能将固定导航绘于截图中部，不单凭该现象断言真实滚动中存在遮挡。
- 限制：截图缺少原始源码 Hash，不能作为精确代码版本证明，也不能证明操作成功或用户偏好。

<a id="evd-20261110-006"></a>
### EVD-20261110-006 — 更早的水蓝版本视觉材料

- 类型：早期本地截图的本次保全，不是一个确认发布版本。
- 副本：[手机首页](releases/v0.1-candidate/audit-2026-11-10-01/earlier-visuals/home-mobile.png)、[桌面首页](releases/v0.1-candidate/audit-2026-11-10-01/earlier-visuals/home-desktop.png)。
- 来源：既有 `.qa/home-mobile.png` 与 `.qa/home-desktop.png`，未覆盖原图。
- 限制：没有相应已提交源码或历史源码快照。可以比较视觉，不能声称保留了该阶段完整可运行代码、研究理由或用户测试结果。

<a id="evd-20261110-007"></a>
### EVD-20261110-007 — 核验前项目文档

- 类型：团队项目背景与实现说明，不是独立研究证据；本次保全日期 2026-11-10。
- 副本：[原 PRD](releases/v0.1-candidate/audit-2026-11-10-01/context/PRD-before.md)、[原 README](releases/v0.1-candidate/audit-2026-11-10-01/context/README-before.md)、[原 AGENTS](releases/v0.1-candidate/audit-2026-11-10-01/context/AGENTS-before.md)、[原数据状态](releases/v0.1-candidate/audit-2026-11-10-01/context/DATA_STATUS-before.md)、[原设计说明](releases/v0.1-candidate/audit-2026-11-10-01/context/DESIGN_SYSTEM-before.md)。
- 观察：描述目标用户、痛点、MVP、模拟数据边界与既有验证声明。
- 限制：文档中的痛点与产品价值仍是 Assumption；本地未找到相应访谈、参与者任务测试、原始问卷或商场正式授权材料。不能把文档声明反复引用当作新的独立证据。

<a id="evd-20261110-008"></a>
### EVD-20261110-008 — 本次来源权限审查及用户线索

- 日期：2026-11-10；类型：直接权限审核请求结果及用户提供线索，不是网页事实采集／用户调研。
- 材料：[来源登记](DATA_SOURCE_REGISTER.md)、[原始审核结果](../data/raw/source-audit-2026-11-10-01.json)、[原始用户线索](../data/raw/manual-candidates-2026-11-10-01.json)、[清洗结果](../data/processed/manual-candidates-2026-11-10-01.json)。
- 事实：网页工具连接失败；对正大与优衣库 robots 各一次直接请求均 TLS 失败，没有取得 HTTP 状态、robots 内容、条款或再利用许可。随即停止，未请求业务页面／内部 API／地图资源，未关闭证书校验或用第三方代理。
- 线索：本次用户提供的地址／时间、地铁、优衣库楼层整理为三条 pending 记录；sourceType=user_provided，sourceUrl 仅为待核验出处；所有正式位置／时间字段和 verifiedAt 为 null。
- 限制：不能判断官网实际 robots 规则或条款内容，不能断言官方禁止／允许采集，不能把用户声明算成核实事实。官网新采集 0 条，允许自动采集来源 0 个（未确认，不代表确认全部禁止）。
- 决策：DEC-006，权限未明则仅离线准备，不发布未核实数据。研究参与者与需求结论均不适用。

<a id="evd-20261110-009"></a>
### EVD-20261110-009 — 数据管道与统一读取层工程验证

- 类型：本次直接工程测试；执行者 Codex；日期 2026-11-10。
- 记录：[TEST-20261110-002](testing/TEST-20261110-002.md)，日志及新源码指纹位于 `docs/testing/data-foundation-2026-11-10-02/`；初轮浏览器材料保留在 `-01/`，不覆盖旧版本归档。
- 范围：离线验证器与去重／名称标准化、来源授权门禁、活动时效、空坐标、前端四状态与原有路由和交互。
- 证据含义：仅证明工程行为和输入隔离，不证明任何商场字段为真或已获得抓取许可。真实事实、地图现况、真人可用性与微信实机仍 Not Tested。

## 后续证据登记模板（原模板保留）

| 字段 | 填写要求 |
| --- | --- |
| Evidence ID | 材料实际产生后分配唯一编号 |
| 类型 | 用户访谈 / 任务测试 / 实地观察 / 官方资料 / 团队要求 / 工程检查 / 视觉材料 |
| 日期、采集者、保管者 | 真实信息；未知写待补，记录时区 |
| 版本／Commit／快照 | 真实 Hash 或候选快照 SHA-256，不写伪造 Hash |
| 原始材料链接 | 仓库内相对路径或权限受控且团队可访问的引用 |
| 同意与匿名化 | 是否同意记录、使用和课程展示；不要写姓名、电话、微信 ID |
| 观察／引用 | 引用需对应真实笔记或录音位置；解释分开写 |
| Findings | 该材料直接支持什么，不能支持什么 |
| Decision / Test / Iteration | 相应编号与链接 |
| 质量与限制 | 样本、情境、偏差、缺失和冲突；没有做就写 Not Tested |

原始记录保留只读副本，分析另存文件；勘误追加日期和原因。不将带个人信息的原始访谈直接放入 Git。无公开同意的材料采用受控保存，登记可供授权成员查阅的匿名索引。

## MJ-3D · 产品输入
用户指定的 public/guide3d.html。商户目录参考 https://superbrandmall.com/cn/ ，布局和客流模拟，非用户测试。
