/* kimpeerLess bản 2 — dùng chung mọi trang. Sản phẩm: window.KP_SP (assets/js/data.js, do build.py tạo).
   Cấu hình shop: assets/js/config.js. */
(function () {
  'use strict';
  var C = window.KP || {};
  var R = window.KP_ROOT || '';
  var P = window.KP_SP || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var vnd = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tie = function (s) { return esc(s).replace(/ (\S+)$/, '&nbsp;$1'); };
  var zaloUrl = 'https://zalo.me/' + String(C.zalo || '').replace(/\D/g, '');
  var COC = C.coc || 0.5;
  var prod = function (id) { return P.filter(function (p) { return p.id === id; })[0]; };
  var isLive = /^https?:$/.test(location.protocol) && !/localhost|127\.0\.0\.1/.test(location.host);

  $$('.js-zalo').forEach(function (a) { a.href = zaloUrl; });

  // link cũ dạng /#sp=<id> (bản 1) → trang riêng của món
  var old = location.hash.match(/^#sp=(.+)$/);
  if (old && prod(decodeURIComponent(old[1]))) location.replace(R + 'sp/' + encodeURIComponent(decodeURIComponent(old[1])) + '/');

  /* ---------- header: viền khi cuộn, ẩn khi cuộn xuống ---------- */
  var top = $('#top'), lastY = scrollY;
  addEventListener('scroll', function () {
    var y = scrollY, v = y - lastY;
    top.classList.toggle('sc', y > 10);
    var hide = y > 400 && v > 6 && !document.body.classList.contains('lock');
    if (hide) { top.classList.add('hide'); document.body.classList.add('hd'); }
    if (v < -6 || y < 400) { top.classList.remove('hide'); document.body.classList.remove('hd'); }
    lastY = y;
  }, { passive: true });

  /* ---------- menu (mobile/tablet) ---------- */
  var menu = $('#menu'), mb = $('#menuBtn');
  function setMenu(open) {
    mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open; menu.classList.toggle('in', open);
    document.body.classList.toggle('lock', open);
    top.classList.remove('hide');
  }
  mb.onclick = function () { setMenu(menu.hidden); };
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  /* ---------- reveal ---------- */
  requestAnimationFrame(function () { document.body.classList.add('on-load'); });
  var io = 'IntersectionObserver' in window && !RM ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function watch(els) { els.forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }
  watch($$('.rv, .card, .g-i, .lh-vis'));

  /* ---------- trang chủ: hero món tách nền bay lơ lửng, bóng neon (11/12/2026) ---------- */
  (function () {
    var hs = $$('.hs'), cap = $('#heroCap'), num = $('#heroNum'), floor = $('.hst-floor');
    if (!hs.length) return;
    if (RM || !hs[0].animate) return;
    var hi = 0, vis = true, bob = null, fb = null;
    var startBob = function () {
      if (bob) bob.cancel(); if (fb) fb.cancel();
      var img = $('img', hs[hi]);
      bob = img.animate([{ transform: 'translateY(0) rotate(-1deg)' }, { transform: 'translateY(-4%) rotate(1deg)' }, { transform: 'translateY(0) rotate(-1deg)' }], { duration: 3600, iterations: Infinity, easing: 'ease-in-out' });
      if (floor) fb = floor.animate([{ transform: 'translateX(-50%) scale(1)', opacity: 1 }, { transform: 'translateX(-50%) scale(.84)', opacity: .7 }, { transform: 'translateX(-50%) scale(1)', opacity: 1 }], { duration: 3600, iterations: Infinity, easing: 'ease-in-out' });
      if (!vis) { bob.pause(); fb && fb.pause(); }
    };
    var next = function () {
      if (!vis || document.hidden || hs.length < 2) return;
      var a = hs[hi]; hi = (hi + 1) % hs.length; var b = hs[hi];
      if (bob) bob.cancel();
      a.classList.add('out'); a.classList.remove('on'); b.classList.add('on');
      $('img', a).animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(-18%,-34%) rotate(-16deg) scale(.8)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.6,0,.8,.2)', fill: 'forwards' })
        .onfinish = function () { a.classList.remove('out'); $('img', a).getAnimations().forEach(function (x) { x.cancel(); }); };
      $('img', b).animate([{ transform: 'translate(10%,-70%) rotate(14deg) scale(.86)', opacity: 0 }, { transform: 'translate(0,3%) rotate(-2deg) scale(1.02)', opacity: 1, offset: .72 }, { transform: 'none', opacity: 1 }], { duration: 1000, delay: 200, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })
        .onfinish = startBob;
      if (floor) { if (fb) fb.cancel(); floor.animate([{ transform: 'translateX(-50%) scale(.35)', opacity: .25 }, { transform: 'translateX(-50%) scale(1)', opacity: 1 }], { duration: 900, delay: 300, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); }
      if (num) { num.textContent = b.dataset.n; num.animate([{ transform: 'translateX(-50%) translateY(30%)', opacity: 0 }, { transform: 'translateX(-50%)', opacity: 1 }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
      if (cap) cap.textContent = b.dataset.cap;
    };
    startBob();
    setInterval(next, 3800);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting;
      [bob, fb].forEach(function (x) { if (x) vis ? x.play() : x.pause(); });
    }).observe($('.hero-tile'));
  })();

  /* ---------- trang chủ: vòng xoay, quỹ đạo, dải chữ chạy (tăng tốc khi cuộn, dừng khi ra khỏi màn hình) ---------- */
  var spinAnims = [];
  function loopAnim(el, kf, ms) { var a = el.animate(kf, { duration: ms, iterations: Infinity, easing: 'linear' }); spinAnims.push(a); return a; }
  function pauseOff(el, getAnims) {
    if (!el || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (es) { getAnims().forEach(function (a) { if (es[0].isIntersecting) a.play(); else a.pause(); }); }).observe(el);
  }
  if (!RM && document.body.animate) {
    $$('.spin-r').forEach(function (sr) { var sa = [loopAnim(sr, [{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], 16000)]; pauseOff(sr.parentNode, function () { return sa; }); });
    var dots = $$('.orb-dot');
    if (dots.length) {
      var da = dots.map(function (d, i) { return loopAnim(d, [{ transform: 'rotate(' + (i ? 140 : 0) + 'deg)' }, { transform: 'rotate(' + (i ? -220 : 360) + 'deg)' }], i ? 30000 : 22000); });
      pauseOff($('.orbit'), function () { return da; });
    }

    var mq = $('.mq-t');
    if (mq) {
      var base = mq.innerHTML, mqW = 0, mqAnims = [];
      var buildMq = function () {
        if (innerWidth === mqW) return; // iPhone bắn resize khi cuộn: chỉ dựng lại khi chiều ngang đổi thật
        mqW = innerWidth;
        mqAnims.forEach(function (a) { a.cancel(); spinAnims.splice(spinAnims.indexOf(a), 1); });
        mq.innerHTML = base;
        var setW = mq.scrollWidth, copies = Math.max(2, Math.ceil(innerWidth * 2 / setW) + 1), h = '';
        for (var i = 0; i < copies; i++) h += base;
        mq.innerHTML = h;
        mqAnims = $$('.mq-i', mq).map(function (it) { return loopAnim(it, [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (-setW) + 'px,0,0)' }], setW * 14); });
      };
      buildMq();
      addEventListener('resize', buildMq);
      pauseOff($('.mq'), function () { return mqAnims; });
    }

    // cuộn nhanh thì vòng xoay + dải chữ chạy nhanh hơn, rồi chậm dần về bình thường
    var boost = 1, bRaf = null, lastSY = scrollY;
    var decay = function () {
      boost += (1 - boost) * 0.06;
      if (Math.abs(boost - 1) < 0.02) boost = 1;
      spinAnims.forEach(function (a) { a.playbackRate = boost; });
      bRaf = boost !== 1 ? requestAnimationFrame(decay) : null;
    };
    if (spinAnims.length) addEventListener('scroll', function () {
      var v = Math.abs(scrollY - lastSY); lastSY = scrollY;
      boost = Math.min(5, Math.max(boost, 1 + v / 18));
      if (!bRaf) bRaf = requestAnimationFrame(decay);
    }, { passive: true });
  }

  /* ---------- trang chủ: chuyên mục "chữ khổng lồ" (11/12/2026) ---------- */
  (function () {
    var st = $('#stage');
    if (!st) return;
    var sls = $$('.sl', st), tbs = $$('.st-t'), prog = $('#stProg'), n = sls.length, k = 0, hold = 0, vis = false, pAnim = null, lastW = 0;
    var EASE = 'cubic-bezier(.2,.8,.2,1)', DUR = 6000;
    // tách chữ khổng lồ thành từng ký tự để chạy so le
    sls.forEach(function (sl) {
      var sp = $('.sl-w span', sl), txt = sp.textContent.normalize('NFC');
      sp.textContent = '';
      Array.from(txt).forEach(function (ch) { var i = document.createElement('i'); i.textContent = ch === ' ' ? ' ' : ch; sp.appendChild(i); });
    });
    // chữ vừa khít bề ngang, không quá cao
    var fit = function () {
      var W = st.clientWidth * 0.92, H = st.clientHeight * 0.56;
      sls.forEach(function (sl) {
        var sp = $('.sl-w span', sl); sp.style.fontSize = '100px';
        var w = sp.scrollWidth || 1;
        sp.style.fontSize = Math.min(100 * W / w, H / 0.86) + 'px';
      });
    };
    var runProg = function () {
      if (!prog || RM) return;
      if (pAnim) pAnim.cancel();
      pAnim = prog.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: DUR, easing: 'linear', fill: 'forwards' });
      if (!vis || Date.now() < hold) pAnim.pause();
    };
    var show = function (to, d) {
      var from = k; to = ((to % n) + n) % n; if (to === from) return;
      k = to; d = d || 1;
      var a = sls[from], b = sls[to];
      tbs.forEach(function (t, i) { t.classList.toggle('on', i === to); t.setAttribute('aria-selected', i === to ? 'true' : 'false'); });
      var tb = tbs[to]; if (tb && tb.parentNode.scrollWidth > tb.parentNode.clientWidth) tb.parentNode.scrollTo({ left: tb.offsetLeft - 20, behavior: RM ? 'auto' : 'smooth' });
      if (RM || !a.animate) { a.classList.remove('on'); b.classList.add('on'); return; }
      a.classList.add('out'); a.classList.remove('on'); b.classList.add('on');
      // món cũ văng ra, chữ cũ trượt đi
      $('.sl-p img', a).animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (-38 * d) + '%,-6%) rotate(' + (-14 * d) + 'deg) scale(.78)', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.6,0,.8,.2)', fill: 'forwards' });
      $$('.sl-w i', a).forEach(function (el, i) { el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 320, delay: i * 18, easing: 'ease-in', fill: 'forwards' }); });
      $$('.sl-c, .sl-b, .sl-n', a).forEach(function (el) { el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }); });
      setTimeout(function () { a.classList.remove('out'); $$('*', a).forEach(function (el) { el.getAnimations && el.getAnimations().forEach(function (x) { x.cancel(); }); }); }, 560);
      // món mới bay vào, chữ mới bật lên từng ký tự
      $('.sl-p img', b).animate([{ transform: 'translate(' + (40 * d) + '%,10%) rotate(' + (16 * d) + 'deg) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 820, delay: 160, easing: EASE, fill: 'backwards' });
      $$('.sl-w i', b).forEach(function (el, i) { el.animate([{ transform: 'translateY(55%) scaleY(1.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: 120 + i * 45, easing: EASE, fill: 'backwards' }); });
      $$('.sl-c', b).forEach(function (el, i) { el.animate([{ transform: 'translateY(10px) scale(.92)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, delay: 520 + i * 120, easing: EASE, fill: 'backwards' }); });
      $$('.sl-b, .sl-n', b).forEach(function (el) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 420, fill: 'backwards' }); });
      runProg();
    };
    var go = function (d) { show(k + d, d); };
    $('#stP').onclick = function () { go(-1, true); };
    $('#stN').onclick = function () { go(1, true); };
    tbs.forEach(function (t, i) { t.onclick = function () { show(i, i >= k ? 1 : -1); }; });
    st.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); go(1, true); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(-1, true); }
    });
    var tx = null, ty = null;
    st.addEventListener('touchstart', function (ev) { tx = ev.touches[0].clientX; ty = ev.touches[0].clientY; }, { passive: true });
    st.addEventListener('touchend', function (ev) {
      if (tx === null) return;
      var dx = ev.changedTouches[0].clientX - tx, dy = ev.changedTouches[0].clientY - ty; tx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1, true);
    }, { passive: true });
    // chuột: món và chữ lệch nhẹ theo con trỏ (chỉ máy có chuột)
    if (FINE && !RM) {
      var mx = 0, my = 0, tmx = 0, tmy = 0, mr = null;
      var ml = function () { mx += (tmx - mx) * 0.1; my += (tmy - my) * 0.1; st.style.setProperty('--mx', mx.toFixed(3)); st.style.setProperty('--my', my.toFixed(3)); mr = Math.abs(tmx - mx) + Math.abs(tmy - my) > 0.002 ? requestAnimationFrame(ml) : null; };
      st.addEventListener('mousemove', function (e) { var r = st.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width * 2 - 1; tmy = (e.clientY - r.top) / r.height * 2 - 1; if (!mr) mr = requestAnimationFrame(ml); });
      st.addEventListener('mouseleave', function () { tmx = tmy = 0; if (!mr) mr = requestAnimationFrame(ml); });
    }
    // cuộn: chữ khổng lồ trôi ngang nhẹ
    var sr = null;
    var onScroll = function () { if (sr || !vis) return; sr = requestAnimationFrame(function () { sr = null; var r = st.getBoundingClientRect(); var p = (r.top + r.height / 2) / innerHeight - 0.5; st.style.setProperty('--sy', Math.max(-1, Math.min(1, p)).toFixed(3)); }); };
    if (!RM) addEventListener('scroll', onScroll, { passive: true });
    var glow = $('.st-glow svg');
    var gA = !RM && glow && glow.animate ? [glow.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 24000, iterations: Infinity })] : [];
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting;
      gA.forEach(function (x) { vis ? x.play() : x.pause(); });
      if (pAnim) { vis && Date.now() > hold ? pAnim.play() : pAnim.pause(); }
      if (vis) onScroll();
    }, { threshold: .35 }).observe(st);
    // tự đổi khi thanh tiến trình chạy hết
    if (!RM) setInterval(function () {
      if (!vis || document.hidden) return;
      if (Date.now() < hold) { if (pAnim && pAnim.playState === 'running') pAnim.pause(); return; }
      if (pAnim && pAnim.playState === 'paused') pAnim.play();
      if (pAnim && pAnim.playState === 'finished') go(1);
    }, 250);
    var refit = function () { var w = st.clientWidth; if (w === lastW) return; lastW = w; fit(); };
    refit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { lastW = 0; refit(); });
    addEventListener('resize', refit);
    runProg();
  })();

  /* ---------- trang chủ: ảnh chuyên mục bám theo chuột ---------- */
  var fol = $('#follow');
  if (fol && FINE && !RM) {
    var fx = 0, fy = 0, tx = 0, ty = 0, raf = null;
    var loop = function () { fx += (tx - fx) * 0.16; fy += (ty - fy) * 0.16; fol.style.transform = 'translate3d(' + (fx + 28) + 'px,' + (fy - 150) + 'px,0) rotate(' + Math.max(-6, Math.min(6, (tx - fx) * 0.05)) + 'deg)'; raf = Math.abs(tx - fx) + Math.abs(ty - fy) > 0.5 ? requestAnimationFrame(loop) : null; };
    $$('.ci').forEach(function (row) {
      row.addEventListener('mouseenter', function (e) { fol.src = row.dataset.img; fx = tx = e.clientX; fy = ty = e.clientY; fol.classList.add('on'); if (!raf) raf = requestAnimationFrame(loop); });
      row.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
      row.addEventListener('mouseleave', function () { fol.classList.remove('on'); });
    });
    addEventListener('scroll', function () { fol.classList.remove('on'); }, { passive: true });
  }

  /* ---------- trang món: tạm ẩn Zalo nổi khi nút Thêm vào giỏ chạm vào nó (10/12/2026) ---------- */
  (function () {
    var z = $('.zalo'), b = $('#bAdd');
    if (!z || !b) return;
    var raf = null;
    var chk = function () {
      raf = null;
      var a = b.getBoundingClientRect(), zr = z.getBoundingClientRect();
      var hit = a.bottom > zr.top - 12 && a.top < innerHeight && a.right > zr.left - 12;
      z.classList.toggle('zalo-an', hit);
    };
    var req = function () { if (!raf) raf = requestAnimationFrame(chk); };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); chk();
  })();

  /* ---------- kệ "Mới lên kệ": tự trôi chậm, vòng lặp liền; rê chuột vào món thì dừng + rọi đèn món đó (món khác giữ nguyên) ---------- */
  var ke = $('#rail'), keHold = function () {};
  if (ke && ke.classList.contains('ke') && !RM) (function () {
    var goc = [].slice.call(ke.children);
    goc.forEach(function (o) { var c = o.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('tabindex', '-1'); c.inert = true; c.classList.add('ke-ban'); ke.appendChild(c); });
    ke.classList.add('ke-tu');
    var V = 28, acc = ke.scrollLeft, het = 0, xem = false, chuot = null, last = 0, raf = 0;
    var setW = function () { return ke.children[goc.length].offsetLeft - goc[0].offsetLeft; };
    keHold = function (ms) { het = Math.max(het, performance.now() + ms); };
    function step(t) {
      raf = 0;
      if (!xem || document.hidden) { last = 0; return; }
      var dt = last ? Math.min(250, t - last) : 0; last = t;
      if (chuot || t < het) acc = ke.scrollLeft;
      else {
        if (Math.abs(ke.scrollLeft - acc) > 2) acc = ke.scrollLeft;
        acc += V * dt / 1000;
        var w = setW(); if (w > 0 && acc >= w) acc -= w;
        ke.scrollLeft = acc;
      }
      raf = requestAnimationFrame(step);
    }
    var go = function () { if (!raf) raf = requestAnimationFrame(step); };
    new IntersectionObserver(function (es) { xem = es[0].isIntersecting; if (xem) go(); }).observe(ke);
    document.addEventListener('visibilitychange', go);
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function (ev) { ke.addEventListener(ev, function () { keHold(4000); }, { passive: true }); });
    ke.addEventListener('focusin', function () { keHold(6000); });
    if (matchMedia('(hover: hover)').matches) [].forEach.call(ke.children, function (o) {
      o.addEventListener('mouseenter', function () { chuot = o; });
      o.addEventListener('mouseleave', function () { chuot = null; keHold(600); });
    });
  })();

  /* ---------- rail: nút trước/sau ---------- */
  $$('.rn[data-d]').forEach(function (b) {
    b.onclick = function () { var r = $('#rail'); keHold(1600); r.scrollBy({ left: +b.dataset.d * r.clientWidth * 0.8, behavior: RM ? 'auto' : 'smooth' }); };
  });

  /* ---------- trang chuyên mục: sắp xếp ---------- */
  var sortSel = $('#sort'), grid = $('#grid');
  if (sortSel && grid) {
    sortSel.onchange = function () {
      var v = sortSel.value, cards = $$('.card', grid);
      cards.sort(function (a, b) {
        var ga = +a.dataset.gia, gb = +b.dataset.gia;
        if (v === 'n') return a.dataset.n.localeCompare(b.dataset.n);
        if (!ga !== !gb) return ga ? -1 : 1; // món chưa có giá xuống cuối
        return v === 'up' ? ga - gb : gb - ga;
      });
      cards.forEach(function (c, i) { c.classList.toggle('big', v === 'n' && i === 0); c.classList.add('in'); grid.appendChild(c); });
    };
  }

  /* ---------- giỏ ---------- */
  var KEY = 'kp-gio', cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return l && prod(l.id); });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function lines() { return cart.map(function (l) { var p = prod(l.id); return p && p.gia > 0 ? { l: l, p: p } : null; }).filter(Boolean); }
  function addToCart(p, size, mau, q) {
    var k = p.id + '|' + size + '|' + mau, ex = cart.filter(function (l) { return l.k === k; })[0];
    if (ex) ex.q = Math.min(20, ex.q + q); else cart.push({ k: k, id: p.id, size: size, mau: mau, q: q });
    save(); renderCart();
    var n = $('#cartN'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
  }
  var quen = false; // khách tự xác nhận mua từ lần thứ C.mienCocLan trở đi
  function totals() {
    var ls = lines(), sl = 0, sub = 0;
    ls.forEach(function (x) { sl += x.l.q; sub += x.p.gia * x.l.q; });
    var duMien = C.mienCocTren > 0 && sub > C.mienCocTren, mien = duMien && quen;
    return { ls: ls, sl: sl, sub: sub, duMien: duMien, mien: mien, coc: mien ? 0 : Math.round(sub * COC / 1000) * 1000, free: C.freeshipTu > 0 && sl >= C.freeshipTu };
  }
  function renderCart() {
    var t = totals(); $('#cartN').textContent = t.sl;
    if (drawer.classList.contains('open') && step === 'cart') drawCart();
  }

  var drawer = $('#drawer'), body = $('#drBody'), step = 'cart', lastFocus = null;
  function openDrawer(s) {
    lastFocus = document.activeElement;
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    show(s || 'cart');
    setTimeout(function () { var x = $('.dr-x', drawer); x && x.focus(); }, 60);
  }
  function closeDrawer() {
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock');
    if (step === 'done') step = 'cart';
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $('#cartBtn').onclick = function () { if (!menu.hidden) setMenu(false); openDrawer(step === 'done' ? 'done' : 'cart'); };
  drawer.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeDrawer(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer(); });

  function show(s) { step = s; $('#drTitle').textContent = { cart: 'Giỏ hàng', form: 'Đặt hàng', done: 'Đã nhận đơn' }[s]; ({ cart: drawCart, form: drawForm, done: drawDone })[s](); body.scrollTop = 0; }

  function sumHTML(t) {
    return '<dl class="sum"><div><dt>Tạm tính (' + t.sl + ' món)</dt><dd>' + vnd(t.sub) + '</dd></div>' +
      '<div><dt>Phí ship</dt><dd>' + (t.free ? 'Freeship' : 'Báo khi xác nhận') + '</dd></div>' +
      (t.mien ? '<div class="big"><dt>Cọc</dt><dd>Không cần cọc</dd></div>' :
      '<div class="big"><dt>Cọc ' + Math.round(COC * 100) + '% bây giờ</dt><dd>' + vnd(t.coc) + '</dd></div>') +
      '<div><dt>' + (t.mien ? 'Trả khi nhận (COD)' : 'Còn lại trả khi nhận (COD)') + '</dt><dd>' + vnd(t.sub - t.coc) + '</dd></div></dl>';
  }
  function drawCart() {
    var t = totals();
    if (!t.ls.length) {
      body.innerHTML = '<div class="empty-cart"><b>Trống</b>Chưa có món nào trong giỏ.<br><br><a class="btn btn-line" href="' + R + 'tat-ca/">Xem hàng</a></div>';
      return;
    }
    body.innerHTML = t.ls.map(function (x) {
      return '<div class="line" data-k="' + esc(x.l.k) + '"><img src="' + R + esc(x.p.anh && x.p.anh[0]) + '" alt="">' +
        '<div><div class="line-n">' + tie(x.p.ten) + '</div><div class="line-v">' + esc(x.l.size) + ' · ' + esc(x.l.mau) + '</div>' +
        '<div class="line-q"><button type="button" data-q="-1" aria-label="Bớt 1">−</button><span>' + x.l.q + '</span><button type="button" data-q="1" aria-label="Thêm 1">+</button></div>' +
        '<button class="line-rm" type="button" data-rm>Bỏ</button></div>' +
        '<div class="line-p">' + vnd(x.p.gia * x.l.q) + '</div></div>';
    }).join('') + sumHTML(t) +
      '<p class="note">Hàng order, không phải hàng có sẵn. Nhận sau ' + '<span class="nw">' + esc(C.giaoHang || '10–14 ngày') + '</span>' + ' kể từ khi cọc.</p>' +
      '<button class="btn wide" type="button" id="toForm">Đặt hàng</button>';
    $('#toForm').onclick = function () { show('form'); };
  }
  body.addEventListener('click', function (e) {
    var ln = e.target.closest('.line'); if (!ln) return;
    var l = cart.filter(function (x) { return x.k === ln.dataset.k; })[0]; if (!l) return;
    if (e.target.closest('[data-rm]')) cart = cart.filter(function (x) { return x !== l; });
    var q = e.target.closest('[data-q]');
    if (q) { l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(function (x) { return x !== l; }); if (l.q > 20) l.q = 20; }
    save(); renderCart(); drawCart();
  });

  var draft = {};
  try { draft = JSON.parse(localStorage.getItem('kp-khach')) || {}; } catch (e) {}
  function drawForm() {
    var t = totals();
    if (!t.ls.length) return show('cart');
    body.innerHTML = '<form class="f" id="of" novalidate>' +
      '<label>Họ tên<input name="ten" autocomplete="name" required maxlength="80" value="' + esc(draft.ten) + '"><span class="msg"></span></label>' +
      '<label>Số điện thoại (Zalo)<input name="sdt" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" value="' + esc(draft.sdt) + '"><span class="msg"></span></label>' +
      '<label>Địa chỉ nhận hàng<textarea name="dc" autocomplete="street-address" required maxlength="300" rows="2">' + esc(draft.dc) + '</textarea><span class="msg"></span></label>' +
      '<label>Ghi chú (không bắt buộc)<input name="gc" maxlength="300"></label>' +
      '<input class="hp" name="web" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div id="osum">' + sumHTML(t) + '</div>' +
      (t.duMien ? '<label class="ck"><input type="checkbox" name="quen"' + (quen ? ' checked' : '') + '><span>Tôi đã mua ở shop từ ' + (C.mienCocLan - 1) + ' lần trở lên: đơn hơn ' + vnd(C.mienCocTren) + ' ship COD <b>không cần cọc</b> (shop kiểm tra theo số điện thoại).</span></label>' : '') +
      '<label class="ck"><input type="checkbox" name="ok1"><span>Tôi hiểu đây là <b>hàng order, không có sẵn</b>: shop đặt hàng sau khi xác nhận đơn' + (t.duMien ? '' : ' và nhận cọc ' + Math.round(COC * 100) + '%') + ', nhận sau ' + '<span class="nw">' + esc(C.giaoHang || '10–14 ngày') + '</span>' + '.</span></label>' +
      '<label class="ck"><input type="checkbox" name="ok2"><span>Đồng ý cho shop dùng tên, số điện thoại, địa chỉ để xử lý và giao đơn này.</span></label>' +
      '<p class="status" id="ost" role="status"></p>' +
      '<button class="btn wide" type="submit" id="osb">Gửi đơn</button>' +
      '<button class="back" type="button" id="oback">← Quay lại giỏ</button></form>';
    $('#oback').onclick = function () { show('cart'); };
    $('#of').addEventListener('submit', submit);
    $('#of').addEventListener('change', function (e) { if (e.target.name === 'quen') { quen = e.target.checked; $('#osum').innerHTML = sumHTML(totals()); } });
    $('#of').addEventListener('input', function (e) { var lb = e.target.closest('label'); if (lb) { lb.classList.remove('err'); var m = $('.msg', lb); if (m) m.textContent = ''; } });
  }

  var lastOrder = null;
  function code() { var d = new Date(); return 'KP' + String(d.getDate()).padStart(2, '0') + String(d.getMonth() + 1).padStart(2, '0') + Math.random().toString(36).slice(2, 6).toUpperCase(); }
  function orderText(o) {
    return 'ĐƠN ORDER ' + o.ma + '\n' + o.items + '\nTạm tính: ' + vnd(o.sub) + (o.mien ? '\nKHÁCH QUEN (mua từ lần thứ ' + C.mienCocLan + '): không cọc, shop kiểm tra SĐT' : '\nCọc ' + Math.round(COC * 100) + '%: ' + vnd(o.coc)) + '\nCòn lại (COD): ' + vnd(o.sub - o.coc) +
      '\n---\nTên: ' + o.ten + '\nSĐT: ' + o.sdt + '\nĐịa chỉ: ' + o.dc + (o.gc ? '\nGhi chú: ' + o.gc : '');
  }
  function submit(e) {
    e.preventDefault();
    var f = e.target, ok = true, first = null;
    var bad = function (name, msg) { var el = f.elements[name], lb = el.closest('label'); lb.classList.add('err'); var m = $('.msg', lb); if (m) m.textContent = msg; ok = false; first = first || el; };
    var v = function (n) { return String(f.elements[n].value || '').trim(); };
    if (v('ten').length < 2) bad('ten', 'Nhập họ tên.');
    if (v('sdt').replace(/\D/g, '').length < 9) bad('sdt', 'Số điện thoại chưa đúng.');
    if (v('dc').length < 8) bad('dc', 'Nhập địa chỉ đủ số nhà, phường, tỉnh/thành.');
    ['ok1', 'ok2'].forEach(function (n) { if (!f.elements[n].checked) { f.elements[n].closest('label').classList.add('err'); ok = false; first = first || f.elements[n]; } });
    if (!ok) { $('#ost').className = 'status no'; $('#ost').textContent = 'Kiểm tra lại các ô màu đỏ.'; first && first.focus(); return; }
    draft = { ten: v('ten'), sdt: v('sdt'), dc: v('dc') };
    try { localStorage.setItem('kp-khach', JSON.stringify(draft)); } catch (x) {}
    var t = totals();
    var o = { ma: code(), ten: v('ten'), sdt: v('sdt'), dc: v('dc'), gc: v('gc'), sub: t.sub, coc: t.coc, mien: t.mien, sl: t.sl,
      items: t.ls.map(function (x) { return '• ' + x.p.ten + ' | ' + x.l.size + ' | ' + x.l.mau + ' | x' + x.l.q + ' | ' + vnd(x.p.gia * x.l.q); }).join('\n') };
    var btn = $('#osb'); btn.disabled = true; btn.textContent = 'Đang gửi…';
    var finish = function (sent) { o.sent = sent; lastOrder = o; cart = []; save(); renderCart(); show('done'); };
    if (!C.orderUrl) return finish(false);
    var data = new URLSearchParams({ ma: o.ma, ten: o.ten, sdt: o.sdt, dc: o.dc, gc: o.gc, sp: o.items, tong: o.sub, coc: o.coc, quen: o.mien ? '1' : '', sl: o.sl, web: f.elements.web.value, trang: location.href,
      ds: JSON.stringify(t.ls.map(function (x) { return { id: x.p.id, size: x.l.size, mau: x.l.mau, q: x.l.q }; })) });
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { ctl && ctl.abort(); }, 20000);
    fetch(C.orderUrl, { method: 'POST', body: data, signal: ctl && ctl.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(to); finish(!!(j && j.ok)); })
      .catch(function () { clearTimeout(to); finish(false); });
  }

  function drawDone() {
    var o = lastOrder;
    if (!o) return show('cart');
    var memo = (o.ma + ' ' + o.sdt.replace(/\D/g, '')).slice(0, 25);
    body.innerHTML = '<div class="done"><h4>Cảm ơn anh/chị.</h4><p class="code">Mã đơn: ' + esc(o.ma) + '</p>' +
      '<p class="status ' + (o.sent ? 'ok' : C.orderUrl ? 'no' : '') + '">' + (o.sent ? 'Đơn đã gửi về shop. Shop nhắn Zalo xác nhận và báo phí ship.' : C.orderUrl ? 'Đơn chưa tự gửi được: bấm "Gửi đơn qua Zalo" bên dưới để shop nhận đơn.' : 'Bấm "Gửi đơn qua Zalo" để shop nhận đơn, xác nhận và báo phí ship.') + '</p>' +
      (o.mien ? '<p class="status">Đơn khách quen: <b>không cần cọc</b>. Shop kiểm tra số điện thoại; nếu chưa đủ ' + C.mienCocLan + ' lần mua, shop gửi mã QR cọc qua Zalo.</p>' :
      '<div class="qr" id="qrBox"><p class="opt-l">Chuyển cọc ' + Math.round(COC * 100) + '% · <span class="amt">' + vnd(o.coc) + '</span></p></div>') +
      '<div class="stack"><button class="btn wide" type="button" id="toZalo">Gửi đơn qua Zalo</button>' +
      '<p class="status">Bấm là đơn được sao chép, mở Zalo shop rồi dán vào khung chat' + (o.mien ? '.' : ', kèm ảnh chuyển khoản cọc.') + '</p>' +
      '<button class="btn btn-line wide" type="button" data-close>Xem tiếp hàng</button></div></div>';
    if (!o.mien) drawQR($('#qrBox'), o.coc, memo);
    $('#toZalo').onclick = function () { copy(orderText(o)); window.open(zaloUrl, '_blank', 'noopener'); };
  }

  function copy(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).catch(function () { legacy(t); });
    legacy(t);
  }
  function legacy(t) { var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.cp'); if (!b) return;
    copy(b.dataset.cp); var o = b.textContent; b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = o; }, 1400);
  });

  /* ---------- trang sản phẩm ---------- */
  var buy = $('#buy');
  if (buy) {
    var cur = prod(buy.dataset.id), qty = 1;
    var picked = function (k) { var b = $('.opt[data-k="' + k + '"] .o[aria-pressed="true"]', buy); return b ? b.dataset.v : ''; };
    var err = $('#bErr');
    buy.addEventListener('click', function (e) {
      var o = e.target.closest('.o'); if (!o) return;
      $$('.o', o.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === o ? 'true' : 'false'); });
      o.closest('.opt').classList.remove('bad'); err.textContent = '';
    });
    if ($('#qMinus')) {
      $('#qMinus').onclick = function () { qty = Math.max(1, qty - 1); $('#qN').textContent = qty; };
      $('#qPlus').onclick = function () { qty = Math.min(20, qty + 1); $('#qN').textContent = qty; };
    }
    $('#bAdd').onclick = function () {
      var size = picked('size'), mau = picked('mau');
      if (!cur || !(cur.gia > 0)) {
        // món chưa có giá: chép câu hỏi kèm link món rồi mở Zalo; size/màu không bắt buộc
        copy('Shop ơi, cho mình hỏi giá: ' + (cur ? cur.ten : document.title) + (size ? ' | ' + size : '') + (mau ? ' | ' + mau : '') +
          (cur && cur.ig ? '\n' + cur.ig : '') + (isLive ? '\n' + location.href.split('#')[0] : ''));
        err.className = 'b-err ok'; err.textContent = 'Đã chép câu hỏi + link món: dán vào khung chat Zalo của shop nhé.';
        window.open(zaloUrl, '_blank', 'noopener');
        return;
      }
      var miss = [];
      if (!size) { miss.push($('.opt[data-k="size"] .opt-l', buy).textContent.toLowerCase()); $('.opt[data-k="size"]', buy).classList.add('bad'); }
      if (!mau) { miss.push('màu'); $('.opt[data-k="mau"]', buy).classList.add('bad'); }
      if (miss.length) { err.className = 'b-err'; err.textContent = 'Chọn ' + miss.join(' và ') + ' trước nhé.'; return; }
      addToCart(cur, size, mau, qty);
      err.className = 'b-err ok'; err.textContent = 'Đã thêm vào giỏ.';
      openDrawer('cart');
    };
  }

  /* ---------- VietQR (EMVCo/NAPAS) cho tiền cọc ---------- */
  function tlv(id, v) { v = String(v); return id + (v.length < 10 ? '0' : '') + v.length + v; }
  function crc(s) { var c = 0xFFFF; for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var k = 0; k < 8; k++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return ('000' + c.toString(16).toUpperCase()).slice(-4); }
  function memoClean(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().toUpperCase().slice(0, 25); }
  function payload(B, amount, memo) {
    var s = tlv('00', '01') + tlv('01', '12') + tlv('38', tlv('00', 'A000000727') + tlv('01', tlv('00', B.bin) + tlv('01', B.acc)) + tlv('02', 'QRIBFTTA')) +
      tlv('53', '704') + tlv('54', String(Math.round(amount))) + tlv('58', 'VN') + (memo ? tlv('62', tlv('08', memo)) : '') + '6304';
    return s + crc(s);
  }
  function drawQR(box, amount, memo) {
    var B = C.bank;
    if (!B || !B.acc) { box.insertAdjacentHTML('beforeend', '<p class="status">Shop gửi số tài khoản nhận cọc qua Zalo.</p>'); return; }
    memo = memoClean(memo);
    box.insertAdjacentHTML('beforeend', '<div class="qr-img" id="qrImg" aria-label="Mã QR chuyển khoản cọc"></div><dl>' +
      '<div><dt>Ngân hàng</dt><dd>' + esc(B.bank) + '</dd></div>' +
      '<div><dt>Số tài khoản</dt><dd>' + esc(B.acc) + '<button type="button" class="cp" data-cp="' + esc(B.acc) + '">Sao chép</button></dd></div>' +
      '<div><dt>Chủ tài khoản</dt><dd>' + esc(B.name) + '</dd></div>' +
      '<div><dt>Số tiền</dt><dd>' + vnd(amount) + '</dd></div>' +
      '<div><dt>Nội dung</dt><dd>' + esc(memo) + '<button type="button" class="cp" data-cp="' + esc(memo) + '">Sao chép</button></dd></div></dl>');
    var go = function () {
      var q = window.qrcode(0, 'M'); q.addData(payload(B, amount, memo)); q.make();
      $('#qrImg').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    };
    if (window.qrcode) return go();
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
    s.onload = go; s.onerror = function () { $('#qrImg').outerHTML = '<p class="status">Không tải được mã QR, dùng số tài khoản bên dưới.</p>'; };
    document.head.appendChild(s);
  }

  renderCart();

  /* trang món: số đếm ảnh khi vuốt ngang (11/12/2026) */
  (function () {
    var g = document.getElementById('gal'), d = document.getElementById('gDem');
    if (!g || !d) return;
    var b = d.querySelector('b'), t = 0;
    g.addEventListener('scroll', function () {
      if (t) return;
      t = requestAnimationFrame(function () { t = 0; b.textContent = Math.round(g.scrollLeft / Math.max(1, g.clientWidth)) + 1; });
    }, { passive: true });
  })();
})();
