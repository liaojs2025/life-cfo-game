# 发布与维护

## v2.2 维护更新 · 共享排行榜 · 2026-12-12

[GitHub Pages](https://liaojs2025.github.io/life-cfo-game/) 与 [Sites](https://life-cfo-investment-lab.sapphirevale1.chatgpt.site/) 共用 Sites 的 `/api/community` 和 D1。服务端按原有口径统一计算总量、近期四局与完整通关前十。游戏进度与离线补传队列按浏览器和网址隔离。旧页面要重新加载一次才能使用本次更新。

| 入口 | 默认展示 | 访问和终局写入 |
| --- | --- | --- |
| GitHub Pages、Sites | 线上总榜 | 同一个线上数据库 |
| `npm run dev` 的 127.0.0.1 或 localhost，端口 4173 | 线上总榜，可切换本地测试榜 | 仅本机 SQLite |

线上 Worker 只对上述两个开发来源增加 GET 读取权限，仍拒绝其写入及写入预检。自动刷新使用只读请求，不新增浏览。若有待补传的成绩，客户端沿用原有编号重试。没有新的数据库迁移，无需将本地历史成绩导入线上。

先部署 Sites，再更新 Pages。核对四个来源的 GET 响应中 `leaderboard` 和 `recent` 的顺序与内容，同时验证正式服务拒绝开发来源的 POST 预检。验收时使用隔离库或模拟写请求，避免把测试访问和成绩带到正式榜。

## v2.2 · 投资年鉴与署名通关 · 2026-12-12

[在线游戏](https://liaojs2025.github.io/life-cfo-game/) · [v2.2 发行页](https://github.com/liaojs2025/life-cfo-game/releases/tag/v2.2) · [图文手册](GUIDE.md)

本次新增车票式选局、双栏年度报刊、现金联动配仓和署名成绩。保留原有四路线存档及收益口径。新局的昵称在客户端与服务端均校验，使用 NFC 规范化的 1–12 个文字、数字、下划线或短横线。只在终局随原配仓记录提交。昵称可重名，只是本局署名。历史匿名记录仍显示「匿名玩家」。

新版服务依赖 `drizzle/0002_finish_analytics.sql`。部署时先备份并应用迁移，核对旧行和计数，再更新 Worker，确认 `/api/community` 暴露 `X-Community-Version: 2` 后更新前端。预览服务在首次打开本地 SQLite 时自动应用迁移。旧版匿名补传保持摘要，署名终局单独排队，遇到旧服务时等待升级再重试。总分、昵称与通关明细同一条 SQL 插入，重传不覆盖同一局原值。

公开区只在原榜单字段上增加昵称。服务端按种子与每年七项整数权重重演署名通关，保存 `finishes.analytics_json`。破产不保存逐年明细。种子、访问编号、模型文字和密钥不写入通关明细。数据库明细与导出的文件仅供本地分析，不放入站点目录。

用 Node.js 22.13+ 从本地预览库只读导出通关记录，每行一局。导出其他副本时替换命令中的输入路径。

```sh
node scripts/export-finishes.mjs output/community-preview.sqlite > output/finishes.jsonl
```

旧记录的 `nickname`、`analytics` 可为空。明细版本 1 记录币种、规则版本、起始年龄、总净流入、总费用、投资损益和含截至期的 `maxDrawdownThroughAsOf`。终局风险表沿用完整年度口径。`years` 数组逐年列出期末日、当期占全年比例、年龄、七类配仓、期初末净值、投资本金与损益、回报和收益指数、费用拆分、模拟家庭收入、支出、意外收入、净流入、已发生事件及金额。配仓为整数百分比，回报和回撤用小数，货币字段沿用本局 USD 或 JPY。

**v2.1 · 投资的购买力 · 2026-11-25**

[在线游戏](https://liaojs2025.github.io/life-cfo-game/) · [v2.1 发行页](https://github.com/liaojs2025/life-cfo-game/releases/tag/v2.1) · [图文手册](GUIDE.md)

终局投资轨迹增加本国 CPI 和实际回报视图。简要版以 2016 年 12 月为起点，完整版以 1986 年 12 月为起点；2026 年结算到 9 月。提前破产的旅程只展示走过的区间。左上角可回到选局首页，四份存档分别保留。该版本可直接读取 v2.0 进度。历史物价序列与复核方法见[通胀资料](ATLAS-CPI.md)和[独立审计](V2.1-AUDIT.md)。

v2.1 通过独立 PR 构建、合并后部署 Pages，正式标签指向主分支合并提交。

**v2.0 · 投资年代记 · 2026-11-25**

[在线游戏](https://liaojs2025.github.io/life-cfo-game/) · [v2.0 正式发行](https://github.com/liaojs2025/life-cfo-game/releases/tag/v2.0) · [图文手册](GUIDE.md)

美日两条历史线共有 80 张独立照片、80 篇开年产业侧记和 80 句收盘锐评。简版和完整版重叠年份共用同一档案。每期开局可读三项历史宏观数据，日本早期缺少同期失业率版本的年份显示美元兑日元。已结算的 v1 账本和封存决定按其签发时的信息重放。

### v2.0 共享统计（历史记录）

Pages 从固定 Sites Worker 的 `/api/community` 读写统计；D1 绑定名为 `DB`。每次页面加载提交一个随机访问编号，同一请求重试按一次计。匿名终局以国家、路线和一局的随机种子判重。服务端复用游戏的七资产、家计、换仓和费用规则复核年度配仓，再保存总结。破产单独记录。

公开接口返回访问总量、通关总数、最近登记的四份匿名成绩和全库完整通关的前十名。排名按原始扣费前组合累计回报降序，同回报按服务器登记时间升序，再按局摘要稳定排序。`0001_finish_leaderboard.sql` 增加排名索引和可空的设备结束时刻；旧行可直接按原始回报入榜，显示登记时间。浏览器提交的种子、年度权重不存入结果表；公开列表不返回访问编号、种子、模型分析或密钥。浏览量反映页面打开和刷新，不能换算为独立人数。数据库 SQL 与迁移元数据在 `drizzle/`，本地预览使用独立 SQLite 数据库。

### 验收范围

从游戏主页实际游玩四条路线共 100 次结算，逐期核对宏观读数、配图和收盘点评。浏览器验证了两个独立访问者看到同一统计、网络中断后补传一次、v1 模型封存决定继续结算和手机布局。财务回放测试核对各路线净资产、费用与组合回报，并校验提前破产的通关计数。

252 项自动测试通过。各开局指标的来源、发布时间和历史修订处理可按年份复核。

[新闻档案](ATLAS-PRESS.md) · [开年数据口径](OPENING-DATA.md) · [产业侧记来源](ERA-NOTES.md) · [v2.0 独立审计](V2-AUDIT.md)

## 历史发布

**v1.0 正式版 · 投资年代记 · 2026-11-25**

[在线游戏](https://liaojs2025.github.io/life-cfo-game/) · [Pages 发布工作流](https://github.com/liaojs2025/life-cfo-game/actions/workflows/pages.yml) · [游戏手册](GUIDE.md)

美国和日本各有 10 年与 40 年路线。四份存档分别保留。2026 使用到 9 月 30 日的实际观察。新闻 80 篇、实际使用历史照片 51 张。原三十年及港湾城均保留历史入口。

### v1.0 验收

全套 238 项自动化测试通过，两个发布构建及语法检查通过。

- 账本测试涵盖七类真实资产、两位对手独立的年度决定、三方费用归因、日元折算、2009 年日本本土行业切换、年内收支以及破产与重放。
- Chrome 从正常入口通过美国／日本各两条完整路线，共 100 次实际结算。逐期检查上一年照片解码、新闻日期、7 个配仓控件、结算、刷新与终局。简版和完整版终局的年频样本分别为 9 年和 39 年，另保留 2026 年内曲线。
- 本轮模型验收使用模拟响应验证请求与封存协议；未消耗用户的付费模型额度。
- 逐年行情与代理见 [数据记录](ATLAS-DATA.md)。历史事实、日期与图片许可见 [新闻档案](ATLAS-PRESS.md)。独立验收见 [审计记录](ATLAS-AUDIT.md)。

## 运行与构建

| 部分 | 地址或命令 |
| --- | --- |
| 源码 | [liaojs2025/life-cfo-game](https://github.com/liaojs2025/life-cfo-game) |
| 公共前端 | [GitHub Pages](https://liaojs2025.github.io/life-cfo-game/) |
| 主／旧入口 | `/index.html`（四路线）／`/atlas30.html`（三十年）／`/legacy.html`（港湾城） |
| 固定中继 | [Sites](https://life-cfo-investment-lab.sapphirevale1.chatgpt.site) 的 `/api/ai` |
| 本地预览 | Node.js 22.13+，`npm run dev`，`http://127.0.0.1:4173` |
| 静态构建 | `npm run build:pages` → `output/pages` |
| Worker 构建 | 安装构建依赖 `npm ci` 后执行 `npm run build` → `dist/server/index.js` |

`build:pages` 复制公共资源并排除 `server` 和隐藏目录。Pages 工作流在 `main` 推送后先运行测试、语法检查与构建，再上传静态产物。Sites Worker 负责固定服务商中继，并提供同版前端。镜像中的历史图片由路径白名单指向 GitHub Pages 的同版公开照片。

### 维护步骤

1. 更新代码和对应规划、数据、审计、素材文档，运行 `npm test`、`npm run check`；检查差异与公开产物不含凭证。
2. 浏览器核验主入口与旧入口，尤其国家进度、封存刷新、提前出局、模型失败、迟到响应和小屏布局；记录测试使用规则、模拟响应还是真实模型。
3. 构建 Pages 与 Worker。若修改 `PUBLIC_RELAY_ORIGIN` 或允许来源，同步固定中继配置，不开放任意 URL 转发。
4. 使用现有授权的 GitHub／Sites 发布流程。部署后核对公开资源与本地版本、两个入口及 `/api/ai` 的协议，再记录提交、部署版本与可验证链接。
5. 只有明确授权且设定调用预算时才做真实付费验证；保留失败次数，不把 HTTP 200 直接算作有效模型决定。

## 服务商与额度

| 服务 | 固定 HTTPS 上游 | 默认模型与参数 |
| --- | --- | --- |
| DeepSeek | `https://api.deepseek.com/chat/completions` | `deepseek-flash`；关闭 thinking。 |
| EFUND | `https://aigc.efunds.com.cn/v1/chat/completions` | `deepseek-v4-flash`；同网关可自选 `glm-5.3-flash`，这两个预设关闭 thinking。 |
| OpenAI | `https://api.openai.com/v1/chat/completions` | `gpt-4.1-mini`。 |
| 智谱 GLM | `https://open.bigmodel.cn/api/paas/v4/chat/completions` | `glm-4.7-flash`；thinking disabled、temperature 1。 |
| Kimi | `https://api.moonshot.cn/v1/chat/completions` | `kimi-k3.1-pro`；reasoning_effort low，不传 temperature 或 thinking。 |

EFUND 单次年度／复盘上限 **4,000／6,000 token**，其他服务 **2,500／3,500 token**。Kimi 推理与回答共用输出预算。OpenAI 和 EFUND GPT/o 模型使用 `max_completion_tokens`，其他使用 `max_tokens`；参数兼容不能移除额度或提高推理预算。

客户端单次操作最多三次请求，共用六十秒总时限；Worker 每次仅调用上游一次，五十五秒时限。EFUND 精确识别的非 JSON 520、响应头前重置和流读取中断可在同一预算内按 4／8 秒等待恢复；其他服务不照搬这类恢复。明确不支持 `response_format`／`temperature` 的 400 可进行一次参数兼容，同样计入三次总数。真实内容、配置、工具调用、截断或密钥回显错误不会自动改写为成功。

请求上限 160,000 bytes；普通／聚合 JSON 响应上限 200,000 bytes；EFUND SSE 传输上限 2,000,000 bytes。密钥仅在浏览器内存和单次固定转发期间使用，不记正文日志、不持久化。浏览器向中继的凭证放在 JSON 请求体，避免站点认证头冲突。当前允许来源为项目 Sites、`https://liaojs2025.github.io` 和两个指定本地预览地址。

重试可能重复计费，输出上限不是整次操作的累计费用上限。项目没有共用密钥，也不在失败时自动换服务商。

## 存档与兼容

当前四路线按国家与版本使用 `life-cfo-editions-1-` 存档，昵称随本局保存。三十年归档入口按国家使用 `life-cfo-atlas-1-` 存档，新账本 `version: 4`。恢复时从种子与封存配置重放，并核对历史和终态；密钥不进入存档或连接偏好。新主玩法暂不提供文件导入、导出或跨设备同步。

旧入口保留原 `life-cfo-save-v3` 家庭双账本、财务规则和画像。不要因为主入口升级覆盖旧档，也不要把旧版费用、房车、生活值或 2026 模拟收益套用到三十年账本。共用传输导出修改必须回归两个入口。

## 历史发布索引

- [v1.0.0 正式 Release](https://github.com/liaojs2025/life-cfo-game/releases/tag/v1.0.0)：旧版港湾城二十年。
- [2026-11-18 EFUND 参数实现](https://github.com/liaojs2025/life-cfo-game/commit/ba0d25180424afccaeb2451bf0814fa0512b5881) 与 [对应 Pages 工作流](https://github.com/liaojs2025/life-cfo-game/actions/runs/44223390230)：属于旧版已发布记录。
- 更早的接口试验、恢复结果、真实调用范围与失败证据见 [AUDIT](AUDIT.md) 和 Git 历史。新财务及浏览器证据见 [AUDIT30](AUDIT30.md)。

接口依据保留于 [DeepSeek 文档](https://api-docs.deepseek.com/api/create-chat-completion/)、[OpenAI 模型文档](https://developers.openai.com/api/docs/models/gpt-4.1-mini)、[智谱文档](https://docs.bigmodel.cn/)、[Kimi 模型列表](https://platform.kimi.com/docs/models.md) 与 [推理参数](https://platform.kimi.com/docs/guide/use-thinking-models.md)。

作者：[liaojs2025](https://github.com/liaojs2025)

## 三十年旧版验收记录

| 项目 | 记录范围 |
| --- | --- |
| 新财务与 AI 核心 | 已完成定向测试：两国三十年、共同现金流、费用与归因、破产、存档重放、模型引用及早退复盘。独立结果以 [AUDIT30](AUDIT30.md) 为准。 |
| 浏览器与截图 | 两国各 30 轮、全部 24 张事件卡、提前破产、存档恢复、模型失败重试与 390px 布局均已通过浏览器验收。风险表五行、三种参考和峰谷跳转已验证；全套 215 项测试通过。截图见 [游戏手册](GUIDE.md)。 |
| 三十年版真实模型 | DeepSeek Flash 经游戏本机中继实测两次。年度分析成功生成三份配置，进取与稳健对手股票仓位分别为 80% 和 35%。三十年画像的首个回答有一条数值评论未通过原校验。修正后已用离线响应验证历史数字绑定、单条点评来源标记及重放，未追加付费调用。 |
| 三十年版上线 | 主分支通过审计后由 [Pages 工作流](https://github.com/liaojs2025/life-cfo-game/actions/workflows/pages.yml) 发布静态游戏；公共模型中继使用同项目的 Sites Worker。 |

旧版服务曾出现 EFUND 中断和 520，上述问题没有因更换游戏入口而被证明消失。历史实测与诊断保留在 [AUDIT](AUDIT.md)，不把旧版短期成功样本推广为长期稳定性保证。
