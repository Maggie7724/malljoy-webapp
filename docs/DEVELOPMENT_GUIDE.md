# 新成员开发指南（Windows PowerShell）

## 1. 下载项目

准备 Git、VS Code 和完整 Node.js 24 LTS（含 npm）。

```powershell
git clone https://github.com/Maggie7724/malljoy-webapp.git
Set-Location malljoy-webapp
code .
node --version
npm.cmd --version
```

已存在仓库时直接打开其根目录，不再 clone 到内部，也不重新 git init。当前本地首版未提交、未推送，因此其他成员从 GitHub 下载暂时还看不到此首版；需由负责人检查并提交 PR 后共享。

若 npm.cmd 找不到，请先确认 Node.js 的安装与 PATH。仅 Codex 临时环境的替代命令见 README。不要修改 PowerShell 执行策略。

## 2. 安装与启动

```powershell
npm.cmd ci
npm.cmd run dev
```

ci 按锁文件安装，需要能访问 npm registry。只有首次或依赖发生变化时才需要重新安装。打开终端显示的本机地址（通常 http://127.0.0.1:5173），用 F12 手机模拟预览。Ctrl+C 停止。

## 3. 创建功能分支

先确认工作区干净。以下步骤用于未来从干净 main 开始新功能，**不要在当前有未提交首版文件时盲目切分支**。

```powershell
git status
git switch main
git pull --ff-only origin main
git switch -c feat/你的功能名称
```

当前首版开发分支为 feat/malljoy-mvp，main 是正式集成分支。

如遇 detected dubious ownership，先核实该目录确实是你信任的仓库。可以单次操作而不修改配置：

```powershell
git -c safe.directory=E:/下载/正大/malljoy-webapp --no-optional-locks status
```

若要长期使用，再由负责人决定是否对这个**具体目录**增加信任；不要使用 safe.directory=*，不要改 Git 历史。

## 4. 理解代码

- App.tsx 注册路由；AppLayout.tsx 负责共用顶栏、底栏和滚动复位。
- pages 放页面，components 放共用组件；修改共用样式要检查多个页面。
- data/demo.ts 管理模拟店铺、设施和搜索逻辑；不要在组件中复制多份商户数据。
- styles/tokens.css 集中管理品牌颜色、字体、圆角、间距及安全区变量，styles/index.css 包含布局和手机断点；Tailwind 通过官方 Vite 插件接入，可使用共享变量的工具类。具体用法见 DESIGN_SYSTEM.md。不要为单个页面重复引入另一套 UI 框架。
- types/index.ts 是公共数据结构，变更需确认。所有数据边界看 DATA_STATUS.md。

## 5. 测试与构建

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

手工检查：

- 320、375、390、430px 及桌面宽度显示正常，无横向滚动；文字和底栏不遮挡内容。
- 依次点击底栏四项及首页四个快捷入口。
- 搜索“咖啡”得到一个店铺，“植物”得到一个店铺，“不存在的店铺”出现友好空状态；清空后回到全部店铺。
- 搜索“洗手间”跳入设施页，可选择其他设施并看到说明。
- 发现页分类、卡片详情、主题路线、返回首页均可用。
- 首页“开始规划我的旅程”进入 /plan；检查时间、兴趣、同行选择，兴趣全不选时有校验提示；预览反映所选内容，继续修改会清除旧预览，重置和刷新恢复默认。固定路线不随偏好变化，不能表述成个性化推荐结果。
- 检查顶部使用团队原始图标、首页使用原始 AI 形象；确认普通链接和按钮至少 44px，底栏安全区不遮挡页尾。
- /anything 和 /places/unknown 显示 404；浏览器刷新、前进、后退正常。
- 所有示例数据仍有清晰标记；浏览器控制台无错误。
- build 通过后仍需在浏览器核对交互；编译成功不代表真实导航或数据已实现。

## 6. 提交 Pull Request

下面的 Commit 和 Push 由开发者在检查后**手动执行**；本次 Codex 没有执行。

```powershell
git status
git diff
git add <检查过的文件路径>
git commit -m "feat: 描述你的功能"
git push -u origin <你的分支名>
```

在 GitHub 打开 Compare & pull request，base 选择 main，compare 选择自己的分支。描述功能、测试结果、手机截图及模拟数据边界。请同伴审阅后再合并。不要上传 node_modules、dist、.env、密钥或个人数据。只有依赖变动时才更新 package.json 与 package-lock.json，并一起提交。

## 官方参考

- [Vite 开始使用](https://vite.dev/guide/)
- [Tailwind CSS 官方 Vite 配置](https://tailwindcss.com/docs/installation/using-vite)
- [React Router 声明式安装](https://reactrouter.com/start/declarative/installation)
