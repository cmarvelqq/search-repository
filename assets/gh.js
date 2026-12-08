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
