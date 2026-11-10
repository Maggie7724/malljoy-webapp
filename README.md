# MallJoy 悦逛 · malljoy-webapp

MallJoy - Smart Mall Navigation & Discovery Platform by Venuvia

Venuvia 悦境科技打造的手机端商场探索 Web App。试点场景为上海正大广场，面向国内游客，帮助用户寻找店铺、发现体验和了解便民设施。

**Less searching. More discovering. · 少些找路，多些发现**

当前为 v0.1 本地体验原型。商户、活动、楼层、设施类型及路线为明确标记的模拟数据，不能用于实际到店或导航。无登录、支付、定位、数据库和付费 API。

**版本状态更正（2026-11-10）：当前准确状态为 v0.1-candidate，本地工程可构建，正式完成／发布待验证和用户验收。** 实际本地 Git 历史只有一次 README 初始提交，应用代码尚未提交，无 Tag。下面保留的既有验证说明是历史材料，不代表本次浏览器复测或真人需求已验证。详见 [候选版状态评估](docs/releases/v0.1-candidate/RELEASE.md)。

## 证据驱动迭代（ENT303TC Entrepreneurship）

- [团队工作流与八人分工建议](docs/ITERATION_WORKFLOW.md)
- [实际变更 CHANGELOG](docs/CHANGELOG.md)、[迭代记录](docs/ITERATION_LOG.md)、[决策记录](docs/DECISION_LOG.md)
- [证据登记与原始材料](docs/EVIDENCE_REGISTER.md)
- [测试模板](docs/testing/TEST_TEMPLATE.md)、[版本发布模板](docs/releases/RELEASE_TEMPLATE.md)
- [v0.2–v0.5 路线](docs/ROADMAP.md)：全部为计划，未完成、未发布。

每次迭代先记录 Assumption，实际收集材料后登记 Evidence ID，再关联 Findings、Decision、实现和验证。未执行的测试写 Not Tested。重要功能在独立分支和 PR 完成；Commit、Push、Tag 分别需要用户明确确认。本次管理任务只建立文档与本地归档，不修改 UI、功能或公共数据结构。

## 技术栈

Vite + React + TypeScript（严格模式）+ Tailwind CSS（官方 Vite 插件）+ React Router（声明式路由）+ Lucide React。
具体版本见 package.json，package-lock.json 锁定本次验证的依赖版本。使用团队提供的本地品牌 PNG 和现有 SVG 插画，不依赖远程图片、字体或 CDN。

## 安装与运行（Windows PowerShell）

建议安装 Node.js 24 LTS（含 npm），在**项目根目录**执行：

```powershell
Set-Location 'E:\下载\正大\malljoy-webapp'
node --version
npm.cmd --version
npm.cmd ci
npm.cmd run dev
```

打开终端输出的本地地址，通常为 http://127.0.0.1:5173 。使用浏览器开发者工具的手机模式预览。按 Ctrl+C 停止服务。本地服务默认只监听本机。

PowerShell 请使用 `npm.cmd`、`npx.cmd`，无需修改执行策略。若提示“找不到 npm.cmd”，表示当前终端 PATH 中没有完整 npm，属于工具缺失，与 npm.ps1 的执行策略限制不同。

本次 Codex 环境仅自带 Node，已在临时目录准备官方 npm。若你也在同一电脑、该临时工具仍存在，可在**当前 PowerShell 会话**使用：

```powershell
$npmToolRoot = 'C:\Users\Maggieeee\AppData\Local\Temp\malljoy-npm-tooling'
$env:PATH = "$npmToolRoot;$env:PATH"
npm.cmd --version
npm.cmd run dev
```

此设置只影响当前终端，不修改系统 PATH 或执行策略。临时目录可能被系统清理，长期开发应使用完整 Node.js LTS 安装。已安装依赖时无需再次 ci。

## 类型检查与生产构建

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

构建输出到 dist/；preview 仅供本机检查生产包。未来部署静态站点时需配置所有前端路径回退到 index.html；本项目尚未部署。

## 页面

| 地址            | 内容                                           |
| --------------- | ---------------------------------------------- |
| /               | 首页、快捷入口、精选示例、主题路线             |
| /search         | 即时搜索模拟店铺及设施类型                     |
| /discover       | 店铺分类筛选                                   |
| /places/:id     | 示例商户详情                                   |
| /guide          | 导览筹备说明，非真实地图                       |
| /events         | 活动展示预览，不能报名                         |
| /facilities     | 设施类型选择与说明，暂无真实位置               |
| /routes/leisure | 三站主题演示路线，非路径规划                   |
| /profile        | 游客模式与收藏功能筹备说明                     |
| /plan           | 旅程偏好输入、校验、预览与重置原型，非推荐引擎 |
| 其他路径        | 友好的 404 页面                                |

## 目录

```text
src/
  components/layout/   品牌顶栏、页面容器、底部导航
  components/ui/       通用卡片、提示、概念插画
  pages/               各路由页面
  data/demo.ts         明确标记的模拟数据及搜索函数
  types/index.ts       公共类型，变更需确认
  styles/tokens.css    集中的品牌颜色、字体、间距、圆角、交互变量
  styles/index.css     全站组件样式和响应式布局
  App.tsx              路由注册
  main.tsx             React 入口
public/brand/          用户提供的 AI 形象与小程序图标原图
public/favicon.svg     保留的旧版图标，新图标由 index.html 引用
docs/                  产品、数据和协作指南
AGENTS.md              开发规范
```

详细协作步骤见 [开发指南](docs/DEVELOPMENT_GUIDE.md)，产品范围见 [PRD](docs/PRD.md)，数据边界见 [数据状态](docs/DATA_STATUS.md)。功能通过独立分支及 PR 集成到 main；当前任务未执行 Commit、Push 或部署。

## 数据基础迭代（Unreleased）

本次先审查 [数据源与权限](docs/DATA_SOURCE_REGISTER.md)，两个域的 robots 审核遇到 TLS 失败，未取得条款／再利用许可，因此没有官网业务数据采集。三条用户提供的线索保持待核实，不进入游客界面；现有八条模拟内容继续明显标记。

新增八类独立模型、Python 标准库离线导入器、发布门禁与统一读取层；原 Place／Facility 接口、品牌和路由保留。流程和运行命令见 [DATA_PIPELINE](docs/DATA_PIPELINE.md)，测试见 [TEST-20261110-002](docs/testing/TEST-20261110-002.md)。本次仅数据基础准备，不代表 v0.3 已完成或真实数据已发布。

## 品牌 UI 升级（原说明保留）

全站采用品牌橙／薄荷绿／云白设计系统，保留搜索、导航、商户详情、设施和固定演示路线。原始 AI 形象与小程序图标已接入首页和全站 Header。变量和组件用法见 [设计系统](docs/DESIGN_SYSTEM.md)。

新增 `/plan`：可选择时间、兴趣、同行伙伴并预览偏好、重置；选择后仍可修改。仅为输入原型，不运行 AI 推荐、不产生真实路线、不持久化偏好，也不上传表单。页面中的固定演示路线独立于偏好，不伪装成个性化结果。

本次升级的类型检查和生产构建均通过。本机浏览器验收 14 个地址、六种屏幕宽度（含 375/430px），原有交互与新增偏好控件均正常；无横向溢出，触控区域至少 44px，页尾不被底栏遮挡，34px 安全区模拟通过。手机与桌面截图已复核，控制台无错误。详细文件清单和验收边界见 [设计系统](docs/DESIGN_SYSTEM.md)。没有真实手机或微信内置浏览器测试。

## 首版验证记录（2026-11-10）

- Node.js v24.22.1、临时官方 npm 12.2.2 完成安装，安装时 npm 审计未报告已知漏洞。
- TypeScript 严格检查、Vite 生产构建通过。
- 本机 Chrome 验证 13 个页面地址（包含未知地址及无效商户 ID），底栏和快捷入口、搜索与清空、无结果状态、分类、设施选择、详情刷新及演示路线均通过，未发现控制台错误。
- 320 / 375 / 390 / 430 / 768 / 1280px 六种宽度逐页检查，无横向溢出；390px 手机及桌面首页截图已人工复核。
- 本地验收脚本和截图在被 Git 忽略的 .qa/ 中，不是应用依赖；脚本使用 Codex 已有浏览器工具及本机 Chrome，其他成员按开发指南手工验收即可。
- 未进行真实手机硬件、微信内置浏览器、真实室内导航或商场数据验证；这些仍是后续阶段工作。
