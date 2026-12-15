# 候选版核验材料说明

本目录在 2026-11-10 的迭代管理任务中创建，版本 v0.1-candidate，尚未提交或发布。它保全当前应用与既有本地材料，不补造缺失的历史源码或研究。

- `source-working-tree.zip`：本次当前应用源码与配置，不含 Git、依赖、dist 或管理文档；完整范围见 source-manifest.json。
- `source-manifest.json`：35 个应用／配置文件的 SHA-256 与大小。当前源码是否变化应与这份清单对比。
- `git-history.txt`、`head-files.txt`、`git-status-before.txt`、`audit-facts.json`：本地历史、工作树与源码核验。
- `typecheck-output.txt`、`build-output.txt`、`validation-summary.json`：本次直接重新执行的工程结果，包含时间、环境及退出码。
- `ui-upgrade-results.json`、两个 `.cjs` 脚本：既有 .qa 文件的副本，本次没有执行浏览器。脚本保留原本的绝对路径与端口，不保证跨设备直接运行。
- `screenshots/`：既有品牌 UI 和偏好页图片，非本次新截图。
- `earlier-visuals/`：更早水蓝版本的图片，无对应源码版本，不能从图恢复完整代码。
- `context/`：核验前 AGENTS、README、PRD、数据和设计文档的原样副本。内部相对链接保留其原仓库位置语义，仅作为原始材料，不应按 context 目录直接解析。历史声明不等于本次核验结论。
- `artifact-hashes.json`：本目录材料的 SHA-256 清单，不包含该清单自身；用于检测意外改动，不证明研究真实性或构成数字签名。

材料来源、可信范围及限制见 [证据登记](../../../EVIDENCE_REGISTER.md)。正式状态见 [候选版评估](../RELEASE.md)。

不要覆盖、删除本目录材料。新增测试进入新的日期／编号目录，纠错用追加勘误。ZIP 恢复时解压到新空目录，不能覆盖现有工作区。未经用户授权不要 Commit、Push 或创建 Tag。当前资料仍仅本地保存，不代表已具备异地备份。
