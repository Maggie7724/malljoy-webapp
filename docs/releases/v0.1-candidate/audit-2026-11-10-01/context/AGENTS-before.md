# MallJoy 开发规范

1. 所有应用代码使用 React + TypeScript，开启严格类型检查。
2. 组件按功能模块组织；页面放在 src/pages，共用组件放在 src/components。
3. 全站遵循统一设计规范：品牌橙 #F46B35、薄荷绿 #60CDB8、云白 #F8FAF9；颜色、字体、圆角、间距与交互变量集中在 src/styles/tokens.css，详见 docs/DESIGN_SYSTEM.md。
4. 所有正式功能必须通过 `npm.cmd run typecheck` 和 `npm.cmd run build`。
5. 模拟数据必须在数据层和界面明确标记，不能混同已核实数据。
6. 禁止编造真实商场经营、营业、商户、活动或客流数据。
7. 不允许在代码中公开 API Key 或密钥，不提交 .env 文件。
8. 未经确认不修改公共数据结构；需要变更时说明影响和迁移方式。
9. 功能开发必须通过独立 Git 分支及 Pull Request 集成。
10. main 为正式集成分支，不直接在 main 开发。
11. 面向新手提供简洁中文代码说明和运行指南。
12. 非必要不增加新依赖；优先使用浏览器和 React 自带能力。
13. 不自动执行 Git Commit 或 Git Push，除非用户明确授权。

本项目仅本地演示，不接入支付、登录或付费 API。请阅读 docs/DATA_STATUS.md 后再使用数据。
