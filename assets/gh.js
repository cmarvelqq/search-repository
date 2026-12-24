/* ============================================================
 * GitHub 周榜 — 数据文件
 * ============================================================
 * 结构：window.GH_DATA = [ { 期号, 日期, 关键词, 导语, 项目数组 } ]
 *
 * 每周五早上 7 点由自动化流程追加一期。
 * 以后加一期：在数组最前面 push 一个对象即可，
 * 列表页(gh.html) 和 详情页(gh-detail.html) 会自动生成，不用改 HTML。
 *
 * 字段说明：
 *   no       : 期号，格式 "YYYY 年第 N 期"，同年内递增，跨年重置为第 1 期
 *   date     : 榜单日期 YYYY-MM-DD
 *   keywords : 本期关键词（逗号分隔）
 *   lead     : 本期导语，一段话
 *   projects : 项目数组，每项 {
 *     rank    : 排名数字
 *     repo    : owner/name
 *     lang    : 主要语言
 *     stars   : 总 Star 数
 *     week    : 本周新增 Star
 *     forks   : 总 Fork 数
 *     type    : 分类标签（AI 编程 / 实用工具 / 安全 …）
 *     brief   : 一句话亮点
 *     desc    : 仓库官方简介（英文原文）
 *     note    : 详细解读（中文）
 *     who     : 适合人群
 *     license : 许可证
 *   }
 * ============================================================ */

window.GH_DATA = [
  {
    no: "2026 年第 4 期",
    date: "2026-12-25",
    keywords: "Agent 技能生态、原生界面、可落地工具",
    lead: "本期榜单被两股力量同时推着走。一股是 Agent 往界面里钻：榜首 Argus 用 Rust 重写的 Windows 任务管理器单周吸星 11,651，响应速度甩开系统工具一个量级；Rune 造了纯 Rust 原生 UI 栈，还强调无头渲染，让 Agent 自己截图验收。另一股是 Agent 生态开始有官方背书：OpenAI 放出 Codex 插件样板，Google 补上 Gemini 技能包，Claude Code 实战手册冲到第三。同时工具开始做深不做宽：Vibe-Trading 把量化回测搬进对话，anarlog 让会议记录全程留在本机，reverse-api-engineer 一句话把网站变成 API 客户端。上期的世界情报看板与本地推理退居幕后，榜单正从炫技转向实用。",
    projects: [
      {
        rank: 1,
        repo: "Ray-lea/Argus",
        lang: "Rust",
        stars: 36073,
        week: 11651,
        forks: 1174,
        type: "实用工具",
        brief: "Rust 重写的 Windows 任务管理器，切页仅几十毫秒且能回看 30 天历史",
        desc: "现代 Windows 任务管理器 · A modern task manager for Windows, built with Rust and GPUI Kit.",
        note: "Argus 是用 Rust 直接调 Windows 原生接口写出来的任务管理器，界面基于 GPUI Kit 组件库，曲线按屏幕刷新率连续刷新而不是定时轮询。官方给的对比数据很具体：页面切换与排序 28–52 毫秒，系统任务管理器要 127–871 毫秒；冷启动 739 毫秒对 2970 毫秒，机器繁忙时差距拉到 2.5 秒对 100 毫秒以内。它真正的差异不在刷新速度，而在历史：资源占用默认保留 30 天，可以点回任意时刻看谁最忙，系统任务管理器的性能曲线只有最近 60 秒。硬件读数也往下钻了一层，CPU 温度功耗、磁盘 SMART 通过 PawnIO 签名驱动读取，还能直接看出文件被哪个进程占用、端口连着谁。痛点是排查问题时系统工具只能看当下、看不出刚才谁在作妖。本周热度来自中文作者配中文界面加一骑绝尘的响应速度，几乎成了 Windows 用户的默认期待。",
        who: "被系统任务管理器卡顿折磨的 Windows 用户，以及需要排查进程占用的开发者和运维",
        license: "AGPL-3.0"
      },
      {
        rank: 2,
        repo: "Leonxlnx/cinetic",
        lang: "TypeScript",
        stars: 12294,
        week: 9219,
        forks: 765,
        type: "效率工具",
        brief: "让编码 Agent 指挥剪辑与动效，交付成片也交付可改的源码",
        desc: "Cinematic launch films and motion design from code, directed by your coding agent.",
        note: "Cinetic 把「做发布片」这件事拆成一套 Agent 能执行的技能流程：给一份 brief，Agent 自己写脚本、画动画、卡音乐点、检查导出，最后交出成片和能改动的代码。技术底座是 Remotion 用 React 写动画，配合 Python 脚本做动效预览与节奏分析，渲染走 FFmpeg 的 libx264，字体排版交给 uharfbuzz，图像处理用 opencv，音频还有本地试听工具可以对着画面比对响度。仓库里的判断很专业——先做脚本排练定节奏，再决定什么先动、什么在转场时留在原地，八种合成特效都配了可跑的示例，导出前还有 pace review 检查哪几秒拖沓。痛点是过去做一支产品发布片要么外包要么学剪辑软件，代码生成的内容只能出图出不了片。本周热度来自它把「从 brief 到成片」的链路补齐了，还顺手给出四秒无缝循环这类可复用范式。",
        who: "需要给产品做发布片和功能演示的设计师与技术团队，以及想用 Agent 产出视频的创作者",
        license: "MIT"
      },
      {
        rank: 3,
        repo: "shanraisshan/claude-code-best-practice",
        lang: "HTML",
        stars: 75667,
        week: 4733,
        forks: 7322,
        type: "AI 编程",
        brief: "7.5 万星的 Claude Code 实战手册，把官方文档拆成最佳实践与逐行实现",
        desc: "from vibe coding to agentic engineering - practice makes claude perfect",
        note: "这份仓库不是文档集合，而是一份分层手册：目录按 Concepts、Development Workflows、Cross-Model Workflows、Skill Collections、Agent Collections 拆开，每个条目都配一份 implementation 文档给出可直接抄的写法，末尾还挂了 84 条技巧与一批视频播客。子代理、命令、技能三套扩展机制单独成篇，工作流示例讲清什么时候该用哪个代理、怎么串起来，还有 Hooks、MCP 服务器配置、Plugins 与 Settings 的完整清单。整理者本人就是 Claude Code 团队的 Boris Cherny，所以内容更新贴着官方节奏走。痛点是 Claude Code 功能密度涨得比官方文档快，大家都在各自摸索怎么用对它。本周热度来自它连续三期在榜，上期第九这期冲到第三，总星从 7.2 万涨到 7.5 万，说明它已经成了 Claude Code 用户的默认参考书。",
        who: "想系统掌握 Claude Code 而不只是抄提示词的开发者，以及要给团队沉淀用法的技术负责人",
        license: "MIT"
      },
      {
        rank: 4,
        repo: "openai/plugins",
        lang: "JavaScript",
        stars: 13064,
        week: 3459,
        forks: 1518,
        type: "AI 编程",
        brief: "OpenAI 官方放出的 Codex 插件样板，Figma、iOS 构建与数据看板成套现成",
        desc: "OpenAI Plugins",
        note: "这是 OpenAI 自己维护的 Codex 插件示例仓库，结构很直白：每个插件放在 plugins/ 下的独立目录，入口是 .codex-plugin/plugin.json 清单，可选再挂 skills/、.app.json、.mcp.json、插件级 agents/、commands/、hooks.json 和资源文件。默认市场配置写在 .agents/plugins/marketplace.json 指向标准 plugins 目录，用 API key 登录的用户另有一份 api_marketplace.json。示例里内容最厚的是 figma（含 use_figma、Code to Canvas、Code Connect 与设计系统规则）、notion（规划、研究、会议与知识沉淀），以及 build-ios-apps、build-macos-apps、build-web-apps、expo 这几条端到端开发线，另有 netlify、remotion、google-slides 等基于技能与 MCP 的组合。痛点是各家 Agent 的插件体系都还在摸索，官方直接把可用的骨架摊开能省掉大量试错。本周热度来自 OpenAI 亲自下场做样板，插件生态第一次有了官方参考实现。",
        who: "想把 Codex 接进 Figma、Notion 或云服务的开发者，以及要照官方骨架写自己插件的团队",
        license: "未声明（仓库根目录未附 LICENSE 文件）"
      },
      {
        rank: 5,
        repo: "fastrepl/anarlog",
        lang: "Rust",
        stars: 14135,
        week: 3416,
        forks: 1052,
        type: "实用工具",
        brief: "本地优先的会议记录本，不派机器人进会，转写与笔记全留在本机",
        desc: "Open-source, local-first AI notepad for private meetings. Bot-free, local SQLite, BYOK & native Rust/GPUI alternative to Granola.",
        note: "anarlog 是 Granola 的开源替代品，核心区别是不让机器人进会议——它直接抓本机设备音频，所以对方不会看到有个陌生成员。转写和笔记全在本地：笔记与转写文本存本机 SQLite，录音是本地文件，随时导出 Markdown。模型侧可以完全自选，Apple Silicon 上用 Soniqo 或 Apple Speech 做实时转写，其他平台用 Whisper 批量跑，摘要与对话能接 Ollama、LM Studio 这类本地服务，也能自带 API key。2.0 版本把 Tauri 加系统 WebView 的外壳换成 Rust 原生 GPUI，冷启动从 4.4 秒压到 248 毫秒，空闲内存从 985 MiB 降到 52 MiB。配套的 anarlog 命令同时是 CLI 和本地 MCP 服务器，Agent 可以直接检索你的会议记录而无需云账号。痛点是会议机器人会出现在参会者列表里，敏感会议根本不敢开。本周热度来自它把「本地优先」做成了可用产品而不是一句态度声明。",
        who: "开敏感会议不敢让机器人进场的团队，以及需要把会议记录接进 Agent 流程的技术负责人",
        license: "MIT"
      },
      {
        rank: 6,
        repo: "anomalyco/rune",
        lang: "Rust",
        stars: 14458,
        week: 3396,
        forks: 659,
        type: "开发框架",
        brief: "纯 Rust 的原生 UI 框架，自带渲染器与布局引擎，还能无头跑给 Agent 验收",
        desc: "Rune: Native UI framework",
        note: "Rune 想做的事是把跨平台原生 UI 的整条栈自己造一遍：自己的 GPU 渲染器、自己的文本排版、自己的布局、自己的弹簧动画，同时覆盖 macOS、Windows、Linux、iOS、Android 和 Web。它最被讨论的点是无头运行——每个应用都能离屏渲染成 PNG、导出元素树，还能被脚本化的输入驱动，等于给 Agent 一套能自己截图自检的验收环境，README 里直接教 Agent 从 examples/hello 起步并 headless 检查自己的产出。工程上强调零 vendored crates，30 个 crate 以 rune-ui 前缀发布，预发布阶段要求锁定 dev 分支的 rev。迁移路径也写清楚了，仓库直接给出 REACT.md 与 ELECTRON.md。痛点是 Electron 应用体积和内存开销大，WebView 跨平台观感又难统一。本周热度来自它把「给 Agent 造 UI」这件事认真做了，还顺带给出一条离开 Electron 的路。",
        who: "想摆脱 Electron 又要跨平台原生界面的开发者，以及要让 Agent 自行验收 UI 的团队",
        license: "MIT"
      },
      {
        rank: 7,
        repo: "sickn33/agentic-awesome-skills",
        lang: "Python",
        stars: 54906,
        week: 2983,
        forks: 7849,
        type: "效率工具",
        brief: "近四千个 Agent 技能的可安装库，还带一个本地目录让 Agent 自己挑",
        desc: "3,946+ reusable AI agent skills for Claude Code, Codex, Cursor and Gemini CLI. AAS Core adds local catalog discovery, agent-owned selection and plan preview. CLI, MCP and plugins.",
        note: "仓库本身是技能目录，规模到 3,946 个技能，格式是每个任务一份 SKILL.md，从审 PR 到规划数据库迁移都有成套写法，Claude Code、Codex、Cursor、Gemini CLI 都能装。真正有意思的是新加的 AAS Core：它把本地目录检索、Agent 自主选技能、栈校验和安装计划预览打包成一个核心层，compose_stack 这个只读工具能在内存里校验选中的技能 ID 与结构，单个清单技术上最多 128 个技能，还能用 aas stack validate 和 aas stack plan 在装之前先看清会改动什么。远程 MCP 客户端只能读目录、读不到本地文件。许可分两块，原代码 MIT，原创文字 CC BY 4.0，导入的第三方技能各按各的条款。痛点是技能越来越多反而不知道该用哪个。本周热度来自它给这个鸡肋问题交了一份答案——让 Agent 自己找技能、自己提方案。",
        who: "想直接抄现成 Agent 技能的开发者，以及要给团队搭技能目录和安装流程的平台工程师",
        license: "MIT（原创文字 CC BY 4.0）"
      },
      {
        rank: 8,
        repo: "HKUDS/Vibe-Trading",
        lang: "Python",
        stars: 43406,
        week: 2785,
        forks: 6831,
        type: "AI/ML 工具",
        brief: "港大出品的个人交易 Agent，从研究、回测到模拟盘一条龙",
        desc: "Vibe-Trading: Your Personal Trading Agent",
        note: "Vibe-Trading 把金融研究做成了 Agent 可以直接调用的流水线：自然语言提问就能拿到带引用的研究报告、能跑的回测和模拟盘组合。数据层支持 25 个行情源并做智能降级，A 股与港股先腾讯后东财，美股先 Yahoo 后新浪，数字货币走 OKX、Binance 和 CCXT，还提供免 token 的 BaoStock 加载器。量化侧有 Alpha Zoo 可以横向跑 478 个因子做基准，回测引擎能建模 A 股涨跌停、数字货币资金费率和期货保证金，期权实验室支持多腿组合、Greeks 与隐含波动率曲面。券商侧接了 20 个连接器，资金留在券商账户，它只管发指令，风险敞口由你设限并随时中断。痛点是专业投研工具贵且难上手，散落的行情和因子代码又拼不成体系。本周热度来自它几乎每天都在迭代，十二月连着十几天都有新特性上线。",
        who: "想用自然语言做量化研究与策略回测的开发者，以及想低成本搭建投研流程的金融从业者",
        license: "MIT"
      },
      {
        rank: 9,
        repo: "kalil0321/reverse-api-engineer",
        lang: "Python",
        stars: 9914,
        week: 2748,
        forks: 930,
        type: "开发框架",
        brief: "把任意网站逆向成类型化 API 客户端，交给 Agent 自动生成",
        desc: "Reverse engineer any website into a typed API client. Works with Claude Code, Codex, Cursor and OpenCode.",
        note: "这工具的路径很直接：你给一个网址和一个目标，比如抓取苹果的全部岗位，浏览器访问站点并把网络流量录成 HAR 文件，模型读完流量就写出一份能跑的客户端，输出语言支持 Python、JavaScript、TypeScript、Go、Java、C#、PHP、Ruby、C 和 PowerShell。三种模式用 Shift+Tab 切换：手动模式你自己操作浏览器、AI 只负责从抓到的流量生成代码；agent 模式由 AI 用 Playwright 或 Chrome DevTools 自主操作并录制；engineer 模式拿已有的 run_id 重新生成。隔离模式值得注意，它会先把 HAR 里的凭据、Cookie 和个人值全部替换掉，只把结构信息发给本地 Ollama 上的模型，不上传任何真实数据。痛点是过去逆向接口得手动开 DevTools 抄 cURL 再拼客户端。本周热度来自它把这条苦活压缩成一句话，而底层模型又正好能读懂 HAR。",
        who: "需要给没有开放接口的网站写客户端的开发者，以及做数据采集与自动化的工程师",
        license: "MIT"
      },
      {
        rank: 10,
        repo: "google-gemini/gemini-skills",
        lang: "Python",
        stars: 8048,
        week: 2498,
        forks: 793,
        type: "效率工具",
        brief: "Google 官方发布的 Gemini 技能包，用六个技能补上模型的知识断层",
        desc: "Skills for the Gemini API, SDK and model/agent interactions",
        note: "这个仓库承认了 LLM 的硬伤：知识停在训练那一刻，模型不知道自己的新接口长什么样，比如思考流转这类新机制和 SDK 变化。Skills 是补这个缺口的轻量办法，仓库里按方向分成几个技能：gemini-api-dev 覆盖 Interactions 与 Decisions 两套 API 的大全，gemini-api-cli 讲命令行调用与脚本化，gemini-embeddings-rag 讲向量检索与文件搜索，gemini-live-api-dev 讲实时双向音视频流的 WebRTC 与 WebSocket 两条路，gemini-omni-flash-api 讲视频生成与编辑，genie-4-live-world 讲实时可交互的 3D 世界生成。官方给出的评测很直接：加上技能后，Agent 生成符合最佳实践的 API 代码正确率提升到 87%（Gemini 3 Flash）和 96%（Gemini 3.1 Pro）。痛点是模型写新 API 经常靠猜。本周热度来自它出自 Google 官方，且能装进 Claude Code、Codex、Cursor 等几乎所有主流 Agent。",
        who: "在 Gemini API 上做应用但怕模型写错接口的开发者，以及想让 Agent 补上文档盲区的团队",
        license: "Apache-2.0"
      }
    ]
  },
  {
    no: "2026 年第 3 期",
    date: "2026-12-18",
    keywords: "上下文治理、自我进化代理、Agent 工具链",
    lead: "本期最明显的变化，是 Agent 的竞争焦点从「能不能写代码」转向「能不能长期干活」——榜首的 Decepticon 单周吸星 7,756，用 16 个专职智能体按杀伤链编排出真正的攻击链；context-mode 冲到第三，专门把工具输出挡在上下文窗外，省下九成以上 token；Nous 的 hermes-agent 以 27.4 万星守住「自我进化」这条叙事。本地推理仍是基本盘，Magnitude 从上期第四升到第二，Basalt 连续在榜。周榜之外，聊天平台 Agent、全球情报看板、实战技能手册各占一席，工具链正在从单点能力走向完整生态。",
    projects: [
      {
        rank: 1,
        repo: "BitterSecurity/Decepticon",
        lang: "Python",
        stars: 19112,
        week: 7756,
        forks: 3239,
        type: "安全",
        brief: "自主红队代理，16 个专职智能体按杀伤链分工完成真实渗透",
        desc: "Autonomous Hacking Agent for Red Team",
        note: "Decepticon 的定位很明确：不是跑完 nmap 就出一份报告的玩具，而是按真实攻击链推进——侦察、漏洞利用、提权、横向移动、植入 C2 一路做到底，仓库里排了 16 个专职智能体按杀伤链阶段分工，每个目标开一个干净上下文窗口，避免噪声堆积。架构上是双网隔离：管理面常驻 LiteLLM、PostgreSQL、Neo4j 知识图谱、Skillogy 技能库与 LangGraph 编排层，沙箱面则是独立 Kali 容器跑在另一张网，所有命令经 Docker socket 由 LangGraph 调度，BloodHound CE、Sliver C2、REA/Ghidra 这类专家工作负载按需动态拉起。它真正啃下的是交互式工具这关——msfconsole、sliver-client、evil-winrm 都会停在提示符等人输入，它用持久 tmux 会话加自动提示符识别，让代理直接续发命令。模型侧做分层降级，eco/max/test 三档 profile 各配一条多厂商回退链。痛点是过去红队自动化只能产出扫描报告，真正的利用链还得人接手；本周热度来自自主代理从「会写工具」走向「会编排工具链」。",
        who: "授权渗透测试团队、红队演练人员，以及研究自主漏洞利用的防守方安全工程师",
        license: "Apache-2.0"
      },
      {
        rank: 2,
        repo: "magnitudedev/magnitude",
        lang: "Rust",
        stars: 21741,
        week: 6972,
        forks: 1788,
        type: "AI/ML 工具",
        brief: "把稀疏 MoE 专家分层摊在 GPU、内存与 SSD 三层，普通电脑也跑得动",
        desc: "Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU.",
        note: "Magnitude 的技术路线基于一个事实：当今主流开源大模型多是超稀疏 MoE，模型被切成几百个 expert 而每个 token 只激活约 5%，把整个模型塞进显存纯属浪费。它把模型切成三层——GPU 显存放共享层与最高频 expert，系统内存放次常用 expert，NVMe SSD 兜底剩下的；每生成一个 token 之前先预测下一步要激活哪些 expert，从 SSD 预取进内存、再推进显存。工程细节也实在：下载模型时按本机芯片自动调优 kernel 而非发一刀切的通用 kernel，并给每个模型配最合适的 speculative decoding drafter；SSD 侧用 direct uncached read 绕开操作系统 swap，权重只读因此零闪存磨损，空闲时还会动态收缩 KV 内存。它治的是「Mac 和普通 PC 跑不动大模型」这个硬伤。本期它从上期第 4 升到第 2，总星从 1.6 万涨到 2.17 万，一键就能接进 Pi、OpenCode、Codex、Claude Code 这些现成 Agent 工具是最大推动力。",
        who: "显存不够跑大模型的开发者，以及需要在笔记本上本地跑 MoE 模型的工程师",
        license: "Apache-2.0"
      },
      {
        rank: 3,
        repo: "mksglu/context-mode",
        lang: "JavaScript",
        stars: 42118,
        week: 6499,
        forks: 2775,
        type: "效率工具",
        brief: "本地插件把工具输出挡在上下文窗外，SQLite 全文检索按需取用",
        desc: "Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemini CLI, Copilot CLI and 4 more agents. Zero telemetry.",
        note: "它要解的题很具体：编码 Agent 读文件、跑命令、抓网页，结果全部灌进上下文窗口，几次探索就撑爆。技术做法是把这批输出拦在本地沙箱里执行，完整结果写进本机 SQLite 索引（每个项目一个 context.db），只把 Agent 真正问到的那部分交回去，沙箱检索用 SQLite FTS5 全文索引承担。官方数据摆在那：一次完整调试会话 281,261 字节原始输出，进上下文只剩 3,266 字节，约 7 万 token 降到 817；压缩恢复场景把 442,893 字节转成 2,019 字节。接入方式覆盖 Claude Code、Codex、Gemini CLI、OpenCode、Pi、Copilot CLI 等 11 个 Agent，hooks、MCP、skills 三种手段都备齐，零遥测、索引全部留在本机。痛点是上下文预算被大段工具输出吃光，长会话一压缩就丢线索。本周热度来自上下文经济成为共识——4.2 万星、120 万次 npm 下载，还登上了 Hacker News 首页。",
        who: "上下文窗口总被工具输出撑爆的长会话玩家，以及想给自建 Agent 加检索层的开发者",
        license: "ELv2（源码可见，非 OSI 开源）"
      },
      {
        rank: 4,
        repo: "langbot-app/LangBot",
        lang: "Python",
        stars: 25575,
        week: 5035,
        forks: 2368,
        type: "实用工具",
        brief: "把 AI 智能体搬进各路聊天群，从 Discord 到企业微信都能挂插件",
        desc: "AI agents that work in your chats - 让 AI 在对话里干活 / Workflow、Agent、Knowledge、Plugins / Bots for Discord / Slack / LINE / Telegram / WeChat(企业微信, 企微智能机器人, 公众号) / 飞书 / 钉钉 / QQ / WhatsApp / Matrix e.g. Integrated with ChatGPT(GPT Astra), DeepSeek, Dify, n8n, Langflow, Coze, Claude, Gemini, GLM, Ollama, SiliconFlow, Kimi, openclaw / hermes agent, Multica",
        note: "LangBot 的骨架是多平台适配层加统一工作台：Workflow、Agent、Knowledge、Plugins 四件套共用一套会话模型，Discord、Slack、LINE、Telegram、微信与企业微信、飞书、钉钉、QQ、WhatsApp、Matrix 都能挂上去。它最强的是不重复造轮子——Dify、n8n、Langflow、Coze 的 Agent 可以直接接进来，模型侧兼容 OpenAI、DeepSeek、Claude、Gemini、GLM、Ollama、SiliconFlow、Kimi 等，还配了 RAG 知识库与插件市场。杂活可以直接做成工作流由时间或平台事件触发：定时提醒、活动报名、告警转发，可视化画布能自己拼步骤，团队场景还能接内部文档做检索与摘要。痛点很实在——过去每接一个平台就要重写一遍 bot，接口、鉴权、消息格式各不相同。本期热度来自「把 Agent 塞进日常聊天」这个需求终于被做成了开箱即用的产品形态。",
        who: "要维护社群或客服对话的运营团队，以及希望把内部文档接进群聊的中小团队",
        license: "Apache-2.0"
      },
      {
        rank: 5,
        repo: "NousResearch/hermes-agent",
        lang: "Python",
        stars: 273925,
        week: 4237,
        forks: 62540,
        type: "AI 编程",
        brief: "会自己造技能、自己沉淀记忆的自我进化 Agent，5 美元 VPS 就能跑",
        desc: "The agent that grows with you",
        note: "Nous Research 做的 Hermes Agent，卖点是内置的学习闭环：它从执行经验里自动创建技能、在使用中迭代技能、定期给自己 nudges 把知识固化下来，用 FTS5 检索自己的历史会话再做 LLM 摘要实现跨会话回忆，还借 Honcho 的辩证式用户建模一点点拼出「你是谁」的画像，并兼容 agentskills.io 开放标准。外壳给得也全：完整 TUI（多行编辑、斜杠命令补全、历史、打断重定向、流式工具输出），单个 gateway 进程同时挂 Telegram、Discord、Slack、WhatsApp、Signal 和 CLI，还能做语音备忘转写；内建 cron 调度器让日报、夜间备份、每周审计无人值守地跑，模型则随便换——Nous Portal、OpenRouter、OpenAI、自建 endpoint 一条命令切换。痛点是 Agent 每次开新会话都从零开始，学到的东西留不下来。本周热度来自「自我进化」这条叙事被做实了，27.4 万星加 6.2 万 fork 说明关注度极高。",
        who: "想让 Agent 长期积累经验而不是每次重来的个人用户，以及研究 Agent 记忆机制的开发者",
        license: "MIT"
      },
      {
        rank: 6,
        repo: "koala73/worldmonitor",
        lang: "TypeScript",
        stars: 95406,
        week: 3507,
        forks: 14615,
        type: "开发框架",
        brief: "开源全球情报看板，冲突、航运、市场与国家风险一屏实时地图",
        desc: "Open-source real-time global intelligence dashboard, REST API, and MCP server — live geopolitics, conflicts, shipping chokepoints, markets, and country risk.",
        note: "它把散落各处的全球新闻与 OSINT 情报流汇进一张实时地图：前端是原生 TypeScript 加 Vite，地球用 globe.gl 与 Three.js 渲染，地图层用 deck.gl 配 MapLibre GL，桌面端是 Tauri 2 带 Node.js sidecar，数据契约用 Protocol Buffers，缓存走 Redis 三级缓存加 CDN 与 service worker，服务端部署在 Vercel Edge Functions，AI 能力用 Ollama、OpenRouter 或浏览器内 Transformers.js 跑。对 Agent 友好的部分做得相当细：除核心仪表盘外还提供 REST API 与 OpenAPI 规范、MCP server（Streamable HTTP）、官方 npm CLI，以及 Python、Ruby、Go 三套零依赖 SDK，并发布 llms.txt、Agent Skills manifest 与 api-catalog 这些机器可读的发现文件。痛点是全球风险信息分散在几十个来源里，没人拼得起全景。本期热度来自它同时面向人和 Agent 双开放接口这一手。",
        who: "做地缘风险跟踪、研究与媒体快讯的团队，以及需要把情报源接进 Agent 流水线的开发者",
        license: "AGPL-3.0"
      },
      {
        rank: 7,
        repo: "jesdga95/basalt",
        lang: "C++",
        stars: 8008,
        week: 2714,
        forks: 1281,
        type: "AI/ML 工具",
        brief: "为 NVIDIA Blackwell 手写的本地推理引擎，显存不够就落系统内存",
        desc: "Local inference engine optimized for NVIDIA Blackwell",
        note: "Basalt 是个目标极其明确的引擎：只做 NVIDIA Blackwell 一代的本地推理。硬件门槛写得毫不含糊——算力 12.0 的桌面 Blackwell，或 12.1 的 DGX Spark、RTX Spark 笔记本上的集成 Blackwell，必须 CUDA 13，Linux 侧要 AVX2 与 glibc 2.38，预编译包还需要 GCC 13 的 libstdc++。实现是 C++ 直接写 CUDA，显存装不下的部分（尤其是 MoE 的 experts）落到系统内存，还能串多张卡，对外同时提供 OpenAI 与 Anthropic 两套 API。模型覆盖 Qwen3.8-Flash-Next、DeepSeek-V4.1-Flash、Qwen4-35B-A3B、GLM-5.3-Flash、Gemma 4 等一长串，还配了 basalt-bench、basalt-probe、basalt-vision 这些工具二进制。痛点很具体：Blackwell 是新架构，通用推理框架往往还没跟上适配，新卡买了却跑不满。本期热度来自 Blackwell 硬件正在普及，而愿意为新架构手写引擎的人不多，「为新卡而生」天然有话题性。",
        who: "手握 RTX 50 系或 DGX Spark、想让新卡真正跑满 Blackwell 的开发者与评测党",
        license: "MIT"
      },
      {
        rank: 8,
        repo: "shanraisshan/claude-code-best-practice",
        lang: "HTML",
        stars: 72445,
        week: 1319,
        forks: 7098,
        type: "AI 编程",
        brief: "7.2 万星的 Claude Code 实战手册，从子代理到钩子全流程编排",
        desc: "from vibe coding to agentic engineering - practice makes claude perfect",
        note: "这不是一份文档，而是一份把官方文档拆成「最佳实践 + 逐行实现」两层的手册：目录本身就说明了覆盖范围——`.claude/agents/` 里的 Subagents、`.claude/commands/` 里的 Commands、`.claude/skills/` 里的 Skills，再往外是编排工作流示例、Hooks、MCP 服务器配置、Plugins 与 Settings，每个条目都配一份 implementation 文档给出可直接抄的实现，还额外附了 monorepo 场景下的 Skills 专项报告。子代理、命令、技能这三套扩展机制被分门别类讲透，并标出官方文档对应位置便于回查。痛点是 Claude Code 的功能密度涨得比官方文档更新快，大家都在逆向摸索怎么用对。本期热度来自「从 vibe coding 转向 agentic engineering」这句话被越来越多团队接受，而整理者本人正是 Claude Code 团队的 Boris Cherny。",
        who: "想系统掌握 Claude Code 而不只是抄提示词的开发者，以及要沉淀团队用法的技术负责人",
        license: "MIT"
      },
      {
        rank: 9,
        repo: "KKKKhazix/khazix-skills",
        lang: "Python",
        stars: 24098,
        week: 1082,
        forks: 2504,
        type: "实用工具",
        brief: "中文作者自用的七件套 AI Skills 集合，覆盖多模型协作到磁盘清理",
        desc: "数字生命卡兹克开源的 AI Skills 合集 | agent-cast（多模型协作）、leader、storage-analyzer、aihot、neat-freak、hv-analysis、khazix-writer — Claude Code, Codex & 40+ agents",
        note: "它不是通用框架，而是作者自己每天在用的技能集：每个 Skill 都是 Agent 能直接加载的结构化指令集，遵循 agentskills.io 开放标准，因此 Claude Code、Codex、Qoder、Kimi Code、iFlow、CodeBuddy、Cursor 等 40 多种工具都能装，而且强调连整个文件夹一起装，别只拷单个 SKILL.md——里面还带着配套脚本和参考资料。七件套各管一段：agent-cast 让当前 AI 随时把电脑上装的其他模型叫来一起出方案、审改动；leader 把一句模糊想法定义成清晰目标，让 AI 拿着目标自己跑几个小时；storage-analyzer 一句话扫全盘并三色分级给清理决策；neat-freak 干完活自动对齐项目文档与 CLAUDE.md，还审计规则到底有没有被执行；hv-analysis 用横纵分析法产出万字 PDF 研究报告。痛点是市面技能框架要么太重要么太泛，缺的是真在生产环境跑过的现成组合。本期热度来自中文圈这种「个人实战沉淀」的分享方式，比官方文档更接地气。",
        who: "想直接抄现成 AI 技能的中文开发者，以及需要给团队攒 Agent 工作流模板的人",
        license: "MIT"
      },
      {
        rank: 10,
        repo: "MiniMax-AI/minimax-code",
        lang: "TypeScript",
        stars: 3761,
        week: 1071,
        forks: 441,
        type: "AI 编程",
        brief: "MiniMax 开源的编码 Agent 运行时，终端 TUI、双语言 SDK、ACP 编辑器服务一次给齐",
        desc: "MiniMax Code: Delivering Intelligence Under Cost and Attention Constraints",
        note: "MiniMax Code（mcode）把交互式终端编码 Agent 与进程内 agentic runtime 捆在一起，四层结构：一是 Bunny 协调器（预览），一个长期存活的「AI 主管」主对话配 SQLite 工作状态账本，支持分段压缩、并行 Spaces、被委派的 Assignments 与交付物浏览器；二是 PTC 与上下文工程，默认开启的 QuickJS WebAssembly 工具编排、session 级 store/load、可复用脚本，以及保留有效命令与失败路径的缓存友好自动压缩；三是多形态运行时，终端 TUI、无头 CI runner、TypeScript 与 Python 双 SDK、ACP 编辑器服务；四是模型与工具，MiniMax Token Plan 或 OpenAI/Anthropic/Gemini 四协议自带 key、远程 MCP OAuth、插件与钩子、无头 Chrome 脚本执行和操作系统级沙箱。痛点是各家 Agent 的效果差距有时不在模型而在 harness 设计。本期热度来自他们把技术报告一并公开了——同一模型跑八个主流 harness、230 个任务，分数趋同但单任务 token 成本差了近三倍。",
        who: "想读懂 Agent harness 工程细节的开发者，以及要在 CI 里跑编码 Agent 的团队",
        license: "MIT"
      }
    ]
  },
  {
    no: "2026 年第 2 期",
    date: "2026-12-11",
    keywords: "本地推理、多代理编排、生成式 UI",
    lead: "本期最亮眼的趋势是「本地大模型」压过云端叙事——前十里有四款本地推理引擎同时在榜：Strata 把 35B 级 MoE 压进 12GiB 显卡，Magnitude 用 GPU、内存、SSD 三层预取让普通 Mac 也跑得动，Basalt 死磕 Blackwell 新架构，oMLX 把 KV cache 分层落盘。AI 编程侧老面孔 Orca 单周再吸 18,651 星、连续霸榜，一人多代理已成刚需。生成式 UI 的 OpenUI 从第 10 位冲到第 5 位，Agent 正在同时接管写代码和做界面。",
    projects: [
      {
        rank: 1,
        repo: "stablyai/orca",
        lang: "TypeScript",
        stars: 172675,
        week: 18651,
        forks: 11087,
        type: "AI 编程",
        brief: "多代理舰队编排台，桌面/手机/远程三端可用，自带订阅驱动主流 CLI 代理",
        desc: "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.",
        note: "Orca 本周单周吸星 18,651，总星数冲到 17.2 万，是全榜唯一破 1.8 万周增的项目，也是连续两周霸榜的老面孔。它的技术底座是 Electron 桌面端加内嵌终端，再用 Git worktree 给每个 CLI 代理隔离出独立工作区；编排层是一套带状态的任务系统（等待、就绪、已分配、完成、失败、被阻塞），代理之间可以互相发消息，还留了「decision gate」让人工在关键节点拍板，worker 最多再嵌套四层。本期新增的看点是移动端与远程 runtime——手机能直接看编排面板、下发任务，任务跑在远端机器上，人不在电脑前也盯得住进度。它治的痛点很具体：过去同时跑 Claude Code 和 Codex 只能在多个终端标签里切分支、互相踩踏，合盖即中断。本周热度继续爆棚的导火索仍是 AI 编码代理订阅全面普及，「一人多代理」从脚本 hack 变成了刚需形态。",
        who: "同时跑多个 CLI 编码代理、需要并行处理多分支任务的开发者，以及要排兵布阵的 Tech Lead",
        license: "MIT"
      },
      {
        rank: 2,
        repo: "Niko1221/Strata",
        lang: "C++",
        stars: 59783,
        week: 9398,
        forks: 6906,
        type: "AI/ML 工具",
        brief: "一键安装的本地大模型引擎，12GiB 显卡跑 35B 级 MoE",
        desc: "Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware.",
        note: "Strata 的思路是「把模型拆成适配不同显存档位的预打包」：以 Qwen4-35B-A3B 为例，它给出 Compact（11.49GB，12GiB 显卡起步）、Balanced（22.64GB，24GiB）、Ultra（28.08GB，32GiB）三档，每档都是 ISTA-DASLab、Unsloth 等渠道的 GGUF 量化产物，最低能压到 IQ2_XS 这类极低位，4GiB 显卡也能启动。引擎侧走的是「装的时候按你的显卡下载对应后端」，首次启动检测型号与架构再拉取匹配引擎，所以一套安装包能同时覆盖 RTX 20/30/40/50、RX 7700 起、RX 9060/9070、Intel Arc、Apple Silicon M1+、Ryzen AI Max 与 DGX Spark。接口上同时提供 OpenAI 和 Anthropic 两套兼容 API，`strata connect` 直接给 Claude Code、Codex CLI、OpenCode 打印配置片段，本地模型就此接进现有编码工作流。它解决的痛点是「显卡不够跑大模型」——过去要么降量化凑合、要么租云 GPU，现在一张 12GiB 卡就能跑 35B 级 MoE。本周热度来自本地 AI 需求外溢：越来越多开发者想摆脱按 token 计费，把敏感代码留在本机。",
        who: "想在消费级显卡或 Mac 上跑 35B 级模型、又不想被云端 API 按量计费的开发者",
        license: "MIT"
      },
      {
        rank: 3,
        repo: "VoltAgent/awesome-design-md",
        lang: "N/A",
        stars: 138694,
        week: 6790,
        forks: 15118,
        type: "实用工具",
        brief: "13.8 万星的 DESIGN.md 合集，让 Agent 一键复刻品牌设计",
        desc: "A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.",
        note: "DESIGN.md 这套玩法的核心仍是「用纯 Markdown 承载整套设计系统」——不需要 Figma 导出、不需要 JSON schema、不需要任何额外工具链，因为 Markdown 是 LLM 读得最顺的格式。仓库里每个品牌站都给出 DESIGN.md、preview.html 与暗色版预览三件套，DESIGN.md 内部固定九章：视觉氛围、语义化配色（带 hex 与角色标注）、字体层级表、组件状态样式、栅格与留白原则、层次阴影体系、Do/Don't 禁区、响应式断点与触控目标、Agent 提示词指南。相比上期，它从第 4 位升到第 3 位，总星数从 13.4 万涨到 13.8 万，一份文件就能让编码 Agent 生成带品牌味的界面，这个「零成本设计上下文」的叙事正从尝鲜变成默认配置。它治的痛点非常具体：AI 生成的界面能用但没质感，同一个需求换个人跑就换一个样。团队自称其为「设计知识的分发基础设施」——事实也确实如此，一份 Markdown 成了设计与代码之间的接口标准。",
        who: "做 Vibe Coding、想快速复刻成熟产品视觉的独立开发者，以及需要统一视觉语言的 Web 团队",
        license: "MIT"
      },
      {
        rank: 4,
        repo: "magnitudedev/magnitude",
        lang: "Rust",
        stars: 16438,
        week: 6347,
        forks: 1381,
        type: "AI/ML 工具",
        brief: "分层推理引擎，把模型摊在 GPU、内存、SSD 三层，普通 Mac 也跑得动",
        desc: "Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU.",
        note: "Magnitude 押的技术路线很明确：当今主流开源大模型多是超稀疏 MoE——模型被切成几百个 expert，每个 token 只激活约 5%，那么「把整个模型塞进显存」就完全没必要。它把模型切成三层：GPU 显存放共享层与最高频 expert，系统内存放次常用 expert，NVMe SSD 兜底剩下的；每生成一个 token 之前，引擎先预测下一步要激活哪些 expert，把它们从 SSD 预取进内存、再推进显存。工程上还有两个细节：下载模型时按你本机芯片自动调优 kernel，而不是发一刀切的通用 kernel；并给每个模型配最合适的 speculative decoding drafter。SSD 侧用 direct uncached read 绕开操作系统 swap，权重只读因此零闪存磨损，空闲时还会动态收缩 KV 内存。它治的痛点是「Mac 和普通 PC 跑不动大模型」——过去要么买大显存卡、要么放弃。本周热度来自本地推理门槛再次下移，加上它一键就能接进 Pi、OpenCode、Codex、Claude Code 这些现成 Agent 工具。",
        who: "显存不够跑大模型的开发者，以及需要在笔记本上本地跑 MoE 模型的工程师",
        license: "Apache-2.0"
      },
      {
        rank: 5,
        repo: "thesysdev/openui",
        lang: "TypeScript",
        stars: 22434,
        week: 5893,
        forks: 1745,
        type: "开发框架",
        brief: "生成式 UI 开放标准，流式 DSL 比 JSON 省 67% token",
        desc: "The Open Standard for Generative UI",
        note: "OpenUI 这期从第 10 位直接冲到第 5 位，单周 5,893 星、总量从 1.8 万涨到 2.2 万，是本榜增速最陡的存量项目。核心资产是 OpenUI Lang——一种专为流式输出设计的紧凑语言，官方称比 JSON 少用最多 67% token。架构分三层：框架无关的核心，加 React、Vue、Svelte、Angular、SwiftUI、Jetpack Compose 的官方运行时，以及 @openuidev/channels——它能把同一份模型输出渲染成 Slack、Teams、Discord、Telegram、WhatsApp 里的原生可交互消息，而不是一堆 markdown。工作流很顺：先定义组件库，系统提示词由组件库自动生成（模型只能产出你允许的组件），模型边吐 token 边被解析渲染，用户不必等 JSON 全部生成完才看到界面。它治的痛点是生成式 UI 被 JSON 绑架——token 贵、必须等全部生成完才能渲染、且各家框架各写一套。本周热度折射出应用形态的转变：从聊天框走向完整仪表盘、表单与应用页，而「开放标准」的定位天然吸引生态。",
        who: "构建 AI 原生应用的团队，以及希望模型直出可交互组件而非纯文本的工程师",
        license: "MIT"
      },
      {
        rank: 6,
        repo: "andrewyng/openworker",
        lang: "Python",
        stars: 22910,
        week: 2909,
        forks: 3371,
        type: "AI 编程",
        brief: "吴恩达团队的桌面 AI 同事 + 可嵌入 harness SDK，审批全自定",
        desc: "A Desktop App for everyday work. OpenWorker agent harness SDK to power your AI ideas.",
        note: "OpenWorker 是吴恩达团队做的东西，形态是「桌面 AI 同事」加一套可嵌入的 harness SDK。桌面端跑在你自己机器上，可以带云端模型 key，也可以指向 Ollama 跑本地模型；每个 Agent 能访问哪些集成由你逐项授权，哪些动作必须先过你审批，也是你自己定；命令还可以在 NVIDIA OpenShell 沙箱里执行。SDK 那侧用 TypeScript（npm 装 @openworkerai/harness-sdk）或直接嵌入 Rust 引擎，SDK 负责 agent 循环、工具调用、审批、流式输出与持久化会话，规模上去后再加子代理、团队、沙箱与可观测性。它解决的痛点是「通用 AI 助手既能干活又可控」这个老大难——过去要么给全部权限换取能力，要么什么都干不成。本周热度来自一个更朴素的诉求：把模型和密钥都留在本机，同时保住桌面级的工具能力，22.9 万星说明惦记这套组合的人相当多。",
        who: "想要可落地又可控的桌面 AI 同事、需要自建 Agent 产品的开发者与技术负责人",
        license: "MIT"
      },
      {
        rank: 7,
        repo: "jesdga95/basalt",
        lang: "C++",
        stars: 5660,
        week: 2859,
        forks: 1046,
        type: "AI/ML 工具",
        brief: "专为 NVIDIA Blackwell 手写的本地推理引擎，显存不够就落系统内存",
        desc: "Local inference engine optimized for NVIDIA Blackwell",
        note: "Basalt 是个目标极其明确的引擎：只做 NVIDIA Blackwell 一代的本地推理。硬件门槛写得毫不含糊——compute capability 12.0 的桌面 Blackwell，或 12.1 的 DGX Spark、RTX Spark 笔记本上的集成 Blackwell，必须 CUDA 13，Linux 侧要 AVX2 与 glibc 2.38，预编译包还需要 GCC 13 的 libstdc++，所以 Ubuntu 22.04 只能自己编或用容器镜像。实现是 C++ 直写 CUDA，显存装不下的部分（尤其是 MoE 的 experts）落到系统内存，还可串多张卡；对外同时提供 OpenAI 与 Anthropic 两套 API。模型覆盖 Qwen3.8-Flash-Next、DeepSeek-V4.1-Flash、Qwen4-35B-A3B、GLM-5.3-Flash、Gemma 4 等一长串，还配了 basalt-bench、basalt-probe、basalt-vision 等工具二进制。它治的痛点很具体：Blackwell 是新架构，通用推理框架往往还没跟上适配，导致新卡买了却跑不满。本周热度来自 Blackwell 硬件正在普及，而愿意为新架构手写引擎的人不多，「为新卡而生」的故事天然有话题性。",
        who: "手握 RTX 50 系或 DGX Spark、想让新卡真正跑满 Blackwell 的开发者与评测党",
        license: "MIT"
      },
      {
        rank: 8,
        repo: "Infisical/infisical",
        lang: "TypeScript",
        stars: 33649,
        week: 2610,
        forks: 2929,
        type: "安全",
        brief: "开源安全基础设施平台，密钥、证书、特权访问与 AI Agent 授权统一管",
        desc: "Infisical is the open-source platform for securing secrets, certificates, access, and AI Agents.",
        note: "Infisical 的技术骨架是一套「凭据即对象」的安全底座：密钥有版本、可轮换、能被扫描拦截、能同步到 GitHub、Vercel、AWS Secrets Manager、Terraform、Ansible 等平台；Dynamic Secrets 还能按需即时签发 PostgreSQL、MySQL、RabbitMQ 这类数据库的临时凭据，用完即销；Secret Sharing 做成按时间或按次数自动失效的链接。检测侧做得比同类更全——仓库级扫描会扫 GitHub、GitLab、Bitbucket 的完整历史，本地侧有 CLI 扫文件与 git 历史并装 pre-commit 钩子拦截提交，另有 Honey Token 在真凭据旁埋诱饵，一有人动就告警。证书侧支持内部私有 CA、外部 CA 对接（Let's Encrypt、DigiCert）与 ACME 自动签发。它解决的痛点是密钥散落各处、靠人肉管、出了事才发现。本周热度来自一个新变量：AI Agent 正在被授予真实系统的访问权，「谁能碰哪些凭据」从运维问题变成了 Agent 治理问题。",
        who: "DevSecOps 团队、需要给 AI Agent 划定密钥与权限边界的安全工程师",
        license: "MIT（EE 功能另授权）"
      },
      {
        rank: 9,
        repo: "bitcoin/bitcoin",
        lang: "C++",
        stars: 92320,
        week: 1566,
        forks: 39880,
        type: "实用工具",
        brief: "比特币协议参考实现，全节点从零验证整条链，9.2 万星社区共建",
        desc: "Bitcoin Core integration/staging tree",
        note: "bitcoin/bitcoin 是比特币协议的参考实现，主分支是集成与暂存树（integration/staging tree），正式版本从 release 分支打标签。它的核心价值是「从零验证整条链」：全节点下载并逐块校验工作量证明与全部交易，独立维护 UTXO 集合与内存池，按共识规则判定哪笔交易有效、哪个区块该接上，还要做难度调整与区块广播；钱包侧用描述符（descriptor）机制管理 HD 派生与多签，签名走 PSBT 这类离线流程以避免私钥接触。它治的痛点是「信任第三方」——交易所和钱包可以偷懒不验证全链，节点不行，这份可验证性正是比特币区别于其他分布式账本的地方。C++ 实现、9.2 万星的关注度说明它是开源基础设施里被反复审阅最多的代码之一。本周它排第 9 属于常规基线曝光——它几乎每周都在榜，不是事件驱动。",
        who: "想自建全节点、理解共识规则与去信任机制的开发者与密码学研究方向的学生",
        license: "MIT"
      },
      {
        rank: 10,
        repo: "jundot/omlx",
        lang: "Python",
        stars: 25377,
        week: 1179,
        forks: 2630,
        type: "AI/ML 工具",
        brief: "Mac 菜单栏里的本地推理服务，连续批处理 + KV cache 分层落 SSD",
        desc: "LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar",
        note: "oMLX 是给 Mac 用户做的本地推理服务器，底座是 Apple MLX。核心是两个性能机制：continuous batching 把多个并发请求合并成批推理，吞吐明显高于逐个排队；KV cache 则做了分层——热层放内存、冷层落 SSD，即便你在对话中途改了上下文长度，之前算过的历史上下文依然留在缓存里可复用，这对拿它跑 Claude Code 这类长上下文工具是刚需。产品形态是 macOS 菜单栏 App：常驻后台、模型驻留在内存里、需要更重的模型时自动换入换出，还能设定上下文上限并管住服务启停；安装走 dmg 拖拽或 brew tap，附带 CLI 让终端和 Apple 快捷指令也能控制它，对外则是标准 OpenAI 兼容 API。作者的原话是每个 LLM server 都逼你在便利和可控之间二选一，本周热度来自 Mac 本地 AI 的持续走热——这台机器既是最省心的本地算力平台，也是最少人把它调通了的平台。",
        who: "用 Mac 做本地推理、需要长上下文与低门槛部署的开发者与自建 Agent 玩家",
        license: "Apache-2.0"
      }
    ]
  },
  {
    no: "2026 年第 1 期",
    date: "2026-12-06",
    keywords: "Agent 技能生态、设计规范、并发编排",
    lead: "本周上榜项目几乎被 AI 编程链路占满——从多代理并发编排、方法论技能包，到把「设计品味」写成规则、把「拒审规则」写成机器可读知识库，再到生成式 UI 开放标准，Agent 的能力边界正在从「会写代码」向「懂工程、懂审美、懂合规」外溢。热度最高的项目 Orca 单周吸星 14,537，多代理并发已是刚需。",
    projects: [
      {
        rank: 1,
        repo: "stablyai/orca",
        lang: "TypeScript",
        stars: 158318,
        week: 14537,
        forks: 10205,
        type: "AI 编程",
        brief: "桌面 + 移动端 AI 编排环境，用自己的订阅并行驱动 Claude Code / Codex 等 CLI 代理",
        desc: "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.",
        note: "Orca 的技术底座是 Electron 桌面端 + 内嵌终端 + Git worktree 隔离，为每个 CLI 代理分配独立工作区，互不污染；编排层是一套带状态的任务系统（等待、就绪、已分配、完成、失败、被阻塞），配合代理间消息与「decision gate」人工决策节点，worker 最多可再嵌套四层。它解决的痛点很具体：过去同时跑 Claude Code 和 Codex 只能在多个终端标签里切分支、互相踩踏，且电脑合盖就中断。本周热度爆棚的导火索是 AI 编码代理订阅全面普及，「一人多代理」从脚本 hack 变成刚需形态，官方每天发版四个以上也把这波注意力持续放大。",
        who: "同时使用多个 AI 编码代理、需要并行处理多分支任务的中高级开发者、团队协作场景下的 Tech Lead",
        license: "MIT"
      },
      {
        rank: 2,
        repo: "obra/superpowers",
        lang: "Shell",
        stars: 333351,
        week: 5922,
        forks: 29891,
        type: "AI 编程",
        brief: "32 万星的 Agent 技能框架与软件开发方法论，强制走完需求澄清到评审的全流程",
        desc: "An agentic skills framework & software development methodology that works.",
        note: "Superpowers 不是运行时，而是一堆纯 Markdown 技能加一条 session-start hook 注入的初始指令，靠意图识别自动触发技能：brainstorming 先问清需求 → using-git-worktrees 隔离工作区 → writing-plans 拆成 2-5 分钟的碎任务 → subagent-driven-development 派发全新 subagent 并做两阶段审查（先规格符合性、再代码质量）。它治的是 AI 写代码的黑盒病——一句「写个登录功能」甩出去，模型立刻吐代码，需求澄清、设计评审与系统化测试全被跳过。本周热度延续其长期霸榜势头，32.7 万星与近 3 万 fork 印证它是覆盖 harness 最广的技能框架，社区实测共识是它比同类框架更愿意做前置推理。",
        who: "希望 AI 输出可预测、有测试保障的开发者、想把团队工程规范沉淀给 Agent 的技术 Leader",
        license: "MIT"
      },
      {
        rank: 3,
        repo: "cathrynlavery/diagram-design",
        lang: "HTML",
        stars: 79569,
        week: 4816,
        forks: 5585,
        type: "实用工具",
        brief: "把排版审美写成硬规则，45 种图表一键产出编辑级自包含 HTML",
        desc: "Editorial diagram design for Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, and Pi. 54 diagram types. Self-contained HTML + SVG. No shadows. No Mermaid slop.",
        note: "Diagram Design 的技术原理是把「排版审美」翻译成一堆 Agent 能照做的硬规则：1px 细线、无阴影、圆角不超过 10px、所有坐标与间距须被 4 整除、强调色只留给读者第一眼该看的一两处、信息密度目标定在 4/10「宁少勿多」。它覆盖 45 种图表乘 3 种风格，还能读网址在约 60 秒内抓取品牌色与字体套用到图上，也能导入存量 Mermaid / draw.io 图重绘。痛点是模型虽能读懂流程和依赖，输出却连线重叠、文字过密、千篇一律圆角框，交汇报还得回 Figma 重排。本周冲顶靠的是「设计师不会讨厌的编辑级图表」这句精准定位——它不重建绘图工具，只给 AI 补一层审美。",
        who: "天天要给技术文档、方案汇报配图的开发者、受够了 AI 出图「塑料感」的设计敏感型工程师",
        license: "MIT"
      },
      {
        rank: 4,
        repo: "VoltAgent/awesome-design-md",
        lang: "N/A",
        stars: 134854,
        week: 4625,
        forks: 14833,
        type: "实用工具",
        brief: "各品牌设计系统的 DESIGN.md 合集，丢进项目根目录 AI 就能生成同款 UI",
        desc: "A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.",
        note: "DESIGN.md 概念最早由 Google Stitch 团队提出，核心是用纯 Markdown 承载整套设计系统——不需要 Figma 导出、不需要 JSON schema、不需要任何额外工具链，因为 Markdown 是 LLM 读得最顺的格式。仓库里每个站点提供 DESIGN.md、preview.html 与暗色版预览，DESIGN.md 固定九章：视觉氛围、语义化配色（含 hex 与角色）、字体层级表、组件状态样式、栅格与留白原则、层次阴影体系、Do/Don't 禁区、响应式断点与触控目标、Agent 提示词指南。它解决的是「AI 生成的界面能用但没质感」，过去只能反复贴图反复提示词。本周热度延续十天近五万星的神话，团队自称其为「设计知识的分发基础设施」。",
        who: "做 Vibe Coding、想快速复刻成熟产品视觉的独立开发者、需要统一团队视觉语言的 Web 团队",
        license: "MIT"
      },
      {
        rank: 5,
        repo: "zhouxiaoka/autoclip",
        lang: "Python",
        stars: 22358,
        week: 4478,
        forks: 3109,
        type: "AI/ML 工具",
        brief: "开源 OpusClip 替代品，本地 AI 切片 + MCP 服务器，零订阅费",
        desc: "AutoClip｜The open-source OpusClip alternative — local-first AI clipping & MCP server, zero subscriptions. 一个链接，一键出片。",
        note: "AutoClip 走的是「不自研视频理解模型，只借力现成 LLM」的务实路线：ffmpeg 抽音频 → Whisper / SenseVoice 本地转写 → LLM（通义千问 API 或 Ollama 本地模型）只负责「哪段精彩」的语义判断 → 自动生成字幕、封面、9:16 裁切与发布文案。渲染全在本机完成，原片不出本地，云端只收到字幕文本或采样帧；同时提供桌面端（Tauri + React）、CLI、16 个 MCP 工具和 Docker compose 三条安装路线。它对标的是月费 $19 起、原片必须上传云端的 OpusClip 类 SaaS，对内容创作者和小团队是零订阅的替代方案。本周热度爆发在中文创作者圈，「开源替代订阅制 + 抖音/小红书/B站原生适配」的组合正中痛点。",
        who: "播客主、访谈与课程 UP 主、追求内容不外传的保密团队、需要 Agent 自动调用剪片能力的自动化开发者",
        license: "MIT"
      },
      {
        rank: 6,
        repo: "mvanhorn/last30days-skill",
        lang: "Python",
        stars: 81076,
        week: 4425,
        forks: 7530,
        type: "AI/ML 工具",
        brief: "十余社交平台并行调研技能，按真实人类参与度排序社区共识",
        desc: "The #1 agentic social search engine. AI agent skill that researches any topic across Reddit, X, YouTube, TikTok, HN, Polymarket & 15+ sources.",
        note: "技术栈是 Python 3.12 + yt-dlp + 内置 Node Bird 客户端（抓 X）+ ScrapeCreators API，并行搜 Reddit、X、YouTube、TikTok、HN、Polymarket、GitHub、Bluesky 等十余源。v3 引擎的关键升级是「预研究」：搜索前先做实体双向映射（人→公司、产品→创始人、名字→GitHub 仓库），再按 upvotes / likes / views / 赔率等真实人类参与度信号打分排序，最后用实体识别做跨源故事聚类去重。它治的痛点是自媒体与研究员要在七八个平台来回切换搜关键词翻评论，收集了一堆信息却分不清真实共识与 SEO 噪音——「Google 排序编辑推荐，last30days 排序人民投票」这句话被广泛引用。本周热度说明 LLM 应用正从「搜答案」转向「做调研」这一刚性需求。",
        who: "需要竞品与技术选型调研的开发者、做内容选题与舆情监控的自媒体、依赖社区共识做决策的产品经理",
        license: "MIT"
      },
      {
        rank: 7,
        repo: "mjmirza/app-store-compliance",
        lang: "Shell",
        stars: 11246,
        week: 3008,
        forks: 956,
        type: "安全",
        brief: "128 条拒审规则结构化知识库 + 提交前钩子，把「被拒」变成可拦截的失败模式",
        desc: "Avoid common App Store and Google Play rejections. Open playbook and pre-submission guard with 128 documented rejection patterns and fixes, privacy manifest and Data safety checks, 117 tracked deadlines (EU AI Act, DSA, COPPA, age laws), and a skill for AI coding agents.",
        note: "它的技术原理是把合规知识「编译」成三种可执行形态：一份拒审模式分类学（结构化 JSON 规则，每条带 guideline 编号与修复方案，而非散文式 FAQ）、隐私清单与 Data safety 检查器、以及一条 PreToolUse 钩子——在 fastlane deliver / altool / bundleRelease 执行前扫描，发现 CRITICAL 风险直接阻断并指名修复办法，同时用 .app-review-readiness.json 明确划清自动扫描与人工核验的边界。痛点极其具体：约四分之一的 App Store 提交被拒、Play 在 2025 年拦截超 175 万次，而静态 Wiki 清单与代码脱节、不会在上传那一刻触发、规则过期反而制造虚假安全感。本周热度源于 AI 一下午糊出的 App 大量撞上从未听说过的 Privacy Manifest 与 AI Provider 同意弹窗新规。",
        who: "iOS / Android / Flutter / React Native 开发者、频繁发版被拒审拖累节奏的移动团队、想把合规规范沉淀为 Agent Skill 的工程团队",
        license: "MIT"
      },
      {
        rank: 8,
        repo: "google-labs-code/stitch-skills",
        lang: "TypeScript",
        stars: 16724,
        week: 2930,
        forks: 1921,
        type: "AI 编程",
        brief: "Google Labs 开源的 Agent Skills 库，沿用 Anthropic 开放标准打通用户技能生态",
        desc: "A library of Agent Skills designed to work with the Stitch MCP server. Each skill follows the Agent Skills open standard, for compatibility with coding agents such as Antigravity, Gemini CLI, Claude Code, Cursor.",
        note: "每个 Skill 严格遵循 Agent Skills 开放标准的四件套结构：SKILL.md 是「任务总控」（何时做、用哪个工具、做完检查什么）、scripts/ 是可执行校验与网络脚本、resources/ 是检查清单与风格指南知识库、examples/ 是语法正确的黄金范式；整体分 stitch-design（生成设计、管理设计系统、抽取 DESIGN.md 与静态 HTML）、stitch-build（React / React Native / Vite 仪表盘 / Remotion / shadcn-ui 代码产出）、stitch-utilities 三个插件，靠 Stitch MCP 打通「一句话出图 → 落地成代码」的管线。它解决的痛点是 Stitch 能生成界面但产物留在网页上、还得手动把 HTML 搬进项目。本周热度更耐人寻味：Google Labs 自己开源却直接沿用了 Anthropic 制定的技能格式，这件事本身比技能内容更受关注。",
        who: "用 Claude Code / Cursor / Gemini CLI 做前端开发的工程师、希望一句话生成多页网站并同步产出 React 组件的独立开发者",
        license: "Apache-2.0"
      },
      {
        rank: 9,
        repo: "p-e-w/heretic",
        lang: "Python",
        stars: 45722,
        week: 2158,
        forks: 8753,
        type: "安全",
        brief: "一条命令自动移除开源模型安全对齐，KL 散度损伤比手工方案低 6.5 倍",
        desc: "Training-free language model modification: Remove censorship, suppress slop, reduce sycophancy, and more",
        note: "Heretic 实现了参数化的定向消融（directional ablation）：对每个 Transformer 层的 attention out-projection 与 MLP down-projection 权重矩阵，用一组「有害」与「无害」提示的首 token 残差做差均值得到拒绝方向，再与这些矩阵正交化以抑制该方向的表达；关键创新是用 Optuna 的 TPE 优化器自动搜索消融参数，同时最小化拒答数与对原模型的 KL 散度，从而无需理解 Transformer 内部结构也能拿到高质量结果。它对比手工 abliteration 的优势很实在：Gemma-3-12B 上 KL 散度仅 0.16，而手工方案在 0.45 到 1.04 之间，能力损伤少 6.5 倍。本周热度延续是因为社区已借此产出数千个衍生模型、累计上千万次下载——它把一门手艺活压缩成一条命令，同时也把「AI 安全护栏该不该存在」的争议推到了台前。",
        who: "本地部署开放权重模型的研究者、需要模型不带安全对齐做特定任务的技术人员、关注模型对齐机制的研究者",
        license: "AGPL-3.0"
      },
      {
        rank: 10,
        repo: "thesysdev/openui",
        lang: "TypeScript",
        stars: 18246,
        week: 2111,
        forks: 1341,
        type: "开发框架",
        brief: "生成式 UI 开放标准，OpenUI Lang 流式 DSL 比 JSON 少用 67% token",
        desc: "The Open Standard for Generative UI",
        note: "OpenUI 的核心是 OpenUI Lang——一种面向流式设计的紧凑 DSL，不是 JSON，每行定义一个组件（如 root = Stack([header, chart])），因此可以在模型还在吐 token 时就开始渲染界面；官方基准中 46 个界面上平均每屏 1,362 输出 token，比 json-render 少 58%、比 A2UI 少 52%，整体渲染速度最高 3 倍。架构上组件库反向生成系统提示词（你的组件即模型的语法边界），渲染层覆盖 React / Vue / Svelte / React Native / Angular，可直接对接 shadcn/ui、MUI、Ant Design 等自有设计系统。它解决的是生成式 UI 此前被 JSON 绑架的痛点——token 昂贵且必须等全部生成完才能渲染。本周热度折射出 AI 应用的形态转变：从聊天框走向完整仪表盘、表单与应用页，而「开放标准」的叙事天然吸引生态。",
        who: "构建 AI 原生应用的后端与全栈开发者、希望让模型直出可交互组件树而非文本的团队、关注 token 成本与流式体验的工程师",
        license: "MIT"
      }
    ]
  }
];
