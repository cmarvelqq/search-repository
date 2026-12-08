/* ============================================================
 * 影视分享 — 资源数据文件
 * ============================================================
 * 以后要新增一条资源，就往下按格式加一个对象即可：
 * 列表页(yingshi.html) 和 详情页(ys-detail.html) 会自动生成，不用改 HTML。
 *
 * 字段说明：
 *   id      : 唯一编号（英文/数字，别重复），详情页链接用 ?id=这个值
 *   title   : 资源标题（列表和详情页显示）
 *   cat     : 所属分类，必须是下面这 5 个之一：
 *             网盘资源 / 磁力搜索 / 影视剧集 / 纪录片 / 影视工具
 *   date    : 日期，格式 YYYY-MM-DD
 *   intro   : 一句话简介（列表页标题下方 / 详情页开头）
 *   desc    : 详细正文介绍，支持 \n 换行（详情页正文区）
 *   specs   : 规格参数数组，如 ["1080P","中文字幕","22.0GB"]（详情页信息栏）
 *   poster  : 主图（海报）路径，如 "assets/images/ys/xxx/1.jpg"，留空 "" 表示无主图
 *   images  : 附图（剧照/截图）数组，如 ["assets/images/ys/xxx/2.jpg", ...]，可为 []
 *   pans    : 网盘链接数组，每项 { name:"夸克网盘", url:"https://...", code:"提取码" }
 *             code 留空字符串 "" 表示无提取码；数组为 [] 表示链接待补
 * ============================================================ */

window.YS_RESOURCES = [
  // ---------- 卡西莫多：巴黎灵魂 (2026) ----------
  {
    id: "quasimodo-2026",
    title: "卡西莫多：巴黎灵魂 / The Hunchback Soul of Paris (2026)",
    cat: "影视剧集",
    date: "2026-12-08",
    intro: "改编自雨果《巴黎圣母院》人物原型，驼背石匠卡西莫多在1830年七月革命前夕的巴黎乱世中追猎与救赎的悲剧史诗。",
    desc: "◎译　　名　卡西莫多：巴黎灵魂/驼背敲钟人：巴黎灵魂\n◎片　　名　The Hunchback Soul of Paris\n◎年　　代　2026\n◎国　　家　法国\n◎类　　别　动作\n◎语　　言　法语\n◎字　　幕　中文字幕\n◎IMDb评分　6.1/10 from 1,015 users\n◎IMDb链接　https://www.imdb.com/title/tt37267166/\n◎文件格式　X264 + AC3\n◎视频尺寸　1920 x 804\n◎文件大小　1 DVD\n◎片　　长　106 Mins\n◎导　　演　让-弗朗索瓦·雷切 Jean-Francois Richet\n◎主　　演　文森特·卡索 Vincent Cassel\n　　　　　　卡里姆·莱克路 Karim Leklou\n　　　　　　达芙妮·帕塔基亚 Daphne Patakia\n　　　　　　Benjamin Voisin\n　　　　　　Noemie Lvovsky\n　　　　　　Sebastien Pouderoux\n　　　　　　Alexis Rosenstiehl\n　　　　　　Eli Nachmani\n　　　　　　Jérome Pouly\n　　　　　　David Mora\n　　　　　　Alexandre Poole\n　　　　　　Julie Nicola\n\n◎简　　介\n\n改编自维克多·雨果《巴黎圣母院》的人物原型，故事设定在1830年七月革命前夕的巴黎。霍乱疫情肆虐全城，社会动荡暗流涌动。驼背石匠卡西莫多因外形被民众视为怪物，更被当局盯上当作医学实验对象。为了保护少女阿涅斯，他被卷入巴黎的起义浪潮，在乱世的追猎与救赎中，书写了一段不为人知的悲剧史诗。",
    specs: ["1080P (1920×804)", "法语 中文字幕", "X264 + AC3", "106 Mins", "1 DVD"],
    poster: "assets/images/ys/quasimodo/1.jpg",
    images: [
      "assets/images/ys/quasimodo/2.jpg",
      "assets/images/ys/quasimodo/3.jpg",
      "assets/images/ys/quasimodo/4.jpg",
      "assets/images/ys/quasimodo/5.jpg",
      "assets/images/ys/quasimodo/6.jpg",
      "assets/images/ys/quasimodo/7.jpg",
      "assets/images/ys/quasimodo/8.jpg"
    ],
    pans: []
  }
];

window.YS_CATS = ["网盘资源", "磁力搜索", "影视剧集", "纪录片", "影视工具"];
