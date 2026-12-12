# 素材与界面截图

## 2026-12-12 · v2.2 文档截图

README 和手册中的 `docs/images/v22-home.png` 与 `docs/images/v22-board.png` 来自 Chrome 桌面版实机截图。首页展示选局和 AI 对手席，投资台展示日本完整版 1987 年开局。截图使用独立测试会话和演示昵称，没有使用玩家存档或真实榜单。

## 2026-12-12 · 报刊边栏

股民茶座的看报牛、熊和取名骰子为内联 SVG，分别在 `dist/yearbook.js` 与 `dist/journal-art.js` 中绘制。报刊标题只链接外部资料，不复制原图。桌面、窄屏和对话框验收图位于本地忽略目录 `output/playwright/december/`，不随站点打包。该目录的 `review.html` 为预览画册，`analytics.html` 为四局独立测试数据的导出样例，`sample-ranking.png` 展示同一批演示局的榜单。

## 2026-12-12 · v2.2 界面素材与验收

- `dist/assets/harbor.jpg` 与 `dist/assets/tokyo.jpg` 为内置 ImageGen 生成的纽约港、东京旅行版画，分别使用青绿与朱红主色，输出为 1350 × 643 的 JPEG。仅用于选局车票、开年邮票和终局纪念图。80 张历史新闻照片及其署名、许可、来源均保持不变。
- `dist/assets/atlas-mark.svg` 与 `dist/journal-art.js` 中的书册与地球标记、棋子、印章、装饰线和控件图标由项目绘制。浏览器将城市版画与当前存档的终局数字排成 1080 × 1350 的 PNG，无需上传存档、密钥或对手分析。
- 本轮本机 Chrome 验收图保存在忽略目录 `output/playwright/december/`。其中 `cover.png` 和 `phone.png` 展示选局，`jp-full.png`、`receipt.png`、`final.png` 分别展示投资台、账单与复盘，`allocated-print.png` 为旧版演示局导出的纪念票。预览截图中的玩家足迹来自独立的本地数据。

## v2.0

新增的 29 张授权照片使 80 篇不同新闻各有一张独立图片。完整图注和许可见 [新闻档案](ATLAS-PRESS.md)。年度页取消重复的城市照片横幅，竖幅档案使用完整构图。手册的 v2-settlement 为美国 2023 年结算页实机截图。

## 投资年代记

`docs/images/v21-real-chart.png` 是 v2.1 在 Chrome 中读取旧版演示存档后截取的美国简要版实际回报图，展示 2016 年 12 月至 2026 年 9 月的购买力比较。

80 张年度新闻卡的照片署名、拍摄日期、许可与原件集中在 [新闻档案](ATLAS-PRESS.md)。游戏内图片存于本地；每张卡区分事件相关实拍和背景资料照。手册中的 editions-board、editions-risk、editions-archive 均来自新版游戏的实际浏览器界面。

## 2026-11-25 · 三十年投资手记

| 资源 | 用途、来源与边界 |
| --- | --- |
| `dist/assets/city-atlas.jpg` | 本轮使用 ImageGen 生成的纽约／东京电影感城市合成意象图，供国家选择与年度横幅使用。它不是特定历史事件的现场照片，也不是地图或金融数据证据。 |
| `dist/atlas-charts.js` | 项目编写的 SVG 折线、年度读数、现金流变动条和事件关系图。数值来自引擎或已注明来源的历史数据；装饰不影响结算。 |
| `docs/images/atlas-board.png` | 新玩法年初主界面实机截图，展示预算、四资产配置与两位对手。 |
| `docs/images/atlas-end.png` | 新玩法终局和画像实机截图；规则演示不冒充真实模型结果。 |
| `docs/images/atlas-graph.png` | 已解锁历史事件图谱的实机截图，包含主题、传导关系与来源入口。 |

三张新截图由本轮浏览器验收生成，用于 [GUIDE](GUIDE.md)，不包含密钥或真实个人账户资料。其路径是文档引用约定，具体生成和检查结果见 [AUDIT30](AUDIT30.md)。

新历史图谱的事件事实和原始来源记录在 `history30-events.js` 与 [DATA30](DATA30.md)。关系线是项目整理的教育性联系，不表示经过计量识别的单一因果效应。主玩法不将旧版纪实照片重新标注为 1995–2024 的其他事件。

## 旧版素材范围

下方保留港湾城 `legacy.html` 使用的照片、图解和既有手册截图清单。原作者、许可及出处继续有效；其中“二十年”“当前清单”均指旧版媒体模块，不代表新主玩法。

## 旧版港湾城 · 代码原生视觉

图标与角色头像使用内联 SVG；组合分布为 CSS 环形图；财富曲线为 SVG，悬浮年末节点可查看金额。配置滑杆实时更新实际执行比例与预算，年度结算金额使用 requestAnimationFrame 插值。装饰动效不影响游戏结算。

## 2026-11-16 · v0.9 时代切片主题重编

当前清单覆盖 2006–2026，仍为 21 项：**17 张真实历史照片、3 幅历史主题原创图解、1 幅架空终章插画**。开局显示 2006 背景，完成 20 回合后的相册含 2007–2026 的 20 项。年初只展示上一年主题，当年素材结算后解锁。只调整媒体，不改变年度资产收益、家庭剧情或结算规则。

航天主题仅保留 2006 新视野号和 2012 好奇号两项；2017 为自然天文现象，即使将其合并计算，也只有三项。2018 以后改为体育、社会行动、城市生活、公共健康、物价、AI、内存产业、电动出行，不再连续使用太空任务。标题与旁白是项目原创，不是历史人物引语。

### 当前主题矩阵、署名与许可

| 年份 | 主题 / 媒体 | 日期 | 作者 | 许可 / 来源 |
| --- | --- | --- | --- | --- |
| 2006 | 航天 · 探索 · 真实照片 | 2006-01-16 | NASA | [Public domain](https://commons.wikimedia.org/wiki/File:KSC-06pd0070_-_New_Horizons_launch_vehicle_at_SLC41.jpg#Licensing) · [来源](https://commons.wikimedia.org/wiki/File:KSC-06pd0070_-_New_Horizons_launch_vehicle_at_SLC41.jpg) |
| 2007 | 科技 · 移动设备 · 真实照片 | 2007-01-09 | Blake Patterson | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [来源](https://commons.wikimedia.org/wiki/File:Steve_Jobs_presents_iPhone_(cropped_3-2).jpg) |
| 2008 | 金融 · 信用危机 · 真实照片 | 2008-09-15 | Robert Scoble | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [来源](https://commons.wikimedia.org/wiki/File:Lehman_Brothers-20080915.jpg) |
| 2009 | 社会 · 公共治理 · 真实照片 | 2009-01-20 | Senior Master Sgt. Thomas Meneguin, USAF | [Public domain](https://commons.wikimedia.org/wiki/File:Barack_Obama_delivers_inaugural_address_090120-F-6184M-333.JPG#Licensing) · [来源](https://commons.wikimedia.org/wiki/File:Barack_Obama_delivers_inaugural_address_090120-F-6184M-333.JPG) |
| 2010 | 城市 · 国际交流 · 真实照片 | 2010-09-17 | Gary Lee Todd, Ph.D. | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) · [来源](https://commons.wikimedia.org/wiki/File:2010_Shanghai_Expo_World%27s_Fair_-_China_Pavilion_01.jpg) |
| 2011 | 社会 · 公共讨论 · 真实照片 | 2011-09-18 | David Shankbone | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) · [来源](https://commons.wikimedia.org/wiki/File:Day_2_Occupy_Wall_Street_2011_Shankbone.JPG) |
| 2012 | 航天 · 探索 · 真实照片 | 2012-10-31 | NASA/JPL-Caltech/Malin Space Science Systems；Derivative work including grading, distortion correction, minor local adjustments and rendering from tiff-file: Julian Herzog | [Public domain](https://commons.wikimedia.org/wiki/File:PIA16239_High-Resolution_Self-Portrait_by_Curiosity_Rover_Arm_Camera.jpg#Licensing) · [来源](https://commons.wikimedia.org/wiki/File:PIA16239_High-Resolution_Self-Portrait_by_Curiosity_Rover_Arm_Camera.jpg) |
| 2013 | 社会 · 公共服务 · 真实照片 | 2013-10-06 | Flickr user reivax | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) · [来源](https://commons.wikimedia.org/wiki/File:National_Mall_During_Government_Shutdown_2013.jpg) |
| 2014 | 公益 · 社交文化 · 真实照片 | 2014-08-17 | slgckgc | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [来源](https://commons.wikimedia.org/wiki/File:Doing_the_ALS_Ice_Bucket_Challenge_(14927191426).jpg) |
| 2015 | 环境 · 国际协作 · 真实照片 | 2015-11-30 | UNclimatechange | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [来源](https://commons.wikimedia.org/wiki/File:Family_photo_during_the_Leader_Event_of_COP21_CMP_11_-_Paris_Climate_Change_Conference_(23360960261).jpg) |
| 2016 | 社会 · 公共选择 · 真实照片 | 2016-06-21 | Philip Stevens | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · [来源](https://commons.wikimedia.org/wiki/File:Vote_Leave_and_Vote_Remain_posters_in_Pimlico,_June_2016.jpg) |
| 2017 | 自然 · 天文现象 · 真实照片 | 2017-08-21 | Aubrey Gemignani | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [来源](https://commons.wikimedia.org/wiki/File:2017_Total_Solar_Eclipse_(35909952653).jpg) |
| 2018 | 体育 · 公共生活 · 真实照片 | 2018-07-15 | Frédérik Vuille | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · [来源](https://commons.wikimedia.org/wiki/File:Finale_2018_Arc_de_Triomphe_(41847429230).jpg) |
| 2019 | 社会 · 气候行动 · 真实照片 | 2019-09-20 | Leonhard Lenz | [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en) · [来源](https://commons.wikimedia.org/wiki/File:3rd_Global_Climate_Strike_Berlin_FridaysForFuture_demonstration_view_from_stage_50.jpg) |
| 2020 | 生活 · 城市暂停 · 真实照片 | 2020-03-21 | Deans Charbal | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · [来源](https://commons.wikimedia.org/wiki/File:Empty_3rd_Avenue_@_90th_Street_in_Yorkville,_Manhattan,_looking_north,_at_the_beginning_of_COVID-19_on_March_21,_2020.jpg) |
| 2021 | 健康 · 社区服务 · 真实照片 | 2021-05-19 | W.carter | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) · [来源](https://commons.wikimedia.org/wiki/File:COVID-19_vaccination_in_Dinglegymnasiet,_Dingle_1.jpg) |
| 2022 | 生活 · 物价 · 原创历史图解 | 2022-12-13 事件；2026-11-16 制作 | 人生 CFO 项目原创代码 | 项目原创；`dist/assets/history/2022.svg` |
| 2023 | 科技 · 生成式 AI · 原创历史图解 | 2023-03-14 事件；2026-11-16 制作 | 人生 CFO 项目原创代码 | 项目原创；`dist/assets/history/2023.svg` |
| 2024 | 产业 · AI 内存 · 原创历史图解 | 2024-09-26 事件；2026-11-16 制作 | 人生 CFO 项目原创代码 | 项目原创；`dist/assets/history/2024.svg` |
| 2025 | 生活 · 电动出行 · 真实照片 | 2025-07-05 | 4300streetcar | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) · [来源](https://commons.wikimedia.org/wiki/File:Nissan_Leaf_charging_Assembly_Square_July_2025.jpg) |
| 2026 | 模拟 · 人生终章 · 模拟插画 | 2026-11-16 制作 | 人生 CFO 项目原创代码 | 项目原创；`dist/assets/history/2026.svg` |

### 新替换照片的核验

- 2018：法国世界杯夺冠后的巴黎街头庆祝，2018-07-15，Frédérik Vuille，CC BY 2.0。保留原图署名水印；不是比赛场内照片。足球事实与 [FIFA 当日报告](https://inside.fifa.com/tournaments/mens/worldcup/2018russia/news/formidable-france-secure-second-title) 对照。
- 2019：柏林气候行动集会，2019-09-20，Leonhard Lenz，CC0。照片内容、地点与日期采用摄影者的 Commons 原始描述；未给未核验的参与人数、政策结果或后来事件。
- 2021：瑞典 Dingle 学校内的新冠疫苗接种点，2021-05-19，W.carter，CC BY-SA 4.0。采用原始现场照片，不把背景报道的别国接种活动写成照片所在地；[WHO 2021-04-23 欧洲疫苗部署资料](https://www.who.int/europe/news/item/23-04-2021-covax-helps-make-equitable-access-to-covid-19-vaccines-a-reality-in-the-who-european-region) 只作时代背景。
- 2025：美国马萨诸塞州 Somerville 的 Nissan Leaf 充电场景，2025-07-05，4300streetcar，CC BY 4.0。照片日期与所在地来自原作者元数据；[IEA 于 2025-05-14 发布的电动车年度报告](https://www.iea.org/reports/global-ev-outlook-2025) 用于核对出行与充电主题，不引用 2026 才公布的 2025 全年统计。

四张照片均已下载到 `dist/assets/history/{year}.jpg` 并逐张目视核对，未用生成图替代纪实内容。2020 城市照片沿用 CC BY-SA 4.0；新 2021 照片也为 CC BY-SA 4.0，二者保留相应作者和许可链接。使用 Wikimedia 提供的缩略版本，项目不重绘、不消除水印，页面仅 CSS 裁切。遵守署名/相同方式共享条件，不暗示作者或机构为游戏背书。

### 三幅原创历史主题图解

图解使用原生 SVG 几何图形与文字，非摄影、非生成式仿真图片、非真实产品截图，也不复制企业 Logo 或厂商示意图。每幅自带“原创历史主题图解 · 非照片”标识。几何结构只解释概念，不声明真实芯片比例或产品内部布局。事件日期与制作日期分别记录，2026 年制作不代表图中事实发生在 2026 年。

| 年份 / 作品 | 公开历史事实及日期 | 依据与边界 |
| --- | --- | --- |
| 2022 · 购物袋与小票 | 2022-12-13 发布的 11 月美国 CPI 同比 +7.1% | [BLS 原始报告](https://www.bls.gov/news.release/archives/cpi_12132022.htm)。图中明确这是 11 月同比，不称全年通胀；游戏固定 2% 物价假设保持不变。 |
| 2023 · AI 工作台 | 2023-03-14 发布 GPT-4 | [OpenAI 原始发布](https://openai.com/index/gpt-4-research/)。图示文字、代码与人工核对，保留模型会犯事实/推理错误的边界，不复刻 ChatGPT 界面。 |
| 2024 · AI 芯片与堆叠内存 | SK 海力士于 2024-09-26 宣布量产 36GB、12 层 HBM3E | [SK 海力士原始公告](https://news.skhynix.com/en/sk-hynix-begins-volume-production-of-the-world-first-12-layer-hbm3e/)。图解有 12 层抽象堆叠。“海力士的黄金时代”仅是带问号的趣味概括，不是官方称号、业绩预测或股票回报结论。未取用公告附图。 |

这三幅原生 SVG 均由项目编写，于 2026-11-16 制作；原图文件就是可审阅源码。事实来源是独立的 `factSources` 链接，公开网页不自动意味着其照片可以再用，因此这里没有下载 BLS、OpenAI 或 SK 官方页面图片。

### 元数据与时点规则

`dist/media.js` 保持 `HISTORY_MEDIA[year]` API，增加 `theme` 及可选 `factSources: [{title,url,publishedAt}]`。所有当前资源保存本地 SHA256。

- `kind: historical`：真实照片，`capturedAt` 是拍摄日期；署名、许可、原图页面、下载 URL 保留。
- `kind: illustration`：原创历史图解，`capturedAt: null`；`eventDate` 是当年事实公开日期，`createdAt` 是真正制作日。`date` 同时显示两者，不能标为拍摄时间。
- `kind: scenario`：2026 架空终章。沿用纸页、港湾和路径的原创 SVG，并明确“模拟终章 / SIMULATION”。`createdAt` 为制作日；兼容字段 `capturedAt` 不代表真实事件摄影。没有捏造尚未结束的 2026 全年历史。

历史主题所依据的事件/官方公告和照片实际拍摄时间均不晚于对应年份年末。Commons 归档上传可能晚于拍摄（例如 2021 接种照片于 2023 年上传）；这类图片是事后归档的历史回望材料，不声称是当年已公开的新闻证据。原生图解同样属于后来制作的历史说明，只据当年事实绘制，不把后续产品、市场表现或 2026 年信息藏入图中。当年素材只在该年结算后解锁，不进入年初 AI 决策材料。

### 变更与验证记录

- v0.2：引入 2006–2018 的 13 张历史照片。
- v0.3：扩至 2006–2025 的 20 张历史照片与 2026 原创模拟封面。
- v0.9：替换 2018/2019/2021/2025 四张照片；2022/2023/2024 改为上述原生图解，移除三个不再使用的旧 JPG。当前清单以上方矩阵为准，旧版本清单可在版本历史中追溯。

数据 agent 已目视检查四张新增照片，渲染三幅图解，并执行资源存在、JPEG 文件签名、SVG XML、哈希、21 项连续年份、主题计数和时点断言。随后在独立 Chrome 上下文中仅用规则陪练推进 18 回合，检查 2022/2023/2024 桌面 1440×1100 与手机 390×844 的主卡、结算 compact 卡和出处弹窗；素材正常加载，标题可读，无横向溢出和页面脚本错误，无模型调用。结算窄卡采用 cover，会裁去图解上下边缘；完整图解可在出处弹窗查看。2024 手机标题为两行，未超出卡片。截图与结构记录在 `output/playwright/v09-media-*`；此环境 DM Sans 可用，Noto Sans SC 加载未确认，中文使用可用回退字体。最终全站与发布验收仍由根 agent 和独立 audit agent 汇总。

## 游戏手册截图（2026-11-17 · v1.0）

- `docs/images/game-board.png`、`year-review.png`：本项目当前界面的实机截图，使用规则陪练演示，不包含密钥或真实个人账户信息。
- `docs/images/persona-example.png`：v1.0 正式版的 DeepSeek 画像实机截图，基于二十年规则测试旅程生成；模型输出、事实引用和存档已核验。旧版用户提供的示例保留在 Git 历史中。
- 未使用的 v0.1 港湾封面已从当前版本删除；生成记录仍可从 Git 历史查看。
