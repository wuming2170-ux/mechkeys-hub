# PROJECT_CONTEXT.md

Last Updated: 2026-12-22
Current Phase: R3-F1-A 工具行为统计（生产发布）

2026-12-22 已批准发布 482e56a。GA4 已注册 tool_id、result_type、next_type 三个事件维度，保留 asin 和 page_type。发布验证使用的工具事件应从自然行为分析中单独标记。

### R3-F1-A（2026-12-22，Preview）

- 数据流 16575543359，G-0F2Y8C8SJN 与生产一致。12/22 检查时 GA4 显示过去 48 小时未收到数据。已注册事件维度 asin、page_type，未修改后台。发布前需单独确认注册事件范围的 tool_id、result_type、next_type。生产发布后再核验授权会话的实时报告与后续标准报告，空白不等于无人使用。
- 访问预览路径加 #analytics-test 模拟，不加载 Google 代码。正式站保留原拒绝，扩大用途前重新获取旧版同意。依旧尊重 DNT、GPC、撤回和跨标签页停用。新参数只传固定分类，不含输入文本、型号选择、金额或宽高。授权变更前后单独观察覆盖率。
- 每次文档加载按工具各记录一次 tool_start（主动操作）、tool_result（首次有效反馈）、tool_empty（首次无匹配）、tool_next（最近有效工具结果之后首次内容链接点击）、compare_three（首次生成三款对比）。同页工具重复计算不增加分母，重载后需重新操作。空结果可纠正，不算完成。两款生成对比即完成，三款额外计深度。站内搜索只统计当前页主动输入/提交，初始 q 和预填值不计。内部跳转按目标页类型归类，Amazon 意向独立保留，点击不保证到达、购买或订单。
- 报告按相同日期、页面路径与 tool_id 的事件次数计算。完成率 = tool_result / tool_start，后续行动率 = tool_next / tool_result，空结果触达率 = tool_empty / tool_start，三款比较率 = compare_three / compare 的 tool_result。分母为零留空。多工具页面不可只按 URL 归因。result_type 是当前事件的结果类别，不是会话 ID。仅支持同页阶段统计，跨页分析用 GA4 路径探索。
- 覆盖 layout_picker、layout_map、desk_fit、budget、switch_fit、brand_directory、brand_filter、catalog_filter、search、switch_filter、compare。将来新增工具在 trackTools 内映射固定 ID 和结果枚举。修改表单、结果提示、比较表或筛选器时同步回归。

### R3-E6（2026-12-22）

- 基于 R3-E5 正式版 9c153a9。GSC 网页搜索 11/23–12/20 共 2,950 次展示、26 次点击、CTR 0.9%、平均排名 21.5。12/14–20 为 508 次展示、2 次点击、CTR 0.4%、平均排名 28.2。两个窗口重叠。50 条 sitemap 网址中 24 条出现在 28 天网页表，未出现不等于未收录。
- 下表为 28 天页面基线，按展示排序。以展示至少 100 且 CTR 低于全站实际值 26/2950 筛选，再看查询、排名及最近发布日期。页面汇总可能与站点统计不同。

| 页面 | 展示 | 点击 | CTR | 排名 | 处理 |
|---|---:|---:|---:|---:|---|
| /silent-linear-vs-silent-tactile.html | 685 | 3 | 0.4% | 13.0 | 突出配对录音和回弹声 |
| /60_percent.html | 609 | 4 | 0.7% | 25.1 | 布局和 RK61 方向键操作，排名仍是限制 |
| /brand/ | 441 | 2 | 0.5% | 21.7 | E3 刚改版，观察 |
| /brand/leopold.html | 394 | 2 | 0.5% | 13.6 | 布局和蓝牙选型 |
| /65_percent.html | 293 | 3 | 1% | 17.1 | 保留 |
| /guide-beginners.html | 152 | 9 | 5.9% | 53.8 | E4 后观察 |
| / | 123 | 1 | 0.8% | 17.5 | 标题与正文一致，去除年度评测承诺 |
| /75_percent.html | 109 | 1 | 0.9% | 36.5 | 观察排名 |

其余有展示页面均不足 50 次，暂不改写。Keychron 24 次展示、排名 9.7，SteelSeries 10 次展示、排名 8.8，继续观察。新对比页于 12/22 上线，不在基线期。

- 静音轴近 7 天 81 展示、0 点击、排名 8.5。28 天 silent tactile vs silent linear 和反向词分别 7、6 展示，排名 7.9、6.3。silent tactile switches 58 展示、排名 32.5。细分词样本小，不归因于标题。
- leopold keyboard 228 展示、1 点击、排名 11.5。60 percent keyboard layout 56 展示、0 点击、排名 71。品牌目录 mechanical keyboard brands 262 展示、0 点击、排名 28.1。
- 上线后以 Google 重新抓取为观察起点，14 天看方向，28 天对比同页面、查询、设备及相近排名的展示、点击和 CTR。单独评估对比页和布局页的合计点击，避免把流量迁移计作增长。不得将标题改写直接认定为因果。

### R3-E5（2026-12-21）

- 基于 fd86fdc。新增 60% vs 65%（方向键、选词、鼠标空间）和 65% vs 75%（F 行、调试与桌面纵深）。两页使用厂商铝框版规格，计算器为本地尺寸比较。Sitemap 48 → 50。
- 仅把 K vs V vs Q 导向 /brand/keychron.html#series，不新增重复页。现有布局页继续承接单配列选购，/compare.html 保留商品对比功能。
- 12 月 13–19 日 60%、65%、75% 页面曝光分别为 89、17、25，不能当作精确对比词的搜索量。上线后先查新页是否被抓取，再看同组 URL 的总点击和查询分布。

### R3-E4（2026-12-21）

- 已批准发布预览 f660e4d，基于 9cad3ca。保留原网址，分别覆盖首次选购、轴体手感与兼容性、预算及套件总成本。布局选择和美元预算计算均在浏览器内执行，金额为示例，无实时报价。
- 新手、轴体、预算指南双向互链。同步更新指南目录、首页、轴体工具、性价比、热插拔和布局指南入口。保留 E3 品牌入口。
- 观察新手主题查询的点击、CTR 与展示，区分 12 月 9 日的单日集中点击。轴体与预算指南先看首次抓取及收录，再评估完整周期。

### R3-E3（2026-12-21）

- 已批准发布预览 1d7bca2，基于 54738b3。停止常规逐批补商品，优先曝光、自然点击、CTR 和排名。E2 在 12 月 21 日核验 48 个 URL，28 个已收录。
- /brand/ 保留 22 个品牌和 Other Brands，增加六类场景对比和本地筛选。首页、两篇指南、四张布局或用途页及六张品牌页提供相关入口。
- 上线后先确认 Google 抓取新版标题，再比较完整周期。12 月 13–19 日目录 112 展示、1 点击，mechanical keyboard brands 全站 99 展示、0 点击、平均排名 39.2。

### R3-D1-AW（2026-12-21）

- 基于 6e2c8d3 和 AV 的美国站选项及交叉证据，6 款补物理键数，4 款登记完整制造商料号。K70 PRO TKL 的 84 键中仅 61 键支持快速触发。
- Gradient Blue 按配色识别。F75/99 Pro-DE 不用作唯一料号，不推定地区。K8 HE Nebula 与 Lime 分开，保留磁轴兼容限制。
- 六款维持 B 级和原购买权限。证据及限制见 docs/R3-D1-AW.md。运行 node tests/r3-d1-as.cjs。已批准发布预览 03eb820。

### R3-D1-AU（2026-12-21）

- 基于 3e37b20。MX Mechanical、Alloy Origins Core、G515 LIGHTSPEED 三款明确不可热插拔，只有 HyperX 补入 87 键。双料号指向同一 ASIN。
- Logi Bolt、USB-C、2.4 GHz 按输入方式检索。Amazon 美国站当前子款和可售状态仍待确认，三款保持 B 级，未开放 A 级。
- 证据和复验步骤见 docs/R3-D1-AU.md。运行 node tests/r3-d1-as.cjs。已批准发布预览 60256fd。

### R3-D1-AS（2026-12-21）

- 基线 a67d925。三模搜索 125 条，含 G515 与 G915 X LIGHTSPEED。按具体编号确认 25 条 Rapid Trigger 能力，保留键区、软件和轴体限制。未核实不等同于不支持。
- A 级推荐按渠道、场景、证据时间及六项人工核验结果检查。准入清单为空，所有商品等级和购买权限保持不变。无自动抓取或后台监控。
- 详见 docs/R3-D1-AS.md，回归测试 node tests/r3-d1-as.cjs。已批准发布预览 2e3f226。

### R3-D1-AQ（2026-12-21）

- 基线 ac7cbbd。目录 467，指南专属 5，对比 437。保持 27 个暂停购买编号和所有分级，未调整已有搜索及对比直购权限。
- 型号按词匹配，完整标题允许定位原商品。HE 等技术词使用已核验字段。5 个品牌页和 2 个配列页同步收紧本地搜索。
- Best Value 与 75% 仅用人工清单，缺位不补。移除两个已失效的选品引用。C 级入口统一提示核对版本。
- 详见 docs/R3-D1-AQ.md。已批准发布预览 d488dbc。

### R3-D1-AO（2026-12-21）

- 基线 ab53242。新增 6 B、10 C。搜索 467/467 已分级（324 B、143 C），另有 5 条指南专属。对比 437 条（311 B、126 C）。不新增自动推荐。
- 暂停三款 Leopold 对比直购。搜索直购 385，对比直购 410。区分 FC660M 与 FC660MBT、FC650MDS 与 FC650MDSBT，修复 R75、Duck、MK、i-rocks 搜索。
- 仅完成分级覆盖，Amazon 美国站实际所选子款未确认。证据及回归项见 docs/R3-D1-AO.md。已批准发布预览 a45abb5。

### R3-D1-AM（2026-12-21）

- 基线 c911ae6。新增 16 B、8 C。累计 323 B（含 5 条指南专属）、133 C，搜索分级 451/467，对比保留 437 条。尚余 16 条未分级。
- 暂停 abucow 和 iTastatur 两条冲突子款的直购。EK75 暂不确认键数，Gegago 不按线性匹配。T68 E 与 T68 SE 分开，T81E 为 82 键，X82 为 66 键。
- 保留已确认三模，Keymatic 与 Gurjot 仅作版本提示。美国站实际所选子款未核实。详见 docs/R3-D1-AM.md。

### R3-D1-AK（2026-12-19）

- 生产基线 8862b54。本批 14 B、10 C，累计 307 B（含 5 条指南专属）、125 C。搜索已分级 427/467，对比 437 条。无新增自动推荐或分类购买位。
- 区分 Origin、Origins、Original 和 One 2、One 3，统一 OK-M 查询。Origin 仅指定 9 个键位可换，通用热插拔筛选不收录。补充 PowerColor 联名、KTT Baby、BOX White、EC Iris V2 和 Outemu 兼容提示。
- 暂停 Origin Vintage 茶轴、两款 OK-M、One 2 Pro Mini 白色银轴及两款 Mini Aura 冲突商品的购买入口，累计暂停 22 条。详见 docs/R3-D1-AK.md。

### R3-D1-AI（2026-12-19）

- 生产基线 bbacd96。本批 14 B、10 C，累计 293 B（含 5 条指南专属）、115 C。搜索已分级 403/467，对比 437 条。无新增自动推荐或配列购买位。
- 区分 FC750R PD 与 FC750RBT、Majestouch 2 与 2SS、108 键与 8K。补充 Zero 6108 的三模连接和 3/5 脚机械轴兼容范围。FC730MBT 保留共享数字区提示。
- 暂停两款 Matcha、Nazca 冲突版和 FILCO 红轴冲突版直购，累计暂停 16 条。未确认的子款不参与精确轴体匹配。证据与验收说明见 docs/R3-D1-AI.md。

### R3-D1-AG（2026-12-19）

- 生产基线 a433b53。本批 14 B、10 C，累计 279 B（含 5 条指南专属）、105 C。搜索已分级 379/467，对比 437 条。本批无新增自动推荐。
- KI99 Pro 静音与非静音分开。A99 Pro 为 97 键。AL65、VK66 Pro 暂不按 60% 或 65% 精确匹配。轴体手感与换轴兼容性分开核对。
- 暂停粉色 A98、OG87、OG104 和 K108 Pro 直购，累计暂停 12 条。保留原搜索限制。证据与逐款说明见 docs/R3-D1-AG.md。

### R3-D1-AE（2026-12-19）

- 生产基线 b869844。本批 18 B、6 C，累计 265 B（含 5 条指南专属）、95 C。搜索 467 条，已分级 355 条，对比 437 条。B0B87N1714 维持搜索无直购。保留 8 项暂停。美国站子款未直接确认。
- 型号后缀与驱动、轴名分离。6 款各有 108 键，K580 和 K550 宏键独立计数。Mint Mambo 归线性。冲突子款不参与精确规格筛选，不新增分类购买位。证据与回归范围见 docs/R3-D1-AE.md。

### R3-D1-AC（2026-12-19）

- 生产基线 007356d。本批 13 B、11 C，累计 247 B（含 5 条指南专属）、89 C。搜索 467 条，已分级 331 条，对比 437 条。B0DZ28ZGYL 限型号与编号识别，累计暂停直购 8 条。美国站子款未直接确认。
- 键数与型号、配列分开。未分级目录商品仅当标题与键数型配列一致时参与精确键数查询。三款补三模。保留 F75 Max 原浏览位，F2088 不新增全尺寸购买位。详见 docs/R3-D1-AC.md。

### R3-D1-AA（2026-12-19）

- 生产基线 21dae84。本批 15 B、9 C，累计 234 B（含 5 条指南专属）、78 C。搜索 467 条含 307 条已分级，对比 438 条。保留七项暂停、搜索直购 401 条和对比直购 430 条。美国站所选子款未核实。
- 九个争议版本保留型号与核对提示。A75 补三模、线性与 Alice 键帽提示，CHERRY MX 2.0S 补全尺寸，不开放新的分类购买位。HK GAMING GK61 v3 机械版与 Geeky 分开。Keychron 品牌页统一热插拔写法，复古 C2 红轴仍按编号区分。详见 docs/R3-D1-AA.md。

### R3-D1-Y（2026-12-19）

- 基线 c521594。新增 16 B、8 C，累计 219 B（含 5 条指南专属）、69 C。搜索 467 条含 283 条已分级，对比 438 条。新增暂停 B0C49N4MKS、B0DD4Z4PMG，累计暂停 7 条。美国站实际子款未直接核实。
- 白色 Q5 Pro、K2 V3 的 Banana 轴和 K510 可按段落手感检索。6 条冲突版本保留核对提示。Q13 Max 兼容 96% 和 Alice 筛选。Q6 Max 白色套件需另购键帽与轴体，B0CSXYG85H 维持仅搜索无直链。详见 docs/R3-D1-Y.md。

### R3-D1-W（2026-12-19）

- 生产基线 28d282e。本批 19 B、5 C，累计 203 B（含 5 条指南专属）、61 C。搜索 467 条中 259 条已分级，对比 438 条。保留原有五项购买暂停和两款 Filco 无直链状态。美国站子款未直接确认。
- DARK MOUNT 仅有线。BlackWidow V4 绿轴及 V4 Pro 橙轴移除无依据的 Rapid Trigger 标签。配列和手感补录不增加全尺寸或手感分类购买位。证据见 docs/R3-D1-W.md。

### R3-D1-U（2026-12-19）

- 生产基线 96e1bbf。本批 20 B、4 C，累计 184 B（含 5 条指南专属）、56 C。证据和回归范围见 docs/R3-D1-U.md。美国站子款尚未直接核实。Filco B07MNNC2VJ 无可靠编号匹配，暂停所有直购并保留版本核对。保留原有四项购买暂停。
- 搜索 forSearch、对比和轴体页 forComparison 分组展示 Apex 5，普通机械目录 forDisplay 排除混合触发。T68-C 按 68 键展示。两款 K3 限定矮轴兼容。全尺寸补录不开放新购买位，BlackWidow 矮黄轴不增加线性购买位。
- 黑色 J1 从 Other 移至 Keychron（78 / 61），搜索仍无直购。搜索 467 条含 235 条已分级，对比 438 条。

### R3-D1-S（2026-12-19）

- 生产基线 3be0e69。第九批详见 docs/R3-D1-S.md。22 B、2 C，累计 164 B（含 5 条指南记录）、52 C。未直接验证美国站所选子款。
- 搜索使用 forSearch，467 条含 GMBK 薄膜键盘型号说明。其余目录使用 forDisplay，排除该机型。黑色 B0DCHKHZNS 型号冲突，暂停购买并清空争议规格。两款均无购买入口，原有两项翻新暂停保持。对比 438 条。Glorious 品牌页 17 张商品卡与 2 条独立说明。
- 7 个套件按 barebones 独立分级，排除自动推荐。NuPhy 8 个矮轴款用 swapScope 分代展示，排除通用热插拔。GMMK PRO 黑色 Fox 成品不新增轴体页手感购买位。

### R3-D1-Q（2026-12-19）

- 基线 07d9ffc，第八批 24 个 ASIN 详见 docs/R3-D1-Q.md。新增 9 B、15 C，累计 142 B（含 5 个指南专属记录）、50 C。美国站具体子款尚待核实。
- 翻新商品按 condition 分组，搜索 11 款中 5 款沿用直购，比较与轴体页各 7 款。暂停记录仅可显示已确认的 C 级翻新提醒，不授予购买或推荐权限。全尺寸配列纠偏不新增购买入口。
- RGB K3 V2 不限定轴色。两款 K2 HE 需按代际核对磁轴。HERO 68 HE 标注厂商 65% 及 68 键核对提示，暂不参与精确配列筛选。

### R3-D1-O（2026-12-19）

- 生产基线 8aae5b7。第七批 24 个 ASIN 见 docs/R3-D1-O.md。新增 20 B、4 C，累计 133 B（含 5 个指南专属记录）、35 C。美国站具体子款待核，无新增自动推荐或购买权限。
- 搜索及配列页使用 ProductQuarantine.switchMatch，五个可搜索品牌页的 data-switch-terms 需与展示轴名和分级同步。Blue 为轴名，clicky 为手感，Bluetooth 单独匹配。九款未分级的特殊轴仅收紧通用换轴展示。保留 GMMK 3 HE 的机械轴兼容性。Apex 7 料号冲突单列，Q6 Ultra Banana 需先核对包装。

### R3-D1-M（2026-12-19）

- 生产基线 4cb6972。第六批 24 个 ASIN 见 docs/R3-D1-M.md。新增 16 B、8 C，累计 113 B（含 5 个指南专属记录）、31 C。美国站具体子款仍待核，未增加自动推荐或购买权限。
- 便携页固定 30 个浏览编号，19 款型号对照、8 款待核、2 款翻新、1 款全尺寸参考。B07W86N3JV 不自动进入全尺寸购买网格。磁轴按版本核对，翻新标识独立保留，禁止用展示编号拼接购买链接。

### R3-D1-K（2026-12-19）

- 生产基线 9f52641。第五批 24 个 ASIN 见 docs/R3-D1-K.md。新增 19 B、5 C，累计 97 B（含 5 个指南专属记录）、23 C。美国站具体子款待核，自动推荐仍只允许 A 级。
- 热插拔页固定原 30 个浏览编号，23 款型号对照、7 款待核。编号只选择已有商品，不能生成购买链接。M87 Pro 暂停 75% 筛选。K108 Pro、M87 Pro、K95 搜索无直购，三款及 B75 Pro Max 均未加入对比库。

### R3-D1-I（2026-12-19）

- 生产基线 5e76049。第四批 24 款见 docs/R3-D1-I.md。新增 20 B、4 C，累计 78 B（含 5 个指南专属记录）、18 C。美国站具体子款待核。K10 Max Banana、Leopold FC660MBT 和两个 SOLAKAKA A75 仅供浏览，不开放自动推荐。
- A75 和 K673 PRO 使用独立 ASIN 和待核配色提示，不按标题合并。颜色线索不进入规格筛选。C3 Pro 8K 保留 QMK 和 Launcher，不承诺 VIA。Leopold 搜索直购继续受限。

### R3-D1-G（2026-12-19）

- 生产基线 7c6e1cd。第三批 24 款见 docs/R3-D1-G.md。新增 20 B、4 C，累计 58 B、14 C。美国站具体变体未直接验证。F99 Pro、K8、K552、V5 8K 只用于浏览核对，购买权限不变。
- 用 swapScope 表达 K3 V2 光轴、K3 V3 和 Air75 V2 矮机械轴、K10 HE 磁轴适配范围，排除通用换轴匹配。MX 3.1 搜索不开放直购，不加入对比库。

### R3-D1-E（2026-12-19）

- 基线 R3-D1-C 已发布 472bc6c。第二批 24 个 ASIN 的证据见 docs/R3-D1-E.md。19 款 B（含 5 个指南专属记录）、5 款 C。两批累计 38 B、10 C。美国站在售子款仍未直接核验，无 A 级自动推荐。
- 不把指南项加入商品库，不按 ASIN 恢复购买权限。F75 Reaper、WIN60 HE、Daybreak Silent Red 保留核对提示；品牌或版本未确认前不可恢复强推荐。普通机械热插拔与专用磁轴分开。Q1 Ultra 8K 使用 ZMK 和 Launcher，普通 Huntsman Mini 不承诺 Rapid Trigger，MX Mechanical 的 USB-C 只用于充电。

### R3-D1-C（2026-12-19）

- 以已发布的 R3-D1-A dfed95a 为基线。首批 24 款证据见 docs/R3-D1-C.md，19 款 B 级可对照型号，其中 8 款优先复核，5 款 C 级仅供浏览。美国站在售子款未直接核验，无 A 级或 D 级。
- 新的自动推荐必须通过 ProductQuarantine.canRecommend，未分级不自动放行。保留原有浏览、比较和各入口购买权限。使用 forDisplay 后的字段，不能按原始标题恢复冲突规格。

### R3-D1-A（2026-12-19）

- 共用展示规则同步 Apex 9 TKL 和两款 Huntsman Mini 标题。搜索新增 5 个独立指南结果，按原 ASIN 定位编辑卡片，不作为可比较或推荐商品导入。
- 搜索和比较共用直链校验。30 个仅比较端已有直链的差异项列入搜索限制清单，另 31 个没有两端通用直链资格。保留原始证据及各入口权限，未替 Leopold 恢复品牌页购买链接。切勿按 ASIN 自动拼接新购买链接。后续仍需外部变体核验。
- R3-C8 发布后 SteelSeries 在 GSC 显示已发现但尚未编入索引，已提交一次并获优先抓取回执。

### R3-C8（2026-12-19）

- SteelSeries 品牌页按 TKL、全尺寸及 Mini 对比 Apex 5、7、9 和 Pro，新增系列及布局筛选、搜索、面包屑和七条 FAQ。纠正 Apex 9 TKL 标题和图片说明中的 Mini 混用。保留 11 条商品、图片地址、购买链接及 60% 方向键内链。Sitemap 仅更新此页日期。正式站已发布 812c9e7，页面和站点地图与审核源码一致。已验证 12 个站内目标和三个布局锚点。下载正式页面后通过八档屏宽、筛选和商品跳转测试。未提交 GSC 请求。
- R3-C7 发布后，Corsair 页在 GSC 显示已抓取但未编入索引，已请求编入索引一次，Google 确认加入优先抓取队列。

### R3-C7（2026-12-18）

- Corsair 品牌页新增 10 款配置对照，说明 K70 PRO TKL 混合轴体、GALLEON 数字区和 K65 布局差异。新增系列与布局筛选、搜索、面包屑及七条 FAQ。保留 16 条商品、图片和购买链接。Sitemap 仅更新此页日期。正式站已发布 00447e1，页面及站点地图与已审核源码一致。12 个站内目标和两个布局锚点已验证。下载正式页面后通过八档屏宽、筛选和商品跳转测试。未提交 GSC 请求。
- R3-C6 发布后，Razer 页在 GSC 显示已编入索引，已请求重新编入索引一次，Google 确认加入优先抓取队列。

### R3-C6（2026-12-18）

- Razer 品牌页新增 BlackWidow 与 Huntsman 分布局对照、8KHz 版本说明、系列和轴体筛选、搜索、面包屑及七条 FAQ。两款 Huntsman Mini 标题和图片说明移除未核实功能。保留 19 条商品、图片地址和购买链接。Sitemap 仅更新此页日期。正式站已发布 b42b45e，页面和站点地图均与已审核源码一致。12 个站内目标和两个布局锚点已验证。下载正式页面后通过八档屏宽和筛选测试。未提交 GSC 请求。
- R3-C5 发布后，Logitech 页已通过 GSC 请求编入索引一次，Google 已确认加入优先抓取队列。

### R3-C5（2026-12-18）

- Logitech 品牌页新增八款选购对照、官方规格链接、系列筛选、搜索、面包屑和六条 FAQ。保留全部 20 条商品、图片、购买链接和布局页内链。Sitemap 仅更新此页日期。正式站已发布 bc3900d，页面与站点地图和已审核源码一致。12 个站内目标和两个布局锚点已验证。下载正式页面后通过八档屏宽和筛选测试。未提交 GSC 请求。

### R3-C4（2026-12-18）

- Keychron 品牌页新增三款机身宽度示意、五款配置对比、K/V/Q 选择与磁轴版本说明、筛选、面包屑及七条 FAQ。保留原有 77 条商品、图片和购买链接及 R3-C3 正文内链。Sitemap 仅修改此页日期。正式站已发布 225be3d。页面和 Sitemap 与预览一致，13 个站内目标及 8 种屏宽复测通过，未提交 GSC 请求。

### R3-C3（2026-12-18）

- 五个布局页和十个品牌页新增 15 对双向正文链接。品牌页回链直达键位说明或桌面计算器。65% 仅新增 Glorious，保留原 Leopold 链接。未补录未经核实的商品。非导航来源至少两个的品牌页从 1 个增至 11 个。正式站已发布 4de9fc5，15 页与预览一致。下载后通过 90 组屏宽检查和 30 条链接点击测试。未提交 GSC 请求。

### R3-C2（2026-12-18）

- 19 个品牌详情页更新介绍、分享摘要、比较入口和小屏排版，品牌目录同步短句。HyperX 归属和 GMMK 展开错误已纠正。未更改商品、ASIN、链接、站点地图及索引设置。65% 精选与品牌目录的版本覆盖差异仍待单独核实。正式站已发布 cb356a9，20 个修改页面与预览一致。下载后 144 组屏宽测试和 Compare 验证通过。

### R3-B12-B（2026-12-18）

- full-size.html 新增 104/87 键切换、桌面空间计算器、四款分场景推荐、尺寸对比、六条 FAQ 和剩余 75 款筛选。保留 A1 的商品校验及购买暂停状态。Sitemap 只修改此页日期。正式站已发布 590711c，页面和 Sitemap 与预览一致。下载正式文件后通过四种屏宽测试，79 个商品图片地址和 77 个购买链接保持一致。未提交 GSC 请求。

### R3-B12-A1（2026-12-18）

- GALLEON 100 SD 改为 Custom / Stream Deck，保留搜索、品牌和对比展示。Glorious 黑色 GMMK 3 Renewed 保留图片与翻新说明，暂停购买。K10 Max 和 V6 Max 各两个变体补齐 USB-C 有线连接。
- 本地 Chromium 验证 Full Size 79 张商品卡、79 张图片、77 个购买链接。Cherry KC200 维持暂停。搜索 full size 包含套件等，85 条。正式站已发布 73e2841。18 个线上文件与预览一致，下载后通过 390 和 1440 px 复测。

### R3-B11-C（2026-12-18）

- 正式站已发布 0dedb7f。四个 HTML 页面及 Sitemap 与预览逐字节一致。下载正式站文件后用本地 Chromium 验证四种视口，商品图片地址和购买链接与上线前 57 款一致。未提交 GSC 请求。

- tkl.html 加入 TKL 和全尺寸同尺度切换、87/88 键说明、导航键示意、四款静态推荐文案、目录筛选和 7 条 FAQ。图片及购买链接从通过检查的现有商品卡提取，不新增商品或联盟参数。补齐面包屑，保持 ItemList 移除状态。
- GSC 11 月 19 日至 12 月 16 日基线仅 3 次展示、0 点击，未披露查询词。上次抓取为 10 月 15 日。后续先观察抓取时间与展示覆盖。

### R3-B11-B（2026-12-18）

- 正式站已发布 c040537。四页及 Sitemap 与预览逐字节一致。下载正式页和商品脚本后，在本地 Chromium 的 320、390、768、1440 像素视口验证布局切换和锚点。未提交 GSC 请求。

- 75_percent.html 保留标题、H1、四款推荐与扩展商品逻辑。增加 84 键和 81 键布局切换、四款导航键对照、四类快捷键场景和 8 条 FAQ。按美式版本图片统计实体按键，旋钮和屏幕另列。
- 修正布局指南的 84-84 及 H1 漏项，从布局、新手、游戏三个页面增加正文链接。更新布局指南与 75% 页的 sitemap 日期。
- GSC 2026-11-19 至 12-16 基线为 107 次展示、1 次点击、平均排名 38.6。13 个可见查询共 46 次展示，唯一点击未能归因。

### R3-B11-A（2026-12-18）

- 仅移除 tkl.html 和 full-size.html 中共用的过期 ItemList。两页均声明 30 项、实际仅列出相同的 3 项。保留 WebSite、BreadcrumbList、商品目录和渲染逻辑。
- 正式站已发布 b17abf3。两页均与预览逐字节一致，线上脚本离线渲染 TKL 57 张、Full Size 80 张商品卡。未提交索引请求。

### R3-B9-C（2026-12-18）

- 正式站由 2cbb145 更新至 64f0f7c。五个 HTML 页面及 sitemap.xml 与预览逐字节一致。桌面及 390px 手机视口通过布局切换和导航锚点测试。

- 65_percent.html 保留标题、H1、四款推荐及商品数据。新增 68 键和 61 键示意图切换、四款右侧键位对照及日常快捷键示例。图为通用示意，具体键帽标记按美式版本区分。
- GSC 11 月 19 日至 12 月 16 日基线为 299 次展示、3 次点击、平均排名 16.9。上线后按重新抓取时间观察页面点击、展示和方向键相关查询。

### R3-B9-B（2026-12-18）

- 正式站由 215d32a 更新至 2cbb145，桌面端 Fn 切换与锚点已通过，手机放大功能待实测。60_percent.html 加入 K617 Fizz 有线版 Fn 示例图、方向键操作、四个日常使用场景和六条 FAQ。操作说明依型号区分，保留四款推荐及商品数据。
- GSC 11 月 19 日至 12 月 16 日基线为 595 次展示、4 次点击、平均排名 27.3。上线后按重新抓取时间评估，不将匿名查询归因到特定关键词。

### R3-B9-A（2026-12-18）

- 正式站 215d32a。16 个部署文件与预览一致，使用下载的正式站脚本和数据验证了搜索筛选、比较表及索引同步。

- 仅对 B0DT43NNNF 校正为 65%（68 键）。[AULA 官方规格](https://aulagear.com/products/aula-win68-he-series) 明确为 65%，[同 ASIN 记录](https://www.u-buy.co.uk/product/PRW12YU5C-aula-win68-he-mechanical-gaming-keyboard-60-hall-effect-magnetic-switch-rapid-trigger-mode-adjustable-actuation-8000hz-polling-rate-rgb-backlit) 标明 68 键，站内对应商品图可见独立方向键和右侧导航列。零售标题中的 60% 与配列冲突。未直接读取 Amazon 当前详情页。
- 60% 竞技位换为 [AULA WIN60 HE](https://aulagear.com/products/aula-win60he-max)（B0DSMWJD6M，61 键，站内对应图无独立方向键），保留 WIN68 HE 品牌卡、图片、搜索与比较入口。未改 65% 四款精选。历史内嵌数据保留，由 product-quarantine.js 按 ASIN 校正。

### R3-B7（2026-12-18）

- 正式站已从 16b4a8b 更新到 0bcdee9。清理 17 页重复描述，首页沿用原主标题文字和样式。默认分享图位于 /og-image.jpg，Leopold 保留专图。
- 正式站 48 个站点地图页面、搜索页和 404 页均通过检查。49 页分享标签和两张 1200 × 630 分享图验收通过。分享标签始终使用正式域名。

### R3-B6（2026-12-18）

- 正式站已从 6f35b63 更新到 16b4a8b。GSC 已选择 /brand/ 为规范网址。导航、404 页面、品牌返回链接和站点地图统一到 /brand/，保留 23 个品牌详情地址。
- 正式站已验证 /brand、/brand/index.html 和 /brands.html 均以 308 单跳到 /brand/，保留查询参数。50 页检查通过。移动端验证限于导航源码，浏览量仅在预览测试模式下验证。

### R3-B4（2026-12-18）

- 正式站基线 1d762fd。基于 R3-B2 结项记录 aea75d3 更新 Leopold 四款型号对比、配列选择、FAQ、面包屑与分享图。目录标明四款精选型号，新增 TKL、65% 和无线指南三处入口。没有恢复品牌页购买按钮。
- GSC 基线 11 月 19 日至 12 月 16 日，388 展示、2 点击、平均排名 13.5。12 月 1 日抓取快照早于 V1，待正式发布后确认重新抓取再评估。

### R3-B2（2026-12-18）

- 当前正式站为 1d762fdd5c5ab1d86e4cad995a7bcb9521f37306，发布前基线 f58aa38，开发基于 R3-A2 结项记录 21f31d3。保留静音轴对比页路径，更新搜索摘要、按下与回弹说明、外部试听、场景、移动端表格及 FAQ。新增 guides.html、guide-switches.html、switches.html 三处入口。
- GSC 单页基线 2026-11-19 至 12-16，729 次展示、3 次点击、平均排名 14.7。发布后用完整 28 天对照，关注直接比较词与泛品类词，保留小样本提示。

### R3-A2（2026-12-18）

- R3-A2 当时发布版本为 f58aa38。MechKeysHub 账号 421410726，媒体资源 570862812，MechKeysHub Web 数据流 16575543359（https://mechkeyshub.com，G-0F2Y8C8SJN）。增强型衡量关闭。已注册事件级维度 asin 和 page_type。修正后实测三次访问新增三次浏览、四次曝光、一次首次点击和一次点击。12 月 18 日两轮验收包含 7 次浏览（含 2 次重复）、16 次曝光及 2 次点击，不作为自然增长依据。
- 预览在 URL 末尾加 #analytics-test 可本地模拟。正式站仅在访客同意后加载。页面地址不含查询串和片段，来源仅保留 origin。此方案不提供完整 UTM 归因。
- 按页面路径和 ASIN 分组，点击率为 amazon_first_click 次数除以 amazon_impression 次数，分母为零时不计算。同一次页面加载的同款商品只记一次曝光（链接至少一半进入视口或发生点击）和一次首次点击，amazon_click 记录所有有效点击。仅代表参与统计访客的购买意向，不代表订单。

### R3-A1 联盟暂停期间的购买入口（2026-12-18）

- R3-A1 当时发布版本为 `47e1183d25f61727f0f8c8bd5f52a1181a6b7535`，52 个线上资源与发布版本一致。搜索首测暂时不可用，随后四次查询成功，后续留意加载稳定性。历史密钥仍需账户持有人轮换。

- 基于正式站 fec46cf 与 R2 结项记录 6cb554a。当前不参加 Amazon 联盟，不使用历史追踪标签或佣金声明。历史日志中的旧要求仅作追溯。
- 确认过的购买目标使用 https://www.amazon.com/dp/{ASIN}/，保留 nofollow 和 noopener。索引原有的广告跳转只保留商品标识，不新增购买入口。按用户要求恢复 R2-E3 原有商品图及 image 字段，保留原有去重和购买状态。原图授权尚未独立核实。
- 后续先执行 node scripts/sync-search-index.mjs --check，检查静态卡片、搜索、Compare 和分类页，确认链接、披露和购买状态一致。重新加入联盟须单独决策，核实新账户及标签后同步链接与披露。

## 开发进度与接续计划（2026-12-17）

- 仅适用于 MechKeysHub。接续时先核对 GitHub main、开发分支和 Vercel 正式域名对应的提交。项目工作规则见 AGENTS.md、PROJECT_RULES.md，发布证据见 CHANGELOG_AI.md。
- 2026-12-16 已发布 R1-A1.2，2026-12-17 复核 main 与 Production 均为 `469b42539a87a953919fc69481fa34de3127de20`，Vercel READY。开发分支 `codex/product-trust-r1-a1` 的 `473340b` 已记录上线验收。下一分支应保留这些文档更新。
- 13 个页面已接入商品隔离。B08TVN6M4K、B07QXVCNZZ、B0B3SDTHC8 继续隔离，原始证据保留。恢复前需核实同一 ASIN 的实际变体并单独获批。过滤中断时清空整批，搜索索引故障时显示提示。
- 上线复核覆盖 13 页、首页 30 个购买入口、搜索和比较交互。104 项过滤和 10 项搜索检查为脚本模拟。六页手机、平板完整测试在 Preview 完成。Switches 既有报错仍在。
- A、B1–B3 已有分阶段审计，未完成全库逐条认证。主数据当时为 625 条、606 个不同 ASIN。内嵌数组、搜索索引、静态品牌卡、编辑推荐独立维护。勿用旧生成脚本覆盖人工内容。Leopold V1 保留四款型号指南，未恢复购买按钮。

### R2-E3 AK96 布局和轴体收尾（2026-12-18，正式上线，R2 已结项）

- main 与 Production 均为 `fec46cfb0735bbc8a369f95283fdcd94539b3d3b`，13 个变更站点文件与批准版本一致。正式站搜索、Compare、品牌、轴体和全尺寸页验收通过。467 个可搜 ASIN，439 款可比较，59 条排除记录。

- 仅修正 B0FDW8TNWL 和 B0FGYBW71Y。两者均为 96 键，不据此推断 96% 或 100%。MOFII 两条同名 AK96 不变。搜索区分键数与布局，red 仅匹配独立单词。
- GEEZER 同一 [ASIN 资料](https://device.report/geezer/ak-96) 标明预润红轴，[型号资料](https://pcgaminguniverse.com/best-budget-mechanical-keyboards-under-50/) 标明线性红轴。Meidosa 同一 ASIN 的 [Desertcart](https://angola.desertcart.com/products/766314392-ak96-mechanical-keyboard-smart-display-and-knob-top-mount-96) 和 [Ubuy](https://www.ubuy.fi/en/product/QPV21CPJQ-ak96-smart-mechanical-keyboard-gaming-96-keys-full-size-with-led-colorful-backlit-clicky-creamy-sounding-usb-wired-computer-keyboard-with-volume) 轴体资料冲突，留空并退出轴体分类。未直接确认 Amazon 当前在售变体。
- 基于 cd912c7 和验收记录 f18b88c。保留隔离和购买目标。R2 最终审计两项重点问题已处理。SOLAKAKA A75 同名商品区分留作低优先级体验项。

### R2-E2 商品标题和布局（2026-12-18，已正式上线）

- main 与 Production 均为 `cd912c7897311c8d6b955c17f37b7625e3e6c601`。正式域名 36 个变更文件与获批版本一致。三种屏宽下 439 个 Compare 标题及 416 条 keyboard 搜索结果无截断。96% 搜索 32 条，Full Size 搜索 88 条，两个品牌页及对比表通过验收。

- 按同一 ASIN 的完整目录标题校正旧摘要，保留套件与翻新提醒。品牌卡和分类页允许标题换行。新增商品请复核同一 ASIN 的标题、变体、图片与布局，并运行 node scripts/sync-search-index.mjs --check。
- B09YZ3BNYP 和 B08JCVPZPQ 归入 96%，退出 Full Size。依据为 [Glorious GMMK 2 96% 产品指南](https://www.gloriousgaming.com/en-de/pages/guide-gmmk2-96) 及 RK100 对应 ASIN 记录中的 96% 和 100 键标注。未按整个型号系列批量更改。
- 基于正式版 674fce9 和验收记录 5a331dd。保留 E1 连接方式、原始历史记录、链接和隔离范围。未逐一核实 Amazon 在售变体。

### R2-E1 连接方式治理（2026-12-18，已正式上线）

- main 与 Production 均为 `674fce9f2e0d94d42b49716ba271ac1ef4505223`。正式域名 16 个变更文件与 Preview 一致，搜索和 Compare 验收通过。129 条搜索记录和 119 条 Compare 记录的连接方式仍未知，按证据逐项补充。

- 仅按 ASIN 维护 product-quarantine.js 中的 connectionModes。优先查看准确型号的说明书及厂商规格，其次核对同一商品标题明确列出的输入方式。无线未指明协议时只标 Wireless (mode unspecified)。仅有接口、充电或接收器字样不认定为有线输入。缺失、冲突和未审核的 ASIN 保留 null。模式未列出不代表不支持。
- 对比、搜索与分类页使用相同展示记录。原始快照包含旧连接值，不得直接用于展示。新增商品先审核连接模式，复查 scripts/sync-search-index.mjs --check 和 Compare。保留 D3 隔离、购买链接与索引范围。
- 重点型号资料见 [K2](https://www.keychron.com/products/keychron-k2-wireless-mechanical-keyboard)、[K3 V2](https://www.keychron.com/products/keychron-k3-wireless-mechanical-keyboard)、[K6](https://www.keychron.com/products/keychron-k6-wireless-mechanical-keyboard)、[K10 HE](https://www.keychron.com/products/keychron-k10-he-wireless-magnetic-switch-keyboard)、[MX Mechanical](https://www.logitech.com/en-us/shop/p/mx-mechanical.920-010551)。KN85 B0DBZGH5XM 采用同款[经销商资料](https://www.desertcart.jp/products/671400711-kn85-wireless-mechanical-keyboard-75-layout-bluetooth-2-4ghz-usb)。未逐一核验 Amazon 在售变体。

### R2-D3 正式上线（2026-12-18）

正式提交 4eed44241506c95442b495456df0f949e4109d7a，Vercel dpl_EjBQGKZxggVHir4y7dRCFkEYbWfn READY。正式站 15 个变更文件与批准提交一致。526 条索引中 59 条仍排除，467 个独立 ASIN 均可精确检索。407 个带联盟标签的购买入口，60 条只展示信息。439 条 Compare 规格一致，8 款裸套件均可搜索。390、768、1440 像素下 416 条 keyboard 结果无标题截断及横向溢出。未核验 Amazon 实时变体及库存。

### R2-D3 搜索索引覆盖和商品一致性（2026-12-17）

- 分支 codex/product-trust-r2-d3，基于 R2-D2 正式版和上线记录，仅 Preview。按 ASIN 核对 12 份动态商品列表及原搜索结果。原 291 条索引不变，追加 235 条，仍排除 59 条。可搜 467 个独立 ASIN，覆盖 Compare 全部 439 款、417 个品牌购买 ASIN、8 款裸套件。导购独有的 5 个链接及无 ASIN 的型号说明未作为新商品导入。
- 原 194 个购买入口保留，新增 213 个同 ASIN 直达入口。60 条仅展示信息，包括原 38 条及新增的 16 条 Leopold、2 条 Filco、3 条待核实记录和 1 条仅在专题数据出现的 Ducky。未恢复隔离或暂停入口，未逐项核查 Amazon 当前变体。
- 后续目录更新运行 node scripts/sync-search-index.mjs 并用 --check 复核。不要删除历史行或手改生成段。首页现有导航只链接搜索页，已移除没有对应输入框的索引预加载。

### R2-D2 正式上线（2026-12-17）

正式提交 90104da1647bae8fec647067b9b18bc42e541f0e，Vercel dpl_dejUmnD83VYik5oTWzarZH1sUXY4 READY。35 个变更文件与预览一致，搜索索引未变。复核 467 个 ASIN、424 张品牌卡。Compare 439 款，8 款裸套件明确提示不含轴体，搜索 232 条中含 6 款裸套件。三种宽度实测通过。轴体三分类、TKL、全尺寸、热插拔专题均未混入裸套件。布局未知 62 款，非裸套件轴体未知 66 款，仍待核实。

### R2-D2 裸套件、布局及轴体（2026-12-17）

- 分支 codex/product-trust-r2-d2，基于 R2-D1 正式版及其上线记录，仅 Preview。8 款裸套件在品牌、Compare 及现有搜索入口明确不含轴体，退出成品推荐和轴体筛选。搜索索引仍覆盖其中 6 款。
- 按确切 ASIN 统一 layout、switch_type 和 switch。优先保留同一商品的明确型号、轴体及键数，未证实的旧默认值留空。Compare 区分 Unknown 和裸套件。依据为现有商品标题、已有纠偏及部分厂商规格抽查，未逐款核验实时变体。
- 不改原始数组、隔离清单、搜索索引及购买目标。后续更新需同步静态品牌卡。复核参考 Keychron Q6 Max、K2 HE、Q1 HE、K6，Glorious GMMK 3 指南，EPOMAKER F99 及 Logitech MX Mechanical。

### R2-D1 正式上线（2026-12-17）

正式提交 487beb1f8bbb9bb181cc5188752d72332fe76566，Vercel dpl_8nUQZTvBbqbmgD7FihR1YSk5stV7 READY。30 个文件均返回 200，27 个变更文件与预览一致。Compare 439 款，390、768、1440 像素实测三态正确，两款 Filco 均为 No。热插拔专题 30 款，已复测 Filco、Redragon、Keychron 品牌卡。热插拔 220 款、RGB 169 款仍为未知，未逐款核验厂商变体。

### R2-D1 热插拔与 RGB 三态治理（2026-12-17）

- 分支 codex/product-trust-r2-d1，基于 R2-C4-E 正式版和上线记录，当前仅 Preview，未获正式发布批准。
- product-quarantine.js 在原隔离与纠偏后按 ASIN 统一输出 true / false / null。467 个在用 ASIN 的判断依据为同一商品的现有展示标题、GMMK 2 编辑说明及 Filco 明确 No。旧抓取的 false、普通背光和可换键帽不能单独证明功能。新增或变更商品需复核对应 ASIN 和静态卡片。未逐一核验厂商 SKU。
- Compare 显示 Yes / No / Unknown，品牌卡只保留有依据的正向标签，热插拔专题只列明确支持的商品。未调整原始商品、隔离名单、链接、SEO 或搜索覆盖。

### R2-C4-E 正式上线（2026-12-17）

正式提交 97b24665fb103ca8b3f80cf0b74829af79cb8118，Vercel dpl_75fC5yQNTLZFSDN8GZ586sjN3eHf READY。30 个正式站文件通过，226 个搜索结果在四种视口实测无标题截断、按钮错位或横向溢出。目录 420 条及 4 个导购型号，417 个独立购买 ASIN，Compare 439，搜索 232 条（194 个购买入口）。两款 B75 指向各自变体，静音导购暂停 RK84 链接。保留 9 个冲突隔离。K108 Pro、黑色 KJ1、小鸭键盘及编码跳转链接仍待核实。未核实 Amazon 实时变体。

### R2-C4-E 搜索标题与商品展示（2026-12-17）

分支 codex/product-trust-r2-c4-e，基于正式版 fcaf92d 和验收记录 548c5a2。搜索标题自动换行，图片完整显示，购买区对齐。核对同一 ASIN 的标题、图片和链接，隔离 9 个冲突，排除 6 个剪刀脚商品，修正 27 个品牌字段并移动 17 张卡片。静音导购保留 RK84 说明，暂停冲突购买链接。目录 420 条及 4 个导购型号，417 个独立购买 ASIN，Compare 439，搜索 232。保留原始索引、历史数据和隔离规则。K108 Pro 品牌、编码跳转链接、黑色 KJ1 和小鸭键盘仍待核实。未核实 Amazon 实时变体。待独立上线授权。

### R2-C4-D 正式上线（2026-12-17）

正式提交 fcaf92db39e9a89561d706d8a03dacc97c8cfc81，Vercel dpl_2y6bQCaLyDfjEA3evpn17Fe88CdC READY。30 个正式站文件通过核对。目录 434 条展示，另有 4 个 Leopold 导购型号。431 个购买 ASIN 无重复，Compare 453、搜索 247。三款比较及移除、Geeky 命中、K503 隔离、75% 页 8 个补充推荐位均通过。黑色 KJ1 和小鸭键盘仍待品牌核实，B08CFPXPB7 与 B0B3RJML38 保持隔离。未核实 Amazon 实时变体。

### R2-C4-D 独立预览（2026-12-17）

分支 codex/product-trust-r2-c4-d，基于正式版 aff3da2 和验收记录 72e2157。合并两组 Keychron 重复。排除 19 个键鼠套装和 17 个非机械或仅标明机械手感的商品，另隔离 B08CFPXPB7、B0B3RJML38 两处型号冲突。目录 434 条展示及 4 个导购型号，431 个购买 ASIN 无重复，Keychron 81、Other 54、Compare 453、搜索 247。黑色 KJ1 和小鸭键盘待核实。保留原始记录，未核实 Amazon 实时变体。待预览验收及单独上线授权。

### R2-C4-C 正式上线（2026-12-17）

正式提交 aff3da22eba962c9af7a72097b50970da5f35705，Vercel dpl_3g7hd2esE2EfHLvueRayRJmzydBC READY。正式域名 20 个文件与预览一致，14 个变更品牌商品页的 397 个联盟入口通过核查。Other 69 条、Keychron 82 条、目录 470 条及 4 个导购型号，Compare 489 条、搜索 266 条。X82 搜索、三款比较及移除、四页手机和平板宽度通过。后续建议核查 Keychron 两组既有重复、7 款待定品牌、薄膜与套装分类和搜索标题。未核实 Amazon 实时变体。

### R2-C4-C Other 归类和去重（2026-12-17）

独立分支 codex/product-trust-r2-c4-c，保留 B 的上线记录。Other 156→69，80 张移入已有品牌，4 张完全重复，2 张单手键盘退出整机展示，FC980M 仅修正动态归属。目录 470 条展示及 4 个导购型号，Compare 489，搜索 266。待独立 Preview 验收和上线授权。未核实 Amazon 实时变体。后续核查未定品牌、薄膜键盘与套装、Keychron 页已有重复、搜索标题截断。

### R2-C4-B 正式上线（2026-12-17）

正式提交 2effd7a686812827bacc1a132ea6098ef6e516b2，Vercel dpl_9pRGXrT9KAYjSEhkXXxDMoU5YJ5j READY。22 个文件与预览核对通过，线上搜索 H61、K100 及三款对比与移除通过。后续建议 R2-C4-C 先核对 Other 重复与品牌归属，暂未实施。

### R2-C4-B Cherry 品牌归属（2026-12-17）

开发分支 codex/product-trust-r2-c4-b，基于正式版 8249c34 及其验收记录。Cherry 56→12，35 张移至相应品牌或 Other，8 张 FC 卡撤出 Cherry，仅在动态展示纠正 Leopold 归属，五键宏键盘停止参与整机展示。目录 477 条及四个导购型号。已通过 Preview 验收并获授权独立上线。未核实 Amazon 实时变体，未修改原始证据。Other 其余重复、搜索标题截断留待后续。

### R2-C4-A 独立发布（2026-12-17）

正式提交 8249c3448a9308a20bc8683e8af75c2cad8106db，Vercel dpl_CFdwxMMLmGPVck85wpJyFEWKxHVK READY。仅处理 M98、A99 Pro、R98 Pro、Flow2、F108 PRO、Air75 V3 六个指定 ASIN 的跨品牌冲突。四款移入对应品牌页，Keymatic 与 LOFREE 署名保留在 Other。合并 F108 PRO 重复展示，保留历史数据和既有链接。Amazon US 直接请求均为 503，当前变体未核实。正式站 22 个文件与预览一致，Leopold 搜索 2 条，Compare 496 条，目录 486 条商品展示。Cherry 归属、其余 Other 重复及搜索标题截断留待后续。

### R2-C3 独立发布（2026-12-17）

正式提交 6a697307c32c99b15edc0873edc52caf70717db6，Vercel dpl_7wjNYmraLznaVDCeKVweNQKmq7aU READY。搜索索引补入两款既有 MageGee，旧冲突商品继续隔离。修正 102 个品牌卡片轴体标签及对应动态字段，将 4 张 Other 卡片移到 TMKB 和 RK Royal Kludge。新增隔离 B07X4ZBM8J。正式目录 487 条商品展示及 4 个导购型号，Compare 497 条，搜索过滤后 266 条。仅做站内一致性修复，未核实实时 Amazon 变体。剩余 Other 分类、Cherry 制造商与轴体品牌混淆仍需另行核对。已通过正式站搜索、比较和品牌归类抽测。

### R1-A2 正式发布与后续计划

2026-12-17 R1-A2 已独立发布，main 和 Production 均为 b9be6c6bd87fd0e2c74859482441646198bff16b，Vercel dpl_54eN7cSsYg31znyN1kDq9d8MfNBK READY。五项修订已上线。Amazon 直接请求均返回 503，当前变体与在售情况未确认。Cherry 翻新品暂停购买，其余四款保留链接。

2026-12-17 R1-A3 已独立发布，main 和 Production 均为 6dd785c15a339396e091d2223213c504713b12c0，Vercel dpl_2o4ZZY3FLR6Drd7F8AYchEi5bTDa READY。整机列表排除 12 个已识别的配件 ASIN，保留原数据，另撤下四个品牌页的对应卡片。正式站首页 30 张推荐卡，Compare 516 个可选项，保护壳搜索未命中。品牌目录历史总数及重复分组另行审计，Switches 既有错误留给 R1-A4。

2026-12-17 R1-A4 已独立上线，main 与 Production 为 22c8b45734602df64777ad6d5a6e52a817de7c4f，Vercel dpl_B5Hor8npycY7HfThKfGoWMwYYaUT READY。已移除 Switches 失效回调，三种视口与三个直达链接均复测通过。商品记录及分类规则未修改，516 条中有 279 条未匹配三个轴体筛选，后续另查。

2026-12-17 R1-B 价格、评分与联盟链接治理已独立上线，main 和 Production 均为 52cb489ae4bda35b849df8f55fac62af8963abe1，Vercel dpl_HR38FeR8uSfkY6AJ2vk4vcsnZNYv READY。原始数据保留，移除购买区旧星级、商品价格、评论数及自动档位。首页按固定 ASIN 清单展示 30 个选项，展示顺序不依据价格或评分。保留编辑选购建议与独立指南中的通用预算说明。购买链接前增加佣金说明，购买按钮旁标注 Paid link。39 个 HTML 文件及根路径已与 Preview 核对。正式站抽查首页、搜索、比较、轴体、布局、品牌与专题入口通过。

R2 品牌目录与 SEO 只读初审已完成。R2-A 已独立上线，增加 7 条配件排除（含 1 条仅在主数据出现的收纳包），另隔离 B0DGPJQV3Z 的整机与保护膜身份冲突。移除 5 个品牌页的 7 张静态卡片，同步目录分项。未核实 Amazon 实时商品，不得据此恢复冲突商品。2026-12-17 正式版本 528fb142c7fd1cab1139744b8a96de99d78736a6，Vercel dpl_HG1JSyToRcpYvNaoByfJk86ysnUZ READY。23 个正式请求和浏览器抽查通过。

2026-12-17 R2-B 目录修正已独立上线，正式版本 fdcd320908bea16c95998199b4a7d342dd7d2aee，Vercel dpl_GLxYA8rpGnZRsf7Eprr7bvjnuYpx READY。正式站 25 个请求、三个视口的入口跳转及布局抽测通过。目录 22 个具名页面和 1 个综合页，共 498 条商品展示，另计 Leopold 4 个型号。商品展示按各页实际卡片数求和，可重复。去掉重复的 MageGee 入口，恢复 Filco 和 MageGee 名称。保留全部商品卡与历史数据。

2026-12-17 R2-C1 已独立上线，正式版本 0fe8dde2ac4e14bc28c1b040b08b4ea281c7b6fd，Vercel dpl_CoQ5CUPvSf6GqHRHxPCTsKFupFvK READY。首页与搜索的五组型号冲突已按 ASIN 隔离，Amazon US 详情请求均返回 503，未确认实时变体。首页保留 25 款，品牌目录 493 条商品展示和 4 个导购型号。原始快照保留。恢复须核实目标变体并同步所有入口，另行审批。移动和平板固定视口预览测试及正式站复核完成。另行处理首页、Search 和 Compare 既有菜单 aria-expanded 状态不同步问题。

R2-C2 已独立上线（2026-12-17），正式提交 f3e2163f984332037beb2a680aed4c27a57e613f，Vercel dpl_6JW5AUy1MRKFaZ15vT9HqNhUoUWm READY。Compare 已修复重复内部 ID 导致的选错商品问题，498 个按钮均有唯一标识。站内搜索 MageGee 仍为 0 条，待单独补齐索引。新增 6 条身份冲突隔离，修正 6 条展示归属与型号，MageGee 两款，品牌目录 488 条商品展示及 4 个导购型号。Amazon US 返回 503，实际变体待复核。后续另行清理轴体冲突和 Other 分类。

后续建议分开处理目录重复名称和总数、品牌误归类、目录路由与 sitemap、SEO 文案及生成器保护。

后续另查旧生成脚本、Compare 和 Best Value 元数据中对价格或评分的描述、未识别的配件与未归类轴体。未来若恢复数值，须有逐字段来源和可核查时效，不从存量快照直接恢复。

1. **R1-A2 五个错配 ASIN**。2026-12-14 C1 基于历史抓取，以下为历史身份依据。B09LJWWX4Y 对应 Logitech MX Mechanical 全尺寸 Clicky，B07YMHGP86 对应 HyperX Alloy Origins Core TKL Red，B0D1DN9GR2 对应 Logitech G515 LIGHTSPEED TKL 白色段落轴，B0D82LCXWP 对应 Cherry KC 200 MX Brown 翻新品，B09YZ4L8SJ 对应 Glorious GMMK 2 65% 白色线性轴。不要与 65% 页黑色推荐 B09YZ48RQH 混用。
2. 复核时列出每个入口的可见标题、链接、图片、规格及购买页实际选中 ASIN。记录证据、日期、版本和新旧状况。保留已正确的 Gaming 推荐。无法核实时建议暂停错误入口，不猜测替换，不沿用冲突商品的价格或评分。按入口验收搜索、比较、分类、品牌和静态推荐，检查联盟 tag、手机和平板交互。
3. 清理整机推荐中的键帽、独立轴体和配件，先检查首页保护壳 B09Z2SJJQ8。单独修复 switches.html 的 renderProducts 未定义错误。核查购买区披露、sponsored、评分来源、未知价格与排序资格。
4. 跟进首页 H1、品牌目录与 Sitemap，复核 Leopold V2 候选。按 28 天窗口对比 GSC 查询、落地页、设备和地区，结合联盟点击与订单决定后续内容优先级。Compare 扩展与 TKL 升级继续暂缓。

后续计划不授权其他页面改动或发布。每次实际修复按开发分支、Preview 验收、审核、用户明确授权、Git 发布、正式站复核的流程执行。

## Site Identity

MechKeysHub is a mechanical keyboard information site focused on structured, trustworthy comparison and guide content. The project emphasizes stable technical SEO foundations, clean canonical signals, and a preview-first publishing workflow.

## Strategic Direction

The technical SEO stabilization baseline is complete. The near-term strategy is to preserve that baseline while prioritizing product data trust audits and separately authorized remediation.

Roadmap retained: Compare Expansion and TKL content upgrades are deferred during the current phase. Resume only after a separately confirmed scope.

## Current Phase

Product Data Trust Audit & Remediation

This phase prioritizes a site-wide read-only product data trust audit, brand directory and Sitemap SEO audits, and Leopold V2 restoration of verified affiliate products. Audit findings and pending work do not authorize implementation; remediation requires a separately confirmed scope. Page content, SEO metadata, URLs, and production publishing remain protected unless explicitly approved.

## Milestone Log

- Previous phase: Compare Expansion Readiness (established 2026-06-04); superseded by Product Data Trust Audit & Remediation on 2026-12-09. Historical work remains recorded in CHANGELOG_AI.md.

- Domain unification completed. Status: Done.
- Canonical cleanup completed. Status: Done.
- Sitemap cleanup completed. Status: Done.
- Robots cleanup completed. Status: Done.
- Metadata P0/P1 cleanup completed. Status: Done.
- AGENTS.md established. Status: Done.
- PROJECT_CONTEXT.md established. Status: Done.
- CHANGELOG_AI.md established. Status: Done.
- Preview-first workflow established. Status: Done.
- GitHub + Vercel workflow established. Status: Done.
- Local repository cleanup completed for unused `ozon*` files and future `extract*` residues. Status: Done.

## Current Priorities

| Priority | Owner | Status |
| --- | --- | --- |
| Preserve the completed technical SEO baseline during product data trust audits and authorized remediation. | Codex | Active |
| A、B1–B3 审计及 C1 核验，保留未完成项。 | ChatGPT / Codex | In progress |
| R1-A1.2 隔离与故障处理。 | ChatGPT / Codex | Released |
| R1-A2 复核五个商品身份错配。 | ChatGPT / Codex | Production released |
| 品牌目录及 Sitemap SEO 审计。 | Codex | Pending |
| Leopold V2 真实联盟商品恢复（验证后、另行确认实施范围）。 | Codex | Pending |
| Keep all future changes preview-first before any production release. | Codex | Active |
| Keep `CHANGELOG_AI.md` updated after important project work. | Claude / ChatGPT / Codex | Active |
| Compare Expansion and TKL content upgrades: retained roadmap, deferred during this phase. | Claude / ChatGPT / Codex | Deferred |
| Domain unification, canonical cleanup, sitemap cleanup, robots cleanup, metadata P0/P1 cleanup, governance setup, and local repository cleanup. | Claude / ChatGPT / Codex | Done |

## Do Not Do List

- Do not modify page content during Product Data Trust Audit & Remediation unless explicitly requested.
- Do not modify SEO content, metadata, canonical rules, or sitemap behavior unless explicitly requested.
- Do not modify AGENTS.md unless explicitly requested.
- Do not publish to Production without explicit approval.
- Do not create extra project files outside the requested scope.

## AI Collaboration Model

### Claude 职责

- Own high-level structure, strategic framing, and phase definition.
- Define and confirm project context models before implementation work begins.

### ChatGPT 职责

- Support reasoning, review, content planning, and cross-checking of project direction.
- Help maintain clarity between current stabilization work and future expansion work.

### Codex 职责

- Implement confirmed file-level changes in the repository.
- Respect AGENTS.md and the preview-first workflow.
- Commit, push, and create Vercel Preview deployments when requested.
- Avoid Production deployment unless explicitly approved.

### File Authority

- AGENTS.md is the operational authority for repository workflow and agent behavior.
- PROJECT_CONTEXT.md is the project context authority for current phase, priorities, milestones, and collaboration model.
- Page files, product data, and SEO files require an explicitly confirmed implementation scope before modification.


## Leopold Brand Trust V1 — Historical Release and Follow-up (2026-12-08)

- 根据用户提供的发布及最终审核结果：Production 已上线，Commit `46b3c4bad4105c180170c0a03a3c42bf81d99756`。
- ChatGPT 最终审核：**PASS WITH FOLLOW-UP**；核心验收通过，浏览器错误 0。保留当前 Production，无需回滚。
- `/brand/` 缺失于 sitemap 为历史遗留问题；官方参考链接 Production HTTP 未复测，不能记为已通过。
- 网络故障及实际浏览器验收操作规范见 `PROJECT_RULES.md` 第十一、十二节。

### 后续待办（待处理）

- [ ] 补完分阶段审计中尚未核实的商品来源、分类和跨页面差异。
- [ ] `/brand/` 与 `/brands.html` 的 SEO 关系审计。
- [ ] Sitemap 生成机制及 URL 完整性审计。
- [ ] 品牌目录重复分类及商品数量审计。
- [ ] Leopold V2 真实联盟商品恢复（验证后再恢复）。
- [ ] 补测官方参考链接的 Production HTTP 状态。

以上待办为记录，不代表已授权修改站点或发布。
