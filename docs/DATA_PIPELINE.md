# 离线清洗、审核与统一数据读取

## 本次范围

保留品牌 UI、全部路由和既有 `src/types/index.ts` 的 Place / Facility；新增独立领域模型 `src/types/mallData.ts`，不将真实记录强制转为旧接口的 isDemo:true。未新增依赖、数据库、付费服务或网络爬虫。

数据源审查未取得可用规则／授权，因此只有**离线人工线索导入**。页面读取、网络 HTML 解析和公开 API 采集本次均未执行，也未假装已经实现授权采集器。将来获得许可可另增专用解析器，输出同一份输入契约。

## 模型契约 v1

每条记录都有：kind、id、name、category、floor、sourceId、sourceUrl、sourceType、collectedAt、verifiedAt、verificationStatus、isMock、reviewedBy、claims、notes。

| 字段                     | 规则                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| id / name / category     | 非空；ID 在整个批次唯一，仅小写字母、数字、连字符                                                    |
| floor                    | 适用且有依据时填写；未知为 null。用户声称 B1F 不等于已核实楼层                                       |
| sourceUrl / sourceId     | 非模拟记录必须有已登记的 HTTPS 出处；待核实的 URL 仅是线索，不证明页面支持该值                       |
| sourceType               | mall_official / brand_official / user_provided / mock                                                |
| collectedAt / verifiedAt | ISO 日期或含时区时间；不编造采集时分秒。待核实 verifiedAt=null                                       |
| verificationStatus       | verified（已核实）、pending（待核实）、mock（模拟）、historical（历史信息）                          |
| isMock                   | 必须与 mock 状态及 mock 来源一致；模拟记录不填官方核实时间或审核人                                   |
| reviewedBy               | 已核实／历史必须有实际审核人标识；本次没有审核通过的人，不代填                                       |
| claims                   | 原始、未解决的字段声明；不得直接当事实发布。verified/historical 进入 reviewed 前须解决并保留原始 raw |
| coordinates              | null 或 {x,y,system}；数值必须有限、坐标系明确。不将未知位置填成 (0,0)                               |

八种实体的附加字段（所有未知值用 null，而不是“猜一个”）：

| 实体                 | 附加字段                                         |
| -------------------- | ------------------------------------------------ |
| Store                | unit、openingHours、coordinates                  |
| Floor                | level、mapAssetUrl（地图引用仍需单独授权）       |
| Facility             | description、coordinates                         |
| Event                | description、startsAt、endsAt、coordinates       |
| MallInformation      | address、openingHours、coordinates               |
| TransportInformation | station、line、exit、coordinates                 |
| RouteNode            | coordinates                                      |
| RouteEdge            | fromNodeId、toNodeId、distanceMeters、accessible |

`data/schema/record-fields.json` 是双方验证器共用的类型专属字段清单，不声称它是完整 JSON Schema 标准实现。Python 与 TypeScript 验证器额外检查通用字段、来源、状态、时间、ID 和路线引用。新增或修改公共结构仍需确认；此次是按本任务新增独立模型，原模型不变。

## 目录与状态

```text
data/raw/          原始用户线索、来源权限审核结果；保留原样
data/processed/    本地清洗后的候选记录；仍待核实，不供游客页面读取
data/reviewed/     仅审核并获再利用授权的数据；当前 catalog.json 为空
data/schema/       两端共用的实体字段描述
data/source-policies.json  来源再利用门禁，初始全部 false
scripts/data_pipeline.py  Python 标准库离线导入器
src/data/repository.ts    前端统一入口
```

管道不进行网络请求。输入必须在 data 目录，输出必须在对应阶段目录，文件已存在就拒绝覆盖。去除完全相同的重复 ID；内容冲突的相同 ID 直接报错；同名不同 ID 只提示人工检查，不擅自合并实际可能不同的分店。规范化只对名称／分类做 Unicode NFKC 和空格整理，对楼层做大小写整理，不猜测事实或坐标。

## PowerShell 运行

```powershell
Set-Location 'E:\下载\正大\malljoy-webapp'
python -B scripts/data_pipeline.py --input data/raw/manual-candidates-2026-11-10-01.json --output data/processed/manual-candidates-2026-11-10-02.json
python -B scripts/test_data_pipeline.py
npm.cmd run typecheck
npm.cmd run build
```

`-02` 是示例新批次名，执行前确认不存在；已经生成的 `-01` 不重写。npm.cmd 找不到时按 README 的临时工具／完整 Node 指南处理，不修改执行策略。

人工审核后的新文件可使用 `--stage reviewed`，但会拒绝 pending、mock、未解决 claims、缺少核验人／日期及缺少再利用许可的记录。当前来源全部未授权，三条线索不可能通过 reviewed 门禁。不要为了通过脚本伪造日期、审核人或许可。

新 reviewed 批次通过不等于自动上线。保留原目录，团队审阅与决策后才更新前端批准的数据入口，绑定源码／数据指纹并回归；本脚本不覆盖 catalog.json，也不 Commit 或 Push。

## 前端入口及发布边界

首页、搜索、发现、详情、路线、设施和活动均从 mallRepository 读取；模拟记录仍以原 UI 兼容视图提供，模拟活动文案已集中到数据层。旧 demo.ts 及公共接口原样保留。

- `getPlaceCards / searchPlaceCards / getFacilityCards / getEventPreviews`：当前演示界面的兼容视图，不混入未审核事实。
- `getReviewedRecords / getPublishedRecords / getPublishedStores / getPublishedFacilities / getPublishedEvents`：未来真实数据统一入口；必须通过运行时格式与授权门禁，当前均空。
- 历史信息在领域层保留 historical，不能当作当前营业状态；当前游客卡片不自动显示历史信息。
- `getMapNodes / getMapEdges`：只返回已核实、授权、坐标和楼层均已知的节点及有效边。缺少坐标不生成位置；目前均空。
- 真实数据审核通过后仍需单独开发准确的真实数据卡片／详情适配，不能将 isDemo:true 的旧组件用于真实信息；本次只准备数据入口，不重做 UI。
- DataStatusBadge 支持四种状态，现有商户和活动显示“模拟数据”。未核实记录不因有 Badge 就获得发布许可。
- 损坏的 reviewed JSON 或未授权记录会安全回退到空审核集与现有模拟界面，不造成空白页。数据负责人仍需在导入和发布时审查日志，回退不能代替修复。

活动开始／结束必须是含时区时间，结束严格晚于开始。仅 verified 且 start <= now < end 才可能正在进行；pending、historical、mock、缺少时间、非法日期不显示为进行中。到结束时间边界即 expired，不依赖设备所在时区的字符串比较。

## 本次记录数量（逻辑记录，不重复累计 raw 和 processed 副本）

| 类型                          | 已核实 | 待核实 | 模拟 | 历史 |
| ----------------------------- | ------ | ------ | ---- | ---- |
| Store                         | 0      | 1      | 3    | 0    |
| MallInformation               | 0      | 1      | 0    | 0    |
| TransportInformation          | 0      | 1      | 0    | 0    |
| Facility                      | 0      | 0      | 4    | 0    |
| Event                         | 0      | 0      | 1    | 0    |
| Floor / RouteNode / RouteEdge | 0      | 0      | 0    | 0    |
| 合计                          | 0      | 3      | 8    | 0    |

官网新采集事实 0 条，reviewed 发布记录 0 条。mock 的 collectedAt 是整理元数据日期，不是商场事实采集日期。缺失数据仍需商场授权并提供真实清单、营业时间、交通条件、楼层图／坐标和活动时区等资料。

## 本次文件清单与验证入口

新增：

- `data/raw/source-audit-2026-11-10-01.json`、`data/raw/manual-candidates-2026-11-10-01.json`。
- `data/processed/manual-candidates-2026-11-10-01.json`、`data/reviewed/catalog.json`、`data/schema/record-fields.json`、`data/source-policies.json`。
- `scripts/data_pipeline.py`、`scripts/test_data_pipeline.py`。
- `src/types/mallData.ts`、`src/data/catalogValidation.ts`、`src/data/repository.ts`、`src/components/ui/DataStatusBadge.tsx`。
- `docs/DATA_SOURCE_REGISTER.md`、本文档、`docs/testing/TEST-20261110-002.md` 及两个独立批次的测试／截图／源码归档。

修改：

- `HomePage.tsx`、`SearchPage.tsx`、`DiscoverPage.tsx`、`FacilitiesPage.tsx`、`PlaceDetailPage.tsx`、`RoutePage.tsx`、`EventsPage.tsx` 改走统一读取层，未改变路由。
- `src/components/ui/Common.tsx` 复用统一状态标记；未重新设计 UI。
- `README.md`、`docs/CHANGELOG.md`、`docs/ITERATION_LOG.md`、`docs/DATA_STATUS.md`、`docs/DECISION_LOG.md`、`docs/EVIDENCE_REGISTER.md` 同步范围、许可和事实依据。

验证记录见 [TEST-20261110-002](testing/TEST-20261110-002.md)。当前源码快照 47 个文件，旧版本 25 项材料校验无变化；9 个重点接口／设计／配置文件原样保留，详见测试的 integrity-results.json。源政策全未授权，UI 发布记录仍为 0。真实事实和真人研究不在本次通过结果中。
