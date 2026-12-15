# GitHub Pages 部署记录

记录日期：2026-12-15，Asia/Shanghai。执行：Codex。
用户授权：本次会话明确请求部署到公开网址，并选择最新含 3D 与无锡的版本；允许完成必要提交、推送、PR 集成及发布，不创建 Tag。用户体验验收和真人测试仍待确认。

基线：541fec6052bc61b6ea73cea80e36439d55a67ccb（feat/wuxi-guide）。
源码分支：deploy/github-pages-20261215；最终提交和 PR 在部署后补全。
状态：本机工程检查通过，公网发布待验证。
URL：https://maggie7724.github.io/malljoy-webapp/

## 实际验证

Windows、Node v26.13.0、npm 11.20.0，使用现有 node_modules，未做干净安装。
- npm.cmd run typecheck：退出码 0。
- npm.cmd run build：退出码 0，Vite 8.3.7，2183 modules transformed。
- 构建 index.html 的 JS/CSS/图标均使用 /malljoy-webapp/ 前缀。
- dist 包含 guide3d.html、HAPPYMALL.html 和 brand 目录。
- 浏览器工具无法连接本机预览服务，未将本地浏览器检查计为通过；公网浏览器结果后补。
- 真人、真实手机、微信浏览器：Not Tested。

构建产物 SHA-256：
- dist/index.html：760D538C2CFD7570897C9857620E5D71D8FC0ED860A2A2208BCF84C3C447E7D3
- dist/assets/index-D29gdGon.js：CA677F4A87779905278F93AD913536884C848F69F0FB29023BAAC68859FB9A38
- dist/assets/index-BtBr6h13.css：14EEBF327EA95DBF7154FA97704BF196C8DFAAA4FAE1A280C5A5032B43A517BD

范围：发布现有演示应用，不代表真实商场导航或经营信息已经核实；既有数据状态与界面演示提示保持。回退可使用 GitHub 历史部署和本记录关联源码；不删除历史版本。
