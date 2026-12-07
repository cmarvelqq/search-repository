/* ============================================================
 * 数字流背景（Matrix 风格）— 纯原生 canvas，无外部依赖
 * 特性：
 *  1. 固定在 body 最底层，pointer-events:none，不影响任何点击
 *  2. 深色/浅色主题自动适配（跟随 data-theme 变化）
 *  3. 帧率约 20fps、DPR 上限 1.5、小屏降低密度，保证性能
 *  4. prefers-reduced-motion 时静态渲染一次，不做动画
 *  5. 页面切到后台时暂停，回来继续，避免耗电
 * ============================================================ */
(function () {
  'use strict';

  var canvas = document.createElement('canvas');
  canvas.className = 'digit-rain';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 数字 + 少量片假名，贴近 Matrix 观感
  var CHARS = '0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789';
  var fontSize = 15;
  var drops = [];
  var w = 0, h = 0, cols = 0, dpr = 1;
  var lastFrame = 0;
  var frameInterval = 50;   // 20fps
  var rafId = null;
  var running = false;

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function color() {
    return isDark()
      ? { head: '#9be8ff', body: 'rgba(70,190,235,0.55)', tail: 'rgba(70,190,235,0.13)' }
      : { head: '#0d8ad4', body: 'rgba(20,161,237,0.42)', tail: 'rgba(20,161,237,0.10)' };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = fontSize + 'px ui-monospace, "SFMono-Regular", Consolas, monospace';
    ctx.textBaseline = 'top';

    var colWidth = w < 640 ? 22 : 18;
    cols = Math.ceil(w / colWidth);
    drops = [];
    for (var i = 0; i < cols; i++) {
      drops.push({
        y: Math.random() * -h,
        speed: 0.6 + Math.random() * 1.1,
        len: 6 + Math.floor(Math.random() * 14)
      });
    }
  }

  function drawFrame(ts) {
    if (!running) return;
    if (ts - lastFrame < frameInterval) {
      rafId = requestAnimationFrame(drawFrame);
      return;
    }
    lastFrame = ts;

    var c = color();
    // 拖尾：半透明底色覆盖（不用 clearRect，形成渐隐）
    ctx.fillStyle = isDark() ? 'rgba(22,24,29,0.16)' : 'rgba(249,249,249,0.16)';
    ctx.fillRect(0, 0, w, h);

    var colWidth = w < 640 ? 22 : 18;
    for (var i = 0; i < cols; i++) {
      var d = drops[i];
      var x = i * colWidth;
      // 尾迹
      for (var j = d.len; j >= 1; j--) {
        var y = d.y - j * fontSize;
        if (y < -fontSize || y > h) continue;
        ctx.fillStyle = j === 1 ? c.head : (j < 4 ? c.body : c.tail);
        var ch = CHARS.charAt(Math.floor(Math.random() * CHARS.length));
        ctx.fillText(ch, x, y);
      }
      d.y += d.speed * fontSize;
      if (d.y - d.len * fontSize > h) {
        d.y = Math.random() * -h * 0.5;
        d.speed = 0.6 + Math.random() * 1.1;
      }
    }
    rafId = requestAnimationFrame(drawFrame);
  }

  function drawStatic() {
    var c = color();
    ctx.fillStyle = isDark() ? '#16181d' : '#f9f9f9';
    ctx.fillRect(0, 0, w, h);
    var colWidth = w < 640 ? 22 : 18;
    for (var i = 0; i < cols; i++) {
      var y = Math.random() * h;
      for (var j = 0; j < 8; j++) {
        ctx.fillStyle = j === 0 ? c.head : c.tail;
        ctx.fillText(CHARS.charAt(Math.floor(Math.random() * CHARS.length)), i * colWidth, y - j * fontSize);
      }
    }
  }

  function start() {
    if (running) return;
    running = true;
    lastFrame = 0;
    rafId = requestAnimationFrame(drawFrame);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
  }

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  resize();
  if (reduced) drawStatic(); else start();

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resize();
      if (reduced) drawStatic();
    }, 180);
  }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (reduced) return;
    if (document.hidden) stop(); else start();
  });

  // 主题切换时清屏重绘（下一帧会用新颜色）
  if (window.MutationObserver) {
    var mo = new MutationObserver(function () {
      ctx.fillStyle = isDark() ? 'rgba(22,24,29,1)' : 'rgba(249,249,249,1)';
      ctx.fillRect(0, 0, w, h);
      if (reduced) drawStatic();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
})();
