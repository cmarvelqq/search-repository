/* ============================================================
 * 交互逻辑 — 仿 web-note.cn
 * 1. 两级搜索：一级分组切换引擎列表；二级引擎决定搜索行为
 * 2. 站内模式筛选网站；外部模式带词跳转搜索引擎
 * 3. 侧栏分类锚点 + 滚动高亮 + 移动端抽屉
 * 4. 卡片：真实 favicon + 浏览量累计，点击带词直达
 * 5. 主题记忆（商务合作为独立页面 coop.html）
 * ============================================================ */

(function () {
  'use strict';

  var KEY = { theme: 'nav.theme', views: 'nav.views', hot: 'nav.hot2' };
  var GROUPS = window.GROUPS || [];
  var SITES = window.SITES || [];
  var SEARCH_GROUPS = window.SEARCH_GROUPS || [];

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };
  function load(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function safeParse(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }

  var state = {
    theme: load(KEY.theme, 'dark'),
    groupIdx: 0,
    engineId: null,
    views: safeParse(load(KEY.views, '{}'))
  };

  var kwInput = $('#kw');
  var clearBtn = $('#clearBtn');

  function groupName(g) { return typeof g === 'string' ? g : g.name; }
  function groupIcon(g) { return (typeof g === 'object' && g.icon) ? g.icon : '•'; }
  function allEngines() {
    return SEARCH_GROUPS.reduce(function (a, g) { return a.concat(g.engines || []); }, []);
  }
  function curEngine() {
    var list = allEngines();
    return list.filter(function (e) { return e.id === state.engineId; })[0] || list[0];
  }

  /* ---------- 浏览量 ---------- */
  function viewsOf(site) { return (site.views || 0) + (state.views[site.id] || 0); }
  function bumpView(id) {
    state.views[id] = (state.views[id] || 0) + 1;
    save(KEY.views, JSON.stringify(state.views));
  }

  /* ---------- 主题 ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var btn = $('#themeBtn');
    if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#16181d' : '#ffffff');
  }
  $('#themeBtn').addEventListener('click', function () {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    save(KEY.theme, state.theme);
    applyTheme(state.theme);
  });

  /* ---------- 侧栏 ---------- */
  /* ---------- 侧栏：按大区分组渲染 ---------- */
  function sideItemHtml(name, idx) {
    var g = GROUPS[idx];
    var cnt = SITES.filter(function (s) { return s.grp === name; }).length;
    return '<a class="side-item' + (idx === 0 ? ' active' : '') + '" href="#sec-' + idx +
           '" data-idx="' + idx + '">' +
             '<span class="ico">' + groupIcon(g) + '</span>' +
             '<span class="txt">' + name + '</span>' +
             '<span class="cnt">' + cnt + '</span>' +
           '</a>';
  }
  function renderSideNav() {
    var ZONES = window.ZONES || [];
    var idxOf = {};
    GROUPS.forEach(function (g, i) { idxOf[groupName(g)] = i; });
    var used = {};
    var html = '';
    if (ZONES.length) {
      ZONES.forEach(function (z) {
        var items = (z.items || []).filter(function (n) { return idxOf[n] !== undefined; });
        if (!items.length) return;
        html += '<div class="side-zone"><span class="side-zone-ico">' + (z.icon || '') + '</span>' +
                '<span class="side-zone-txt">' + esc(z.name) + '</span></div>';
        items.forEach(function (n) {
          html += sideItemHtml(n, idxOf[n]);
          used[n] = 1;
        });
      });
      GROUPS.forEach(function (g, i) {
        var n = groupName(g);
        if (!used[n]) html += sideItemHtml(n, i);
      });
    } else {
      GROUPS.forEach(function (g, i) { html += sideItemHtml(groupName(g), i); });
    }
    $('#sideNav').innerHTML = html;
  }
  function setActiveSide(idx) {
    $$('.side-item').forEach(function (a) {
      a.classList.toggle('active', Number(a.dataset.idx) === idx);
    });
  }
  function closeSidebar() { document.body.classList.add('side-hidden'); document.body.classList.remove('mask-on'); }
  function openSidebar() { document.body.classList.remove('side-hidden'); document.body.classList.add('mask-on'); }
  $('#menuBtn').addEventListener('click', openSidebar);
  $('#mask').addEventListener('click', closeSidebar);
  $('#sideNav').addEventListener('click', function (e) {
    if (e.target.closest('.side-item') && window.innerWidth <= 1000) closeSidebar();
  });

  /* ---------- 一级搜索分组 ---------- */
  function renderSearchTabs() {
    $('#searchTabs').innerHTML = SEARCH_GROUPS.map(function (g, i) {
      return '<button class="search-tab' + (i === state.groupIdx ? ' active' : '') +
             '" data-idx="' + i + '" type="button">' + g.name + '</button>';
    }).join('');
  }
  $('#searchTabs').addEventListener('click', function (e) {
    var btn = e.target.closest('.search-tab');
    if (!btn) return;
    state.groupIdx = Number(btn.dataset.idx);
    var engines = SEARCH_GROUPS[state.groupIdx].engines || [];
    state.engineId = engines.length ? engines[0].id : null;
    renderSearchTabs();
    renderEngines();
    syncPlaceholder();
    if (panel) hidePanel();
    if (curEngine() && curEngine().type === 'local') applyLocalFilter(kwInput.value.trim());
    else clearFilter();
  });

  /* ---------- 二级搜索引擎 ---------- */
  function renderEngines() {
    var engines = (SEARCH_GROUPS[state.groupIdx] || {}).engines || [];
    if (!engines.filter(function (e) { return e.id === state.engineId; }).length) {
      state.engineId = engines.length ? engines[0].id : null;
    }
    $('#engineList').innerHTML = engines.map(function (en) {
      return '<button class="engine-btn' + (en.id === state.engineId ? ' active' : '') +
             '" data-id="' + en.id + '" type="button">' + en.name + '</button>';
    }).join('');
  }
  $('#engineList').addEventListener('click', function (e) {
    var btn = e.target.closest('.engine-btn');
    if (!btn) return;
    state.engineId = btn.dataset.id;
    renderEngines();
    syncPlaceholder();
    if (panel) hidePanel();
    if (curEngine() && curEngine().type === 'local') applyLocalFilter(kwInput.value.trim());
    else clearFilter();
  });

  function syncPlaceholder() {
    var en = curEngine();
    if (!en) { kwInput.placeholder = '请输入关键词'; return; }
    kwInput.placeholder = en.type === 'local'
      ? '站内搜索：输入工具名即可，如 deepseek'
      : (en.name + ' 搜索：输入关键词');
  }

  /* ---------- 分区 + 卡片渲染 ---------- */
  function faviconURL(site) {
    // favicon 已在 sites.js 中统一存为 https://favicon.im/真实域名
    // 留空（原站无官网记录）则返回空，卡片渲染时直接显示 emoji 回退
    return site.favicon || '';
  }
  function esc(s) {
    return (s || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;')
                     .replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
  function renderSections() {
    $('#sections').innerHTML = GROUPS.map(function (g, idx) {
      var name = groupName(g);
      var list = SITES.filter(function (s) { return s.grp === name; });
      var subs0 = (typeof g === 'object' && g.subs) ? g.subs : [];
      var firstSub = subs0.length ? subs0[0].name : '';
      var cards = list.map(function (s) {
        // 默认只显示第一个子栏目，与高亮状态一致（原站 tab 行为）
        var hidden = firstSub && s.sub && s.sub !== firstSub ? ' sub-hide' : '';
        var fav = faviconURL(s);
        var iconHtml = fav
          ? '<img class="card-favicon" src="' + esc(fav) + '" alt="" loading="lazy">' +
            '<span class="card-icon-fallback" style="display:none">' + (s.icon || '🔗') + '</span>'
          : '<span class="card-icon-fallback">' + (s.icon || '🔗') + '</span>';
        return '<a class="card' + hidden + '" href="' + esc(s.href) + '" data-id="' + esc(s.id) +
               '" data-sub="' + esc(s.sub || '') +
               '" data-name="' + esc((s.name + ' ' + (s.desc || '')).toLowerCase()) + '"' +
               ' target="_blank" rel="noopener" title="' + esc(s.name) + '">' +
                 '<span class="card-icon">' + iconHtml + '</span>' +
                 '<span class="card-body">' +
                   '<span class="card-name">' + esc(s.name) + '</span>' +
                   '<span class="card-desc">' + esc(s.desc || '') + '</span>' +
                   '<span class="card-views"><span class="eye">◉</span><span class="vnum">' +
                     viewsOf(s).toLocaleString() + '</span></span>' +
                 '</span>' +
               '</a>';
      }).join('');
      // 子分类标签行：原站每个分类下有一排 tab
      var subs = (typeof g === 'object' && g.subs) ? g.subs : [];
      var subTabsHtml = subs.length
        ? '<div class="sub-tabs" data-grp="' + esc(name) + '">' +
            subs.map(function (sb, si) {
              var hasLocal = list.some(function (s) { return s.sub === sb.name; });
              return '<button class="sub-tab' + (si === 0 ? ' active' : '') + '" type="button"' +
                     ' data-sub="' + esc(sb.name) + '" data-url="' + esc(sb.url || '') + '"' +
                     ' data-local="' + (hasLocal ? '1' : '0') + '">' + esc(sb.name) + '</button>';
            }).join('') +
          '</div>'
        : '';
      return '<section class="section" id="sec-' + idx + '">' +
               '<div class="section-head">' +
                 '<span class="section-ico">' + groupIcon(g) + '</span>' +
                 '<span class="section-title">' + name + '</span>' +
                 '<span class="section-count">' + list.length + ' 个</span>' +
                 '<button class="section-more" type="button" aria-expanded="false">more+</button>' +
               '</div>' +
               subTabsHtml +
               '<div class="grid">' + cards + '</div>' +
             '</section>';
    }).join('');
  }

  /* ---------- 每个分区默认只显示前 2 排，more+ 展开 ---------- */
  function colCount(grid) {
    // 实测第一行卡片数量：暂时取消折叠，数 offsetTop 相同的卡片
    var cards = $$('.card', grid).filter(function (c) { return !c.classList.contains('sub-hide'); });
    if (!cards.length) return 1;
    var saved = cards.map(function (c) { return c.classList.contains('fold-hide'); });
    cards.forEach(function (c) { c.classList.remove('fold-hide'); });
    var firstTop = cards[0].offsetTop, n = 0;
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].offsetTop === firstTop) n++; else break;
    }
    cards.forEach(function (c, i) { if (saved[i]) c.classList.add('fold-hide'); });
    return n || 1;
  }
  function applyFold(sec) {
    if (!sec) return;
    var grid = sec.querySelector('.grid');
    var more = sec.querySelector('.section-more');
    if (!grid || !more) return;
    // 当前子栏目下可见的卡片（不含被 sub-hide 的）
    var visible = $$('.card', sec).filter(function (c) { return !c.classList.contains('sub-hide'); });
    var limit = colCount(grid) * 2;
    var expanded = sec.classList.contains('expanded');
    $$('.card', sec).forEach(function (c) {
      // 非当前子栏目卡片清掉折叠标记，避免切换后残留
      if (c.classList.contains('sub-hide')) { c.classList.remove('fold-hide'); return; }
      var idx = visible.indexOf(c);
      c.classList.toggle('fold-hide', !expanded && idx >= limit);
    });
    var canFold = visible.length > limit;
    more.style.display = canFold ? '' : 'none';
    more.textContent = expanded ? '收起 −' : 'more+';
    more.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  }
  function applyAllFolds() { $$('.section').forEach(applyFold); }

  /* 卡片点击：浏览量 +1，站内模式下带词跳转 */
  $('#sections').addEventListener('click', function (e) {
    var card = e.target.closest('.card');
    if (!card) return;
    e.preventDefault();
    var site = SITES.filter(function (s) { return s.id === card.dataset.id; })[0];
    if (!site) return;
    bumpView(site.id);
    var vEl = card.querySelector('.vnum');
    if (vEl) vEl.textContent = viewsOf(site).toLocaleString();
    // 站内专区入口（相对路径）同窗口跳转；外部站点新标签打开
    if (/^https?:/i.test(site.href || '')) window.open(site.href, '_blank', 'noopener');
    else if (site.href) window.location.href = site.href;
  });

  /* ---------- 子分类标签：悬停即切换 + 点击兜底 ----------
   * hover 有本地数据的标签：立即就地切换本分区卡片（无需点击）。
   * hover 无本地数据的标签：保持当前卡片不变，避免出现空白。
   * 点击有数据标签：同样就地切换；点击无数据标签：打开原站对应子栏目页。
   */
  function activateSub(tab) {
    var sec = tab.closest('.section');
    if (!sec) return;
    var sub = tab.dataset.sub;
    var cards = $$('.card', sec);
    // 互斥高亮 + 筛选本分区卡片
    $$('.sub-tab', sec).forEach(function (t) { t.classList.remove('active'); });
    tab.classList.add('active');
    cards.forEach(function (c) { c.classList.toggle('sub-hide', c.dataset.sub !== sub); });
    clearFilter(); // 与站内关键词筛选互不干扰
    applyFold(sec); // 切换子栏目后按现有列数重新折叠到前 2 排
  }

  // 悬停切换：鼠标移到有本地数据的标签上即切换卡片
  $('#sections').addEventListener('mouseover', function (e) {
    var tab = e.target.closest('.sub-tab');
    if (!tab || tab.dataset.local !== '1') return;
    if (tab.classList.contains('active')) return; // 已是当前，避免重复重绘
    activateSub(tab);
  });

  // 点击：有数据就地切换；无数据滚动到本分区
  $('#sections').addEventListener('click', function (e) {
    var tab = e.target.closest('.sub-tab');
    if (!tab) return;
    if (tab.dataset.local === '1') {
      activateSub(tab);
    } else if (tab.dataset.url) {
      if (tab.dataset.url.charAt(0) === '#') {
        var target = document.querySelector(tab.dataset.url);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        activateSubQuiet(tab);
      } else {
        window.open(tab.dataset.url, '_blank', 'noopener');
      }
    }
  });

  // 仅切换高亮，不筛选卡片（用于无本地数据的子栏目）
  function activateSubQuiet(tab) {
    var sec = tab.closest('.section');
    if (!sec) return;
    $$('.sub-tab', sec).forEach(function (t) { t.classList.remove('active'); });
    tab.classList.add('active');
  }

  /* more+ / 收起：展开或折叠本分区卡片 */
  $('#sections').addEventListener('click', function (e) {
    var more = e.target.closest('.section-more');
    if (!more) return;
    e.preventDefault();
    var sec = more.closest('.section');
    if (!sec) return;
    sec.classList.toggle('expanded');
    applyFold(sec);
  });

  /* 视口变化会改变 grid 列数，重算「2 排」阈值 */
  var foldTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(foldTimer);
    foldTimer = setTimeout(applyAllFolds, 180);
  }, { passive: true });

  /* ---------- 右侧浮动热门标签 ---------- */
  var HOT_MAX = 24;
  function renderHotTags() {
    var list = [];
    GROUPS.forEach(function (g, gi) {
      var name = groupName(g);
      (g.subs || []).forEach(function (sb) {
        var cnt = SITES.filter(function (s) { return s.grp === name && s.sub === sb.name; }).length;
        if (cnt > 0) list.push({ name: sb.name, cnt: cnt, gi: gi });
      });
    });
    list.sort(function (a, b) {
      return b.cnt - a.cnt || a.name.localeCompare(b.name, 'zh-Hans-CN');
    });
    list = list.slice(0, HOT_MAX);
    $('#hotList').innerHTML = list.map(function (t, i) {
      return '<button class="hot-tag' + (i < 5 ? ' c' + (i + 1) : '') + '" type="button"' +
             ' data-gi="' + t.gi + '" data-sub="' + esc(t.name) + '" title="' + esc(t.name) + '">' +
               '<span>' + esc(t.name) + '</span>' +
               '<span class="hot-cnt">(' + t.cnt + ')</span>' +
             '</button>';
    }).join('');
  }
  function goSub(gi, sub) {
    var sec = document.getElementById('sec-' + gi);
    if (!sec) return;
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var tab = $$('.sub-tab', sec).filter(function (t) { return t.dataset.sub === sub; })[0];
    if (!tab) return;
    setTimeout(function () {
      if (tab.dataset.local === '1') activateSub(tab);
      else activateSubQuiet(tab);
    }, 320);
  }
  $('#hotList').addEventListener('click', function (e) {
    var btn = e.target.closest('.hot-tag');
    if (!btn) return;
    goSub(Number(btn.dataset.gi), btn.dataset.sub);
  });
  function setHot(on) {
    document.body.classList.toggle('hot-off', !on);
    save(KEY.hot, on ? '1' : '0');
  }
  $('#hotClose').addEventListener('click', function () { setHot(false); });
  $('#hotOpen').addEventListener('click', function () { setHot(true); });

  /* ---------- 搜索 ---------- */
  var panel = $('#searchPanel');
  var spList = $('#spList');
  var spCount = $('#spCount');
  var spTitle = $('#spTitle');
  var MAX_RESULT = 40;
  var resultSites = [];   // 当前面板里的站点（与条目一一对应）
  var selIdx = -1;

  function syncClear() { clearBtn.classList.toggle('show', !!kwInput.value); }

  // 关键词高亮：先转义再包 <mark>，避免 XSS
  function highlight(text, key) {
    var safe = esc(text);
    if (!key) return safe;
    var safeKey = esc(key).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try { return safe.replace(new RegExp('(' + safeKey + ')', 'ig'), '<mark>$1</mark>'); }
    catch (e) { return safe; }
  }

  // 面板挂在 body 层，按搜索框的视口坐标定位在正下方
  function positionPanel() {
    if (!panel || panel.hidden) return;
    var r = kwInput.getBoundingClientRect();
    var maxW = Math.min(680, window.innerWidth - 32);
    var left = Math.max(16, Math.min(r.left + r.width / 2 - maxW / 2, window.innerWidth - maxW - 16));
    var top = r.bottom + 8;
    var bottomLimit = window.innerHeight - 16;
    panel.style.width = maxW + 'px';
    panel.style.left = left + 'px';
    // 下方空间不足时上移到搜索框上方
    if (top + Math.min(panel.offsetHeight, 420) > bottomLimit && r.top > panel.offsetHeight + 16) {
      top = r.top - panel.offsetHeight - 8;
    }
    panel.style.top = top + 'px';
  }
  function hidePanel() {
    if (!panel) return;
    panel.hidden = true;
    selIdx = -1;
    resultSites = [];
  }
  function setSel(idx) {
    var items = $$('.sp-item', spList);
    if (!items.length) return;
    selIdx = (idx + items.length) % items.length;
    items.forEach(function (el, i) { el.classList.toggle('sel', i === selIdx); });
    var cur = items[selIdx];
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }

  // 站内实时结果面板：名称命中优先，其次描述命中；最多 MAX_RESULT 条
  function renderPanel(q) {
    if (!panel) return;
    if (!q) { hidePanel(); return; }
    var en = curEngine();
    if (!en || en.type !== 'local') { hidePanel(); return; }

    var key = q.toLowerCase();
    var nameHit = [], descHit = [];
    var seen = {};   // 按 名称+网址 去重：同一站点跨分类只留一条
    SITES.forEach(function (s) {
      var n = (s.name || '').toLowerCase();
      var d = (s.desc || '').toLowerCase();
      var isName = n.indexOf(key) !== -1;
      var isDesc = !isName && d.indexOf(key) !== -1;
      if (!isName && !isDesc) return;
      var uniq = (s.name || '') + '|' + (s.href || '');
      if (seen[uniq]) return;
      seen[uniq] = 1;
      if (isName) nameHit.push(s); else descHit.push(s);
    });
    var all = nameHit.concat(descHit);
    resultSites = all.slice(0, MAX_RESULT);

    spTitle.textContent = '“' + q + '” 的站内结果';
    spCount.textContent = all.length
      ? '共 ' + all.length + ' 条' + (all.length > MAX_RESULT ? ' · 显示前 ' + MAX_RESULT : '')
      : '无匹配';

    if (!all.length) {
      spList.innerHTML = '<div class="sp-empty">没有找到与 “' + esc(q) + '” 相关的站点<br>' +
        '换个关键词，或点击上方「搜索 / 社区」用外部引擎查找</div>';
      panel.hidden = false;
      positionPanel();
      return;
    }

    // 面板接管呈现，清掉卡片的 hit/dim，避免背景一片灰
    clearFilter();
    spList.innerHTML = resultSites.map(function (s, i) {
      var fav = faviconURL(s);
      var ico = fav
        ? '<img src="' + esc(fav) + '" alt="" loading="lazy">'
        : (s.icon || '🔗');
      return '<a class="sp-item' + (i === 0 ? ' sel' : '') + '" href="' + esc(s.href) +
             '" data-i="' + i + '" target="_blank" rel="noopener" role="option">' +
               '<span class="sp-ico">' + ico + '</span>' +
               '<span class="sp-body">' +
                 '<span class="sp-name">' + highlight(s.name, q) + '</span>' +
                 '<span class="sp-desc">' + highlight(s.desc || '', q) + '</span>' +
               '</span>' +
               '<span class="sp-grp">' + esc(s.grp || '') + '</span>' +
             '</a>';
    }).join('');
    selIdx = 0;
    panel.hidden = false;
    positionPanel();
  }

  function openResult(idx) {
    var s = resultSites[idx];
    if (!s) return;
    bumpView(s.id);
    if (/^https?:/i.test(s.href || '')) window.open(s.href, '_blank', 'noopener');
    else if (s.href) window.location.href = s.href;
  }

  if (panel) {
    spList.addEventListener('click', function (e) {
      var item = e.target.closest('.sp-item');
      if (!item) return;
      e.preventDefault();
      openResult(Number(item.dataset.i));
    });
    spList.addEventListener('mousemove', function (e) {
      var item = e.target.closest('.sp-item');
      if (!item) return;
      var i = Number(item.dataset.i);
      if (i !== selIdx) setSel(i);
    });
    $('#spClose').addEventListener('click', function () { hidePanel(); kwInput.focus(); });
    // 点击面板外部关闭（面板已移到 body，需同时排除面板自身）
    document.addEventListener('click', function (e) {
      if (!panel.hidden && !$('#searchForm').contains(e.target) && !panel.contains(e.target)) hidePanel();
    });
    // 搜索框滚动/窗口缩放时面板跟随
    window.addEventListener('scroll', function () { if (!panel.hidden) positionPanel(); }, { passive: true });
    window.addEventListener('resize', function () { if (!panel.hidden) positionPanel(); }, { passive: true });
  }

  kwInput.addEventListener('input', function () {
    syncClear();
    var en = curEngine();
    if (en && en.type === 'local') {
      applyLocalFilter(kwInput.value.trim());
      renderPanel(kwInput.value.trim());
    } else hidePanel();
  });
  clearBtn.addEventListener('click', function () {
    kwInput.value = ''; syncClear(); clearFilter(); hidePanel(); kwInput.focus();
  });

  function applyLocalFilter(kw) {
    var cards = $$('.card');
    if (!kw) { clearFilter(); return; }
    var key = kw.toLowerCase();
    cards.forEach(function (c) {
      var hit = c.dataset.name.indexOf(key) !== -1;
      c.classList.toggle('hit', hit);
      c.classList.toggle('dim', !hit);
    });
  }
  function clearFilter() {
    $$('.card').forEach(function (c) { c.classList.remove('hit', 'dim'); });
  }
  function doSearch() {
    var q = kwInput.value.trim();
    if (!q) { kwInput.focus(); return; }
    var en = curEngine();
    if (!en) return;
    if (en.type === 'local') {
      applyLocalFilter(q);
      renderPanel(q);
      if (resultSites.length) openResult(0);   // 回车直接打开第一条
      return;
    }
    hidePanel();
    var url = en.url && en.url.indexOf('{q}') !== -1
      ? en.url.replace('{q}', encodeURIComponent(q)) : en.url;
    if (url) window.open(url, '_blank', 'noopener');
  }
  $('#searchForm').addEventListener('submit', function (e) { e.preventDefault(); doSearch(); });

  /* ---------- 快捷键 ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== kwInput) {
      e.preventDefault(); kwInput.focus(); kwInput.select();
    }
    // 面板打开时：上下键选择、Enter 打开、Esc 关闭
    if (panel && !panel.hidden && resultSites.length) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSel(selIdx + 1); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSel(selIdx - 1); return; }
      if (e.key === 'Enter' && document.activeElement === kwInput && selIdx >= 0) {
        e.preventDefault(); openResult(selIdx); return;
      }
    }
    if (e.key === 'Escape' && document.activeElement === kwInput) {
      if (panel && !panel.hidden) { hidePanel(); return; }
      kwInput.value = ''; syncClear(); clearFilter(); kwInput.blur();
    }
  });

  /* ---------- 滚动高亮侧栏 ---------- */
  function onScroll() {
    var secs = $$('.section');
    var mark = window.scrollY + 150;
    var idx = 0;
    secs.forEach(function (s, i) { if (s.offsetTop <= mark) idx = i; });
    setActiveSide(idx);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- favicon 加载失败 → 回退 emoji（事件委托，捕获阶段） ---------- */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('card-favicon')) {
      t.style.display = 'none';
      var fb = t.nextElementSibling;
      if (fb) fb.style.display = 'grid';
    }
  }, true);

  /* ---------- 初始化 ---------- */
  applyTheme(state.theme);
  setHot(load(KEY.hot, '0') !== '0');
  renderSideNav();
  renderSearchTabs();
  renderEngines();
  renderSections();
  applyAllFolds();
  renderHotTags();
  syncPlaceholder();
  syncClear();
  onScroll();
})();
