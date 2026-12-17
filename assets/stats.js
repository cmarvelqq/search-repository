/* ============================================================
 * YuuToo 全站统计（访问量 / 点击量）
 * ------------------------------------------------------------
 * 零后端：计数寄存于 Abacus 免费计数服务（abacus.jasoncameron.dev）
 *   - 访问量(PV)：每次页面加载 +1              → 键 views / views-YYYYMMDD
 *   - 点击量(CT)：点击任意站外链接 +1          → 键 clicks / clicks-YYYYMMDD
 *   （Abacus 要求键名 3~64 字符，故不用 pv/clk 这种两字母名）
 * 页面中任意元素加 data-stat="pv|pvToday|clk|clkToday"，脚本自动填数
 * 本地预览（localhost / 127.0.0.1 / file://）默认只读不计数，
 * 地址后加 ?ytstats=1 可强制计数（用于本地联调）
 * ============================================================ */
(function () {
  'use strict';
  if (window.YuuTooStats) return;

  var ENDPOINT = 'https://abacus.jasoncameron.dev';
  var NS = window.YT_STATS_NS || 'yuutoo.cc';   // 自测时可在引入前覆盖命名空间
  var TIMEOUT = 8000;

  var DAY = (function () {
    var d = new Date();
    var m = d.getMonth() + 1, dd = d.getDate();
    return '' + d.getFullYear() + (m < 10 ? '0' : '') + m + (dd < 10 ? '0' : '') + dd;
  })();

  var IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname) ||
                 location.protocol === 'file:';
  var FORCE = /[?&]ytstats=1\b/.test(location.search);
  var COUNT = !IS_LOCAL || FORCE;

  // 站内域名（点站内绝对链接不算点击量）
  var OWN_HOSTS = { 'yuutoo.cc': 1, 'www.yuutoo.cc': 1 };

  var cache = { pv: null, pvToday: null, clk: null, clkToday: null };

  function fmt(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '—';
    return n.toLocaleString('en-US');
  }

  function paint(name) {
    var v = cache[name];
    if (v === null) return;
    var els = document.querySelectorAll('[data-stat="' + name + '"]');
    for (var i = 0; i < els.length; i++) els[i].textContent = fmt(v);
  }

  function request(url, keepalive) {
    var opts = { method: 'GET', mode: 'cors', cache: 'no-store', keepalive: !!keepalive };
    if (typeof AbortController !== 'undefined' && !keepalive) {
      var ctl = new AbortController();
      var timer = setTimeout(function () { ctl.abort(); }, TIMEOUT);
      opts.signal = ctl.signal;
      return fetch(url, opts).then(function (r) {
        clearTimeout(timer);
        return r;
      }, function (err) {
        clearTimeout(timer);
        throw err;
      });
    }
    return fetch(url, opts);
  }

  // 读取计数（不存在的键视为 0）
  function readCount(key) {
    return request(ENDPOINT + '/get/' + NS + '/' + key).then(function (r) {
      if (r.status === 404) return 0;
      if (!r.ok) throw new Error('stats get ' + r.status);
      return r.json().then(function (j) { return Number(j && j.value) || 0; });
    });
  }

  // 计数 +1 并返回新值
  function hitCount(key, keepalive) {
    return request(ENDPOINT + '/hit/' + NS + '/' + key, keepalive).then(function (r) {
      if (!r.ok) throw new Error('stats hit ' + r.status);
      return r.json().then(function (j) { return Number(j && j.value) || 0; });
    });
  }

  function track(name, key, isHit) {
    var p = isHit ? hitCount(key) : readCount(key);
    p.then(function (v) {
      cache[name] = v;
      paint(name);
    }).catch(function () {
      // 计数服务暂不可达：保留占位符「—」，不阻断页面
      var root = document.documentElement;
      if (root) root.setAttribute('data-stats-err', '1');
    });
  }

  function refresh() {
    track('pv', 'views', COUNT);
    track('pvToday', 'views-' + DAY, COUNT);
    track('clk', 'clicks', false);
    track('clkToday', 'clicks-' + DAY, false);
  }

  /* ---------- 点击量：站外链接点击 ---------- */
  function isOutbound(a) {
    if (!a || !a.getAttribute) return false;
    if (a.getAttribute('data-stat-skip') !== null) return false;
    var raw = a.getAttribute('href') || '';
    if (!raw || raw.charAt(0) === '#') return false;
    if (/^(javascript:|mailto:|tel:|sms:|data:|blob:)/i.test(raw)) return false;
    var u;
    try { u = new URL(raw, location.href); } catch (e) { return false; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    var host = u.hostname.toLowerCase();
    if (host === (location.hostname || '').toLowerCase()) return false;
    if (OWN_HOSTS[host]) return false;
    return true;
  }

  function trackClick() {
    if (COUNT) {
      // keepalive：即使当前页跳转/关闭也能把请求发出去
      hitCount('clicks', true).catch(function () {});
      hitCount('clicks-' + DAY, true).catch(function () {});
    }
    // 页面上已显示的数字做乐观 +1，点击后立即有反馈
    if (cache.clk !== null) { cache.clk += 1; paint('clk'); }
    if (cache.clkToday !== null) { cache.clkToday += 1; paint('clkToday'); }
  }

  function onClick(e) {
    if (e.type === 'click' && typeof e.button === 'number' && e.button !== 0) return;
    var target = e.target;
    var a = target && target.closest ? target.closest('a[href]') : null;
    if (a && isOutbound(a)) trackClick();
  }

  // 捕获阶段监听，确保在业务脚本阻止/改写跳转前拿到点击
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);

  window.YuuTooStats = {
    refresh: refresh,
    trackClick: trackClick,
    namespace: NS,
    day: DAY,
    counting: COUNT
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', refresh);
  } else {
    refresh();
  }
})();
