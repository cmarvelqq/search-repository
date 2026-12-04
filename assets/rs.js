/* ============================================================
 * 资源分享 — 数据文件（大类 > 小类 > 期刊名 三级结构）
 * ============================================================
 * 结构：window.RS_DATA = [ { 小类名, 期刊: [ ... ] } ]
 * 现在只有一个小类「期刊杂志」，下设 Lingerie Plus / Vogue 两本期刊。
 *
 * 以后加期刊：在某个小类的 jrnls 数组里加一个对象：
 *   id      : 唯一英文编号（详情页 ?id= 用）
 *   name    : 期刊显示名
 *   date    : 日期 YYYY-MM-DD
 *   desc    : 详细介绍正文，\n 换行
 *   specs   : 规格标签数组
 *   images  : 图片路径数组（相对网站根目录，如 assets/images/vogue/xxx.png）
 *   adult   : 选填，true 时列表页封面加毛玻璃遮罩 +「🔞 点击查看」，详情页正常显示
 *   pans    : 网盘链接数组 [{ name, url, code }]
 * 加小类：在最外层数组再加一个对象 { name:"小类名", jrnls:[...] }
 * ============================================================ */

window.RS_DATA = [
  {
    name: "期刊杂志",
    jrnls: [
      // ---------- Lingerie Plus：2026-12-03 补齐图片与网盘 ----------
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

      // ---------- vogue：按 H 盘 yuutoo 网站内图片生成 ----------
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
  }
];
