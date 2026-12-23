/* ============================================================
 * 资源分享 — 数据文件（树形结构：大类 > 刊名 > 子刊/地区 > 期数 …）
 * ============================================================
 * window.RS_DATA = [ 大类节点, ... ]
 *
 * 节点规则（res.html / res-detail.html 都会递归渲染，层级不限）：
 *   · 带 id 的节点 = 一个可点开的条目（一期杂志 / 一本书），渲染成卡片
 *   · 不带 id 的节点 = 分组（大类 / 刊名 / 子刊），用 children 装下级节点：
 *       { name: "分组名", children: [ ... ] }
 *     （分组节点用 children；不再用旧的 jrnls 字段）
 *
 * 当前结构：
 *   期刊杂志
 *     ├─ Lingerie Plus → 条目 lingerie-plus / 2026年12月号 lingerie-plus-2612
 *     ├─ Vogue         → 条目 vogue
 *     ├─ FHM
 *     │    ├─ FHM Sweden      → 2026年11月号 fhm-sweden-2611 / 2026年12月号 fhm-sweden-2612
 *     │    └─ FHM New Zealand → 2026年12月号 fhm-newzealand-2612
 *     ├─ Asian Photography   → 2026年12月号 asian-photography-2612
 *     └─ Prestige
 *          └─ Prestige Thailand → 2026年12月号 prestige-thailand-2612
 *   书籍分享
 *     └─ 条目 luodalun-tcm-family-health
 *   GitHub 周榜为 res.html 中的静态入口，与上面两类并列展示。
 *
 * 条目（期/书）字段：
 *   id      : 唯一英文编号（详情页 ?id= 用），期刊按期：<刊名小写>-YYMM
 *   name    : 完整显示名（详情页 h1 用），如 "FHM Sweden 2026年11月号"
 *   short   : 选填，卡片上的短名；缺省用 name。放在刊名分组下时写期号即可，如 "2026年11月号"
 *   date    : 日期 YYYY-MM-DD（期刊用刊期月 01 日）
 *   desc    : 详细介绍正文，\n 换行
 *   specs   : 规格标签数组
 *   images  : 图片路径数组（相对网站根目录，如 assets/images/fhm/xxx.jpg）
 *   adult   : 选填，true 时列表页封面加毛玻璃遮罩 +「🔞 点击查看」，详情页正常显示
 *   pans    : 网盘链接数组 [{ name, url, code }]，code 留空 "" 表示无提取码
 *
 * 加新刊：在「期刊杂志」的 children 里加分组 { name:"刊名", children:[...] }；
 * 加新地区（如 FHM UK）：在 FHM.children 里再加一个 { name:"FHM UK", children:[...] }；
 * 加新一期：在对应地区/刊的 children 里按格式再加一个条目对象。
 * 旧链接兼容：res-detail.html 的 ALIAS 表可把旧 id 指到新条目。
 * ============================================================ */

window.RS_DATA = [
  {
    name: "期刊杂志",
    children: [
      // ---------- 刊：Lingerie Plus（2026-12-03 补齐图片与网盘） ----------
      {
        name: "Lingerie Plus",
        children: [
          {
            id: "lingerie-plus",
            name: "Lingerie Plus",
            date: "2026-12-03",
            desc: "《Lingerie Plus》内衣时尚写真杂志，由 Universe 137 Studios 出品，主编 Edward Lee。\n本期收录 Lizzy Acosta、Janey Jones、Roxane Jefers、Fiona Frost、Talon Tastrophe、Beauty Joy、Jessa Brianne 等多位模特的内衣写真，两组跨页图另附编辑部、摄影与设计团队名单。\n\n图片为杂志内页扫描，适合收藏与拍摄参考。内容含成人向写真，未满 18 岁请勿浏览。",
            specs: ["内衣时尚", "2 张图片", "高清扫描"],
            images: [
              "assets/images/lingerie/2026-11-18_160832.jpg",
              "assets/images/lingerie/2026-11-18_160844.jpg"
            ],
            adult: true,
            pans: [
              { name: "夸克网盘", url: "https://pan.quark.cn/s/55b152b62d42", code: "" }
            ]
          },
          {
            id: "lingerie-plus-2612",
            name: "Lingerie Plus 2026年12月号",
            short: "2026年12月号",
            date: "2026-12-01",
            desc: "《Lingerie Plus》内衣时尚写真杂志 2026 年 12 月号（DECEMBER 2026），高清封面图 1 张。\n\n图片为杂志封面电子版，适合收藏与拍摄参考。内容含成人向写真，未满 18 岁请勿浏览。网盘内为 12 月号整刊 zip（2612Lingerie_Plus_-_December_2026.zip，内含整刊 PDF）。",
            specs: ["内衣时尚", "2026年12月号", "1 张图片", "高清封面"],
            images: [
              "assets/images/lingerie/LINGERIE-PLUS-2612-1.jpg"
            ],
            adult: true,
            pans: [
              { name: "夸克网盘（整刊 zip · 2612Lingerie_Plus_-_December_2026.zip）", url: "https://pan.quark.cn/s/7fd20d2fba35", code: "" }
            ]
          }
        ]
      },

      // ---------- 刊：Vogue（按 H 盘 yuutoo 网站内图片生成） ----------
      {
        name: "Vogue",
        children: [
          {
            id: "vogue",
            name: "Vogue",
            date: "2026-11-28",
            desc: "VOGUE 时尚杂志大片合集，含封面与内页跨页图。\n收录 VOGUE AUSTRALIA 封面（Margot Robbie & Jacob Elordi）、CHANEL 专题等多组时尚摄影，高清图片，适合收藏与赏析。\n\n图片共 9 张，均来自 yuutoo 网站截图整理。",
            specs: ["时尚杂志", "9 张图片", "高清"],
            images: [
              "assets/images/vogue/2026-11-28_103900.png",
              "assets/images/vogue/2026-11-28_103926.png",
              "assets/images/vogue/2026-11-28_104047.png",
              "assets/images/vogue/2026-11-28_104112.png",
              "assets/images/vogue/2026-11-28_104256.png",
              "assets/images/vogue/2026-11-28_104323.png",
              "assets/images/vogue/2026-11-28_104342.png",
              "assets/images/vogue/2026-11-28_104433.png",
              "assets/images/vogue/2026-11-28_104451.png"
            ],
            pans: [
              { name: "夸克网盘", url: "https://pan.quark.cn/s/c46cc638a190", code: "" }
            ]
          }
        ]
      },

      // ---------- 刊：FHM（地区子刊：FHM Sweden；2026-12-15 按 H 盘 yuutoo 网站/FHM/Sweden 素材新增） ----------
      // 图片命名 assets/images/fhm/FHM-SWEDEN-YYMM-N.jpg；以后加英国版等就在 FHM.children 里再加 { name:"FHM UK", children:[...] }
      {
        name: "FHM",
        children: [
          {
            name: "FHM Sweden",
            children: [
              {
                id: "fhm-sweden-2611",
                name: "FHM Sweden 2026年11月号",
                short: "2026年11月号",
                date: "2026-11-01",
                desc: "《FHM Sweden》瑞典版男士生活杂志 2026 年 11 月号（NOVEMBER 2026），跨页高清图 2 张。\n\n酒红色运动内衣家居造型：大理石台面与单人沙发两组，暖调室内光线下的日常感写真；另收录模特 Hannah Nicole 的佛罗里达 Sunny Isles 海滨度假大片，米色钩针露肩上衣造型，摄影 Chris Rankin，制作 Karl Notagree，执行制片 Paul Heyman。\n\n图片为杂志跨页电子版，含内衣写真与成人向内容，未满 18 岁请勿浏览。网盘内为 11 月号整刊 zip（FHM_Sweden_-_November_2026.zip）。",
                specs: ["男士杂志", "2026年11月号", "2 张图片", "高清跨页"],
                images: [
                  "assets/images/fhm/FHM-SWEDEN-2611-1.jpg",
                  "assets/images/fhm/FHM-SWEDEN-2611-2.jpg"
                ],
                adult: true,
                pans: [
                  { name: "夸克网盘（整刊 zip · FHM_Sweden_-_November_2026.zip）", url: "https://pan.quark.cn/s/1462b5b5d7e7", code: "" }
                ]
              },
              {
                id: "fhm-sweden-2612",
                name: "FHM Sweden 2026年12月号",
                short: "2026年12月号",
                date: "2026-12-01",
                desc: "《FHM Sweden》瑞典版男士生活杂志 2026 年 12 月号（DECEMBER 2026），跨页高清图 2 张。\n\n封面人物 Vinnie Ferrari，封面专题「FUTURE OF FAME：AI Influencers Are Coming for 2027」「ASK VINNIE：真问题·直球回答·零糖衣」「BEST OF GAMING：终极选购指南」；内页为红裙时装大片与蕾丝内衣专题（黑色与白色两套造型）。\n\n图片为杂志跨页电子版，含内衣写真与成人向内容，未满 18 岁请勿浏览。网盘内为 12 月号整刊 zip（FHM_Sweden_-_December_2026.zip）。",
                specs: ["男士杂志", "2026年12月号", "2 张图片", "高清跨页"],
                images: [
                  "assets/images/fhm/FHM-SWEDEN-2612-1.jpg",
                  "assets/images/fhm/FHM-SWEDEN-2612-2.jpg"
                ],
                adult: true,
                pans: [
                  { name: "夸克网盘（整刊 zip · FHM_Sweden_-_December_2026.zip）", url: "https://pan.quark.cn/s/5cc3ac11ffb8", code: "" }
                ]
              }
            ]
          },
          {
            name: "FHM New Zealand",
            children: [
              {
                id: "fhm-newzealand-2612",
                name: "FHM New Zealand 2026年12月号",
                short: "2026年12月号",
                date: "2026-12-01",
                desc: "《FHM New Zealand》新西兰版男士生活杂志 2026 年 12 月号（DECEMBER 2026），跨页高清图 1 张（P82–83）。\n\n左页人物专访「Niquita」：黑色蕾丝内衣与漆皮长靴两组造型，配「STATUS UPDATE」档案——Niquita Sparks，26 岁，澳大利亚墨尔本，标签「Feminine · features · intuitive · realistic · mischievous」，以及关于感情观、最欣赏异性的什么、自己的人生哲学等问答。\n\n右页「WANT TO JOIN FHM ESCAPES?」FHM Escapes 主题群像：多位模特红、紫、黑三色内衣造型，背景为书房与画框楼梯，附报名方式（fhmescapes.com / Instagram @fhm_au）。\n\n图片为杂志跨页电子版，含内衣写真与成人向内容，未满 18 岁请勿浏览。网盘内为 12 月号整刊 zip（FHM_New_Zealand_-_December_2026.zip）。",
                specs: ["男士杂志", "2026年12月号", "1 张图片", "高清跨页"],
                images: [
                  "assets/images/fhm/FHM-NEWZEALAND-2612-1.jpg"
                ],
                adult: true,
                pans: [
                  { name: "夸克网盘（整刊 zip · FHM_New_Zealand_-_December_2026.zip）", url: "https://pan.quark.cn/s/76b40c7556b8", code: "" }
                ]
              }
            ]
          }
        ]
      },

      // ---------- 刊：Asian Photography（2026-12-21 按 H 盘 yuutoo 网站/Magazine/Aisan Photography/2612 素材新增） ----------
      // 图片命名 assets/images/asian-photography/ASIAN-PHOTOGRAPHY-YYMM-N.jpg
      {
        name: "Asian Photography",
        children: [
          {
            id: "asian-photography-2612",
            name: "Asian Photography 2026年12月号",
            short: "2026年12月号",
            date: "2026-12-01",
            desc: "《Asian Photography》亚洲摄影杂志 2026 年 12 月号（DECEMBER 2026，Vol. 38 · No. 12），封面+跨页高清图 2 张。\n\n本期封面人物 Sarang Gupta，以「HONESTY OVER POLISH」为题的 Pro-Profile 专访，封面造型采用红色雕塑感服装与宽檐帽，在暖红影调中呈现时装与影像的结合；AP Pro Profile 另一篇「THE NTH FRAME」聚焦时装摄影师 Mattia Holm——生于意大利撒丁岛、工作于欧洲、西亚与纽约，为 Numéro、Vogue 等刊物拍摄时装大片，擅长在画面中表现流动感与动作调度，跨页大图为三位模特身着垂坠粉色流苏服装的群像。\n\n本期专题还包括：Tips & Techs「THE FASHION LIGHTING PLAYBOOK」（时装布光手册）、「BREAK THE RULES: UNCONVENTIONAL PERSPECTIVES IN FASHION」（打破常规的时装视角）、「THE FUTURE OF FASHION IMAGERY: EVERYTHING BETWEEN THE LENS AND THE DIGITAL」（镜头与数字之间的时装影像未来），以及 POCO X8 Pro 对比 Redmi Note 17 Pro Max 5G、vivo X500 Pro Max 等新机评测。\n\n图片为杂志封面与内页跨页扫描，适合摄影与时尚爱好者收藏参考。网盘内为 12 月号整刊 zip（Asian_Photography_-_December_2026.zip，内含整刊 PDF）。",
            specs: ["摄影杂志", "2026年12月号", "2 张图片", "封面+跨页"],
            images: [
              "assets/images/asian-photography/ASIAN-PHOTOGRAPHY-2612-1.jpg",
              "assets/images/asian-photography/ASIAN-PHOTOGRAPHY-2612-2.jpg"
            ],
            pans: [
              { name: "夸克网盘（整刊 zip · Asian_Photography_-_December_2026.zip）", url: "https://pan.quark.cn/s/909e6692e5e9", code: "" }
            ]
          }
        ]
      },

      // ---------- 刊：Prestige（地区子刊：Prestige Thailand；2026-12-21 按 H 盘 yuutoo 网站/Magazine/Prestige/Prestige Thailand/2612 素材新增） ----------
      // 图片命名 assets/images/prestige/PRESTIGE-THAILAND-YYMM-N.jpg
      {
        name: "Prestige",
        children: [
          {
            name: "Prestige Thailand",
            children: [
              {
                id: "prestige-thailand-2612",
                name: "Prestige Thailand 2026年12月号",
                short: "2026年12月号",
                date: "2026-12-01",
                desc: "《Prestige Thailand》泰国版高端生活方式杂志 2026 年 12 月号（DECEMBER 2026），封面+内页跨页高清图 2 张。\n\n本期为「THE GIVING ISSUE」节日特辑，封面人物 Davika Hoorne，并收录 Patek Philippe Gondolo 女装腕表专题、奢华生活与时尚报道。\n\n图片为杂志封面与内页跨页电子版，适合时尚与生活方式爱好者收藏参考。网盘内为 12 月号整刊 zip（Prestige_Thailand_-_December_2026.zip，内含整刊 PDF）。",
                specs: ["时尚生活", "2026年12月号", "2 张图片", "封面+跨页"],
                images: [
                  "assets/images/prestige/PRESTIGE-THAILAND-2612-1.jpg",
                  "assets/images/prestige/PRESTIGE-THAILAND-2612-2.jpg"
                ],
                pans: [
                  { name: "夸克网盘（整刊 zip · Prestige_Thailand_-_December_2026.zip）", url: "https://pan.quark.cn/s/75cbe8ca822e", code: "" }
                ]
              }
            ]
          }
        ]
      },

      // ---------- 刊：Playbabes（Playbabes Plus 68/69 期 + Special Edition；2026-12-23 按 H 盘 yuutoo 网站/Magazine/Playbabes 新增） ----------
      // 图片 assets/images/playbabes/Playbabes-*.jpg；以后加期在 children 里续对象（id playbabes-plus-YYMM）
      {
        name: "Playbabes",
        children: [
          {
            id: "playbabes-plus-2606",
            name: "Playbabes Plus 第68期 2026年6月号",
            short: "Plus 第68期 · 2026年6月",
            date: "2026-06-01",
            desc: "《Playbabes Plus》美国成人写真杂志（Mancave Playbabes 出版）2026 年 6 月号（Vol.68），封面+目录跨页高清图 1 张。\n\n封面人物为当月 Playbabe Tyla，蓝白人体彩绘造型；封面预告 Michaela Christine、Taylor Daniels、Sam Holly、Chelsea、Jules Lexus、Britni 等本期模特。\n\n目录页（CONTENTS）：Jules Lexus（P06）、Chelsea（P16，白色披纱阳台人像）、Michaela Christine（P24）、Sam Holly（P34）、Britni（P44）、Taylor Daniels（P52，梳妆台镜前写真）、Tela（P64）。\n\n图片为杂志跨页电子版，含全裸与成人向内容，未满 18 岁请勿浏览。网盘内为本期整刊 zip（Playbabes_Plus_-_Issue_68_-_June_2026.zip）。",
            specs: ["男士杂志", "2026年6月号", "1 张图片", "高清跨页"],
            images: [
              "assets/images/playbabes/Playbabes-Plus-68-June-2026.jpg"
            ],
            adult: true,
            pans: [
              { name: "夸克网盘（整刊 zip · Playbabes_Plus_-_Issue_68_-_June_2026.zip）", url: "https://pan.quark.cn/s/926aa4c52394", code: "" }
            ]
          },
          {
            id: "playbabes-plus-2607",
            name: "Playbabes Plus 第69期 2026年7月号",
            short: "Plus 第69期 · 2026年7月",
            date: "2026-07-01",
            desc: "《Playbabes Plus》美国成人写真杂志 2026 年 7 月号（Issue 69），封面+封底跨页高清图 1 张。\n\n封面为沙滩椰青写真的当月 Playbabe Anna，封面配文 Michaela Isizzu、Anna Limon、Stormy Rose、Le Von Lux、Sammie 等；封底为 Mancave Playbabes 双人沙滩写真，并标注购买渠道 ZINIO / App Store / OnlyFans / Patreon。\n\n图片为杂志跨页电子版，含全裸与成人向内容，未满 18 岁请勿浏览。网盘内为本期整刊 zip（Playbabes_Plus_-_Issue_69_-_July_2026.zip）。",
            specs: ["男士杂志", "2026年7月号", "1 张图片", "高清跨页"],
            images: [
              "assets/images/playbabes/Playbabes-Plus-69-July-2026.jpg"
            ],
            adult: true,
            pans: []
          },
          {
            id: "playbabes-special-winter-2026",
            name: "Playbabes Special Edition Winter 2026",
            short: "Special Edition · Winter 2026",
            date: "2026-12-01",
            desc: "《Playbabes》冬季特别版（Lingerie Special Edition，封面标注 DEC 2026 · VOL 49）2026 冬季刊，封面+封底跨页高清图 1 张。\n\n封面人物为当月 Playbabe Lola Griener，红色短上衣配红色内衣与红色长袜，副标题「THE KIND OF GIRL YOU DON'T FIND TWICE IN ONE LIFETIME」；封面同时介绍 Kaeli Nicole、Alyssa Mei Liu、Tessa Mazin、Neesy Rizzo、Callie Jane、Cristina。\n\n封底为海滩阳光下的电子刊展示，并标注 ZINIO / App Store 等购买渠道。\n\n图片为杂志跨页电子版，含内衣写真与成人向内容，未满 18 岁请勿浏览。网盘内为本期整刊 zip（Playbabes_Special_Edition_-_Winter_2026.zip）。",
            specs: ["男士杂志", "冬季特别版", "1 张图片", "高清跨页"],
            images: [
              "assets/images/playbabes/Playbabes-Special-Winter-2026.jpg"
            ],
            adult: true,
            pans: [
              { name: "夸克网盘（整刊 zip · Playbabes_Special_Edition_-_Winter_2026.zip）", url: "https://pan.quark.cn/s/f8bd2c8b9999", code: "" }
            ]
          }
        ]
      }
    ]
  },

  {
    name: "书籍分享",
    children: [
      {
        id: "luodalun-tcm-family-health",
        name: "罗大伦教你用中医方法·呵护全家的身心健康（套装共10册）",
        date: "2026-12-09",
        desc: "《罗大伦教你用中医方法·呵护全家的身心健康》套装共 10 册。作者罗大伦长期研究儿童与成人的身心调理，把晦涩的中医道理讲成家长听得懂、用得上的日常方法。\n\n这套书最核心的一个提醒：孩子的不良情绪，往往是许多身体疾病的源头。现代人节奏快，家长的焦虑会在不知不觉中传递给孩子，造成肝气郁结、身体失调——这件事常被忽略，却是很多儿童问题的根源。\n\n全书从「孩子的病从何而来」出发，讲清孩子身体与情绪的内在联系，帮助家长看见问题背后的成因，在家庭日常里做出调整：不只是调理已出现的不适，更要建立一套适合全家的身心健康生活方式。\n\n适合人群：家长、关注中医养生的家庭、希望理解儿童身心关系的读者。共 10 册 PDF 电子版，附夸克网盘链接。",
        specs: ["中医养生", "套装10册", "儿童健康", "家庭常备", "PDF电子版"],
        images: [
          "assets/images/books/2026-12-09_luodalun-jiankang-10ce.jpg"
        ],
        pans: [
          { name: "夸克网盘", url: "https://pan.quark.cn/s/6302cee4b5a4", code: "CCka" }
        ]
      }
    ]
  }
];
