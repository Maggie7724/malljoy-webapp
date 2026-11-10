# MallJoy 数据源审核登记

审核日期：2026-11-10（Asia/Shanghai）。执行者：Codex。**结论：当前没有任何来源被确认允许自动采集或在本项目再利用，所有来源待授权／待核实。** 这不表示网站明确禁止一切访问，而是当前未能取得判断依据。

先进行权限审核，才决定采集范围。浏览工具返回连接失败；随后对两个官方域的 robots.txt 各做一次直接权限审核请求，均在本环境遇到 TLS 连接失败，HTTP 状态未知。没有关闭 TLS 校验、切换代理、绕过限制或继续抓内容。未查询内部接口。原始审核结果见 [source-audit JSON](../data/raw/source-audit-2026-11-10-01.json)；机器执行的保守策略见 [source-policies.json](../data/source-policies.json)。

| source_name                        | source_url                                                | data_category                            | access_method                              | robots_status     | terms_status     | reuse_permission_status   | last_checked | notes                                              |
| ---------------------------------- | --------------------------------------------------------- | ---------------------------------------- | ------------------------------------------ | ----------------- | ---------------- | ------------------------- | ------------ | -------------------------------------------------- |
| 上海正大广场中文官网               | [官方 URL](https://www.superbrandmall.com/cn)             | MallInformation / Store / Event          | 只尝试同域 robots 权限审核；未读取内容     | unknown_tls_error | unknown_not_read | unknown，待授权           | 2026-11-10   | 无采集；未确认公开授权 API                         |
| 上海正大广场英文官网               | [官方 URL](https://www.superbrandmall.com/en)             | MallInformation / Store / Event          | 复用同域审核结果；不重复请求               | unknown_tls_error | unknown_not_read | unknown，待授权           | 2026-11-10   | 未读取页面；不把中英文网站算作独立事实交叉验证     |
| 上海正大广场联系页                 | [官方 URL](https://www.superbrandmall.com/cn/contact-us)  | MallInformation / TransportInformation   | 仅登记建议核验出处                         | unknown_tls_error | unknown_not_read | unknown，待授权           | 2026-11-10   | 地址、时间、地铁出口未能重新核实；没有个人信息采集 |
| 上海正大广场英文地图页             | [官方 URL](https://www.superbrandmall.com/en/map)         | Floor / Facility / RouteNode / RouteEdge | 未下载地图或读取页面                       | unknown_tls_error | unknown_not_read | unknown，待地图／坐标授权 | 2026-11-10   | 不下载地图图片、不复制地图、不推测节点坐标         |
| 优衣库中国门店资料（用户指定 URL） | [官方域 URL](https://www.uniqlo.com/cn/shop/shop015.html) | Store                                    | 只尝试同域 robots 权限审核；未读取门店内容 | unknown_tls_error | unknown_not_read | unknown，待授权           | 2026-11-10   | 未确认当前 URL 内容是否仍指向该店，未核实 B1F      |

## 审核边界

- robots 请求地址：[正大 robots.txt](https://www.superbrandmall.com/robots.txt)、[优衣库 robots.txt](https://www.uniqlo.com/robots.txt)。直接请求均未得到可用响应内容；不把 TLS 错误当作 robots 的允许或禁止规则。
- 使用条款：未成功读取，也未凭空猜测条款地址或许可措辞。不能宣称已经完整审阅条款。
- 公开授权 API：**未确认**，不是“确认不存在”。没有猜测、枚举或探测内部 JSON／地图接口。
- 访问规则与再利用权是两道不同门禁。即使 robots 将来允许访问，也不能自动认定允许复制、展示或商业再利用。
- 没有批量业务数据请求、图片／地图下载、长篇文案复制、登录、验证码交互或个人信息采集。权限审核失败后已停止，未通过第三方代理访问。

## 本次允许执行的任务

只执行本地任务：建立模型、离线整理用户给出的线索、规范化、去重、验证、导出、前端读取层与测试。不执行任何官网业务数据采集。

`data/raw/manual-candidates-2026-11-10-01.json` 的三条记录来自本次用户提供的线索，不是从网站获得的事实。sourceType 为 user_provided，sourceUrl 只是待核验出处；地址、营业时间、地铁与 B1F 声明保留在 claims，正式字段保持 null。

## 下次获得授权后如何继续

1. 由负责人在正常可访问环境核对最新 robots、网站条款与再利用许可。robots 本身不授予再利用权。记录页面链接、核对日期、权限范围和实际审核人。
2. 向商场／品牌取得明确可用的数据范围和授权依据；地图、图片、标识和长文另行确认。优先请对方提供可再利用的 CSV／JSON 或正式接口说明。
3. 来源策略文件只由团队复核后更新。publicationAllowed=true 必须同时有 terms_status=allowed、reuse_permission_status=granted 和真实 authorizationEvidence；不为“跑通演示”填虚构审批。
4. 本脚本不做网络采集。将来若新增采集器，需另建功能分支和决策：明确域名与路径白名单，串行请求、默认至少 10 秒间隔、缓存已有结果、不并发、不自动重试；robots 的更严格规则优先。
5. 任一 403、429、验证码、登录、访问控制、TLS 失败或权限不明均停止该来源。正常重定向也必须确认目标在授权范围，不追踪到未知域。
6. 新数据先 raw，再 processed，经人工事实核验与授权复核后才进入新的 reviewed 批次；不能直接覆盖已有审核目录或游客数据。

## 待正大／品牌提供

数据采集与再利用的书面／公开许可、公开接口文档（如有）、已核实的商户与设施清单、营业时间和更新责任、楼层图与坐标系及使用授权、交通入口／出口现况、活动起止时区与撤销规则。不要把联络页公开可见当作这份授权。
