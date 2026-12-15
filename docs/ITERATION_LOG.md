# MallJoy 迭代记录

日期统一采用 Asia/Shanghai。每一行代表一次有边界的迭代或待验证事项，而非自动等于一个发布版本。缺少信息填写“无 / 待补”，不捏造研究、负责人或提交。

Status 可用：Planned / In Progress / Implemented - Awaiting Validation / Engineering Verified - Awaiting Acceptance / Accepted / Released / Blocked / Superseded。Assumption 是假设标记；Not Tested 是测试状态，不可写为通过。

## 当前与补记记录

下列补记依据当前文件和本地 Git 核验，原始开发开始日期、历史分段及团队 Owner 未完整留存。技术证据只能证明工程现状，不能验证游客需求或课程假设。

| Version | Date | Original Assumption | Evidence ID | Findings | Decision | Implementation | Validation | Owner | Status | Git Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v0.1-candidate / 当前原型补记 | 2026-11-10（记录日期，非确认发布日） | 历史原始假设未留存；Assumption：一体化入口能减少游客找信息的成本 | [EVD-20261110-002](EVIDENCE_REGISTER.md#evd-20261110-002)、[EVD-20261110-007](EVIDENCE_REGISTER.md#evd-20261110-007)；需求研究无证据 | 代码包含搜索、分类、演示详情、路线、导航和偏好原型；现有 PRD 为团队描述，不是访谈 | DEC-002 / DEC-003：保留清晰标记的模拟原型，暂不承诺真实导航与推荐 | 见候选版 RELEASE 的路由清单和源码快照 | 本次工程检查通过；真人测试 Not Tested；用户验收待确认 | 历史开发负责人未记录；本次核验 Codex；团队 Owner 待认领 | Engineering Verified - Awaiting Acceptance | UNCOMMITTED；基础 HEAD 不含应用源码 |
| v0.1-candidate / 品牌 UI 现状补记 | 2026-11-10（记录日期） | Assumption：品牌形象与更清楚的层级能帮助游客理解产品；未经用户验证 | [EVD-20261110-002](EVIDENCE_REGISTER.md#evd-20261110-002)、[EVD-20261110-004](EVIDENCE_REGISTER.md#evd-20261110-004)、[EVD-20261110-005](EVIDENCE_REGISTER.md#evd-20261110-005)、[EVD-20261110-006](EVIDENCE_REGISTER.md#evd-20261110-006) | 现有橙／薄荷 Tokens 与原图已接入；有早期和当前本地截图，无分段代码提交 | DEC-004：保留现有品牌方案，待真人任务测试再决定调整 | 首页旅程 CTA、共用品牌 Header、规划偏好页与全站样式 | 既有自动化报告已归档；本次浏览器 Not Tested；无前后真人对照数据 | 历史 Owner 未记录；设计负责人待认领 | Implemented - Awaiting Validation | UNCOMMITTED；无法给早期截图绑定代码 Hash |
| v0.1-candidate / 版本审计与管理体系 | 2026-11-10 | Assumption：统一证据链可减少团队丢失迭代依据；团队使用效果尚未验证 | [EVD-20261110-001](EVIDENCE_REGISTER.md#evd-20261110-001)、[EVD-20261110-003](EVIDENCE_REGISTER.md#evd-20261110-003) | 本地仅一次 README 初始提交，无 Tag；本次 typecheck/build 退出码为 0 | DEC-001 / DEC-005：标记候选版、保全材料、建立发布门禁 | 本次新增管理文档、模板、源码及材料归档 | 文档链接、快照指纹核对；团队流程试用 Not Tested；发布未批准 | Codex（本次执行）；版本负责人待指派 | Engineering Verified - Awaiting Acceptance | UNCOMMITTED；不得填入初始提交冒充版本提交 |

## 新增：数据基础准备（不是 v0.3 完成声明）

| Version | Date | Original Assumption | Evidence ID | Findings | Decision | Implementation | Validation | Owner | Status | Git Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Unreleased / data-foundation-01 | 2026-11-10 | Assumption：官方公开网页可以提供可用事实；自动访问与再利用均需独立确认 | [EVD-20261110-008](EVIDENCE_REGISTER.md#evd-20261110-008)、[EVD-20261110-009](EVIDENCE_REGISTER.md#evd-20261110-009) | 两域 robots TLS 失败，条款和接口授权未确认；用户提供的地址／时间／交通／B1F 无法重新核实，三条记录保持 pending，官网新采集 0 | DEC-006：停止网络采集；独立模型和离线审核门禁；不变更既有公共接口 | 来源登记、三阶段目录、Python 导入器、统一前端读取层与状态标签；模拟记录 8，reviewed 0 | [TEST-20261110-002](testing/TEST-20261110-002.md)：本地工程和浏览器回归；真实事实／真人需求 Not Tested | Codex（实现与检查）；数据审核负责人待团队认领 | Engineering Verified - Awaiting Acceptance | UNCOMMITTED；保留此前快照，不创建 Tag |

## 未来版本计划（原计划保留）

以下为计划，Evidence ID 为空表示尚未收集，不能用技术检查代替真实需求证据。详细范围与门禁见 [ROADMAP](ROADMAP.md)。

| Version | Date | Original Assumption | Evidence ID | Findings | Decision | Implementation | Validation | Owner | Status | Git Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| v0.2 | 待排期 | Assumption：游客能理解首页入口及“偏好原型”边界 | 无，待真实测试 | 待研究 | 待证据评审 | 计划：可用性测试后的小范围改进 | Not Tested | 产品／研究／测试角色待认领 | Planned | 无 |
| v0.3 | 待排期 | Assumption：核实的店铺与设施资料能支持可靠的信息查询 | 无，待授权及数据核验 | 待研究 | 待数据门禁确认 | 计划：小规模核实清单与来源展示 | Not Tested | 商场联络／数据角色待认领 | Planned | 无 |
| v0.4 | 待排期 | Assumption：可验证的静态楼层位置展示能改善找路任务 | 无，待楼层图授权与实地核验 | 待研究 | 待地图与通行评审 | 计划：静态楼层浏览／位置指引 | Not Tested | 前端／数据／测试角色待认领 | Planned | 无 |
| v0.5 | 待排期 | Assumption：透明的规则路线比固定示例更有帮助 | 无，待规则验证与任务测试 | 待研究 | 待研究与数据评审 | 计划：小范围、可解释的规则推荐实验 | Not Tested | 产品／前端／研究角色待认领 | Planned | 无 |

## 新行模板

| Version | Date | Original Assumption | Evidence ID | Findings | Decision | Implementation | Validation | Owner | Status | Git Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 待填 | 待填 | Assumption：待验证的具体说法 | 无 / 真实 ID + 原始材料链接 | 观察与解释分开写 | DEC-ID 或待决策 | 文件／PR／范围 | TEST-ID、命令与结果；未做填 Not Tested | 待本人认领 | Planned | 无 / 经授权后真实完整 Hash |

## 游客行程体验迭代

- Assumption：从设施点位直接进入路线可减少初访者在页面间切换。
- Evidence：ENT303TC Assessment 1 第 2、5 页；报告引用 EV-A49、EV-A51、EV-A52，本仓库登记及原始材料待补。
- Decision：见 DECISION_LOG 的游客行程体验条目。
- 实现：便民设施、模拟路线、规则推荐、本地收藏和行程。
- 工程验证：npm.cmd run typecheck 和 npm.cmd run build；现场路线与用户验收 Not Tested。

## MJ-3D · 2026-12-12
假设导览内搜索与对话可减少找店步骤。依据见 EVIDENCE_REGISTER.md 的 MJ-3D。保留游客行程入口，用户测试待做。运行 npm.cmd run dev 后访问 /guide。

## 无锡双商场导览 · feat/wuxi-guide
需求来自项目方本次指示。Assumption：同页切换便于比较。采用独立规划演示，未接入实时定位。Windows，Node v24.15.0，npm.cmd run typecheck 和 npm.cmd run build 通过。Chrome 390×844 验证上海切换无锡、打开两点导航、刷新保留无锡、切回上海。用户价值 Not Tested。无锡 HTML SHA256 992142C7E39FC88D0F9239E7613CF46E389F7063AA8D5C767E48A8F969ABA795，GuidePage SHA256 B8208E9E8AFFCD93CFD9D7BF3E1E1DE7EEEE3FDB2B45ABC55BFB76EE6414F920。

## 2026-12-15 · GitHub Pages 部署

用户请求一键部署并明确选择最新上海／无锡版本。观察：线上 main 只有 README，Pages 显示说明文档；本地新版尚未集成。决策：在独立部署分支适配资源前缀与 hash 路由，经 PR 集成，使用 GitHub Actions 自动部署。未改变数据结构及模拟提示。验证：本机 typecheck/build 均通过；真人测试 Not Tested；公网部署结果后续追加。无用户研究假设或研究 Evidence ID。本次发布操作由当前会话授权，不创建 Tag。
