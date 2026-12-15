# MallJoy 悦逛设计系统

## 品牌与资产

MallJoy 悦逛 / by Venuvia 悦境科技。Less searching. More discovering. / 少些找路，多些发现。

定位：A mall exploration and decision assistant. One connected journey, shaped around the visitor.

本次使用用户提供的两张原图，不重新生成或修改文件内容：

- `public/brand/malljoy-app-icon.png`：橙色小程序图标，用于全站 Header、浏览器图标及 Apple Touch 图标。
- `public/brand/malljoy-assistant.png`：AI 形象，用于首页旅程卡片。只是品牌伙伴形象，不表示已经接入 AI 服务。
- 旧 `public/favicon.svg` 和商场概念插画保留；页面图标统一使用 Lucide React。

原图来源为本次用户附件，项目根目录保留原有 Git 历史和未提交工作。

## Design Tokens

唯一来源为 `src/styles/tokens.css`，由 `src/styles/index.css` 引入。界面组件不重复填写十六进制颜色。Tailwind 的 `bg-brand`、`bg-mint`、`text-ink` 等工具类也读取同一组变量。

| 品牌变量         | 值      | 用途                               |
| ---------------- | ------- | ---------------------------------- |
| --brand-orange   | #F46B35 | 主 CTA、品牌重点                   |
| --mint-green     | #60CDB8 | 探索视觉、选中态辅助               |
| --cloud-white    | #F8FAF9 | 全站背景                           |
| --charcoal       | #2D3338 | 主要正文                           |
| --secondary-text | #6F747A | 原始辅助品牌色；正文使用更深语义色 |
| --pale-mint      | #EEF8F4 | 导览、选择状态、路线卡片           |
| --soft-orange    | #FDEDE5 | 旅程主卡片与橙色快捷入口           |

视觉以约 70% 白／浅灰、20% 橙系、10% 薄荷为方向，非严格按截图像素计量。白色作为内容底色，橙色集中突出主行动，不把整个页面铺满高饱和色。

语义色 `--text-orange`、`--text-mint` 提供比原始品牌色更深的文字色；`--on-orange` 为橙色按钮上的深色文字，避免直接使用低对比度白字。保留原始 Secondary Text 品牌值，但实际辅助正文采用更深的 `--text-secondary: #62686E`，确保在云白、浅薄荷与浅橙底色上达到至少 4.5:1 的对比度。文本、边框、焦点、错误、阴影和悬停状态均通过 tokens 管理。SVG 概念插画属于绘画内容，保留原有独立色彩，不批量替换。

字体使用苹方、微软雅黑、Segoe UI 等系统字体，无远程字体依赖。正文 14px，辅助信息 12px，元数据 11px；标题随宽度适配。4px 间距基线，10/16/24px 圆角，44px 最小触控目标，48px 主按钮。动效尊重 prefers-reduced-motion。

## 可复用组件

- BrandMark：原始品牌图标。
- AppLayout：品牌三行信息、商场位置、底栏和安全区。
- PageHeading / SectionHeading / PlaceCard / DemoNotice：各页共用的标题、卡片和数据提示。
- JourneyCard：首页旅程 CTA，点击进入 `/plan`。
- QuickExplore：四个功能入口。
- RouteTeaser：固定演示路线入口，在首页和规划页共用。
- PreferenceGroup：原生 radio／checkbox 选择组，标签整体可点击，支持键盘。

## 页面与可用性原则

保留所有已有页面、搜索与数据结构。新增 `/plan` 只在本页使用 React 状态，支持时间、兴趣、同行伙伴选择、校验、偏好预览和重置。不上传、不存储偏好，不生成路线；离开或刷新后恢复默认。任何偏好改动都会使旧预览失效。

首页先呈现品牌和商场，再呈现欢迎语、搜索、旅程 CTA、快捷探索、演示商户与原有路线入口。所有模拟内容保持显著标记。

底栏统一为 `--nav-height`，页面底部留白和导航同时引用 `--safe-bottom`，避免最后一段正文被遮挡。页面在手机宽度下采用双列卡片，首个精选卡片横向展示；桌面恢复三列。主行动、返回、分类、搜索清空等目标最少 44px。焦点状态可见，不仅靠颜色表达选中状态。

## 后续维护

新增页面优先复用以上组件。要改品牌配色先改 tokens，不逐页覆盖；要变更公共数据结构先确认方案。本次没有数据库、推荐引擎、定位服务或新运行时依赖。真实商场位置与经营资料仍需核验。

## 本次文件清单

修改：

- `AGENTS.md`：更新品牌设计规范的颜色和变量来源。
- `README.md`：品牌、资产、规划页、运行与验证说明。
- `index.html`：原始品牌 PNG 的 favicon 与 Apple Touch 图标，云白主题色。
- `src/App.tsx`：新增 `/plan` 路由，保留原有路由。
- `src/components/layout/AppLayout.tsx`：品牌 Header、商场信息和原有导航。
- `src/pages/HomePage.tsx`：首页信息层级与新模块组合，保留原路线入口。
- `src/styles/index.css`：全站共享组件样式、手机断点、触控尺寸、安全区。
- `docs/PRD.md`、`docs/DATA_STATUS.md`、`docs/DEVELOPMENT_GUIDE.md`：同步原型范围、资产来源与验收步骤。

新增：

- `src/styles/tokens.css`：集中管理的 Design Tokens 和 Tailwind 语义变量。
- `src/components/ui/BrandMark.tsx`：原图品牌图标。
- `src/components/home/QuickExplore.tsx`：快捷功能模块。
- `src/components/journey/JourneyCard.tsx`：首页主 CTA 与 AI 形象。
- `src/components/journey/RouteTeaser.tsx`：固定路线共用卡片。
- `src/components/journey/PreferenceGroup.tsx`：共用偏好选择控件。
- `src/pages/PlanPage.tsx`：偏好输入原型。
- `public/brand/malljoy-app-icon.png`、`public/brand/malljoy-assistant.png`：原始附件的逐字节副本。
- `docs/DESIGN_SYSTEM.md`：本文档。

现有 `src/types/index.ts`、`src/data/demo.ts`、package.json 与锁文件未改动，未增加依赖。验收脚本、截图和报告位于 Git 忽略的 `.qa/`，不作为应用依赖。

## 品牌升级验收（2026-11-10）

- `npm.cmd run typecheck` 和 `npm.cmd run build` 均通过。
- 本机 Chrome + Playwright 检查 14 个地址，含 `/plan`、404 及无效商户；六种宽度 320/375/390/430/768/1280px 逐页无横向溢出。
- 检查页面所有可见链接目标，未跳入空白页或意外 404。底栏、快捷入口、搜索提示按钮、清空、无结果、所有店铺分类和四种设施选择均通过。
- 偏好页验证所有单选、多选、无兴趣校验、预览内容、修改后清除旧预览、重置、刷新恢复默认。
- 可见链接、按钮、偏好标签触控区域均至少 44×44px；页尾滚动到底后不被固定底栏遮挡。375px 与 430px 额外模拟 34px 安全区，导航高度与正文留白正常。
- 关键正文配色计算对比度 4.95:1～12.20:1，橙色按钮文字为 5.61:1；这是配色检查，不代表完成整站无障碍认证。
- 手机首页 375/430px、桌面首页和规划页截图已人工复核；浏览器控制台无错误。报告见本地 `.qa/ui-upgrade-results.json`。
- 尚未测试真实手机硬件、微信内置浏览器及真实商场导航。服务继续监听本机 127.0.0.1:5173，未执行 Commit、Push 或部署。
