(function () {
  'use strict';
  var root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var clamp = function (n) { return Math.max(0, Math.min(1, n)); };

  /* 제목이 하늘에서 한 글자씩 내려앉습니다 */
  var title = $('.say h1');
  if (title && !calm.matches) {
    var text = title.textContent, i = 0;
    title.setAttribute('aria-label', text);
    title.textContent = '';
    text.split(' ').forEach(function (word, n) {
      if (n) title.appendChild(document.createTextNode(' '));
      var w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      word.split('').forEach(function (ch) {
        var c = document.createElement('span');
        c.className = 'c';
        c.style.setProperty('--i', i++);
        c.textContent = ch;
        w.appendChild(c);
      });
      title.appendChild(w);
    });
  }

  /* 댓글: 낮과 밤에 맞는 색으로 불러옵니다 */
  var theme = function () { return root.dataset.sky === 'night' ? 'github-dark' : 'github-light'; };
  var box = $('.talk-box');
  if (box) {
    var u = document.createElement('script');
    u.src = 'https://utteranc.es/client.js';
    u.async = true;
    u.crossOrigin = 'anonymous';
    u.setAttribute('repo', box.dataset.repo);
    u.setAttribute('issue-term', 'url');
    u.setAttribute('theme', theme());
    box.appendChild(u);
    /* 댓글창은 늦게 열리므로, 준비됐다는 신호를 받으면 지금 하늘에 다시 맞춥니다 */
    var shown = u.getAttribute('theme');
    addEventListener('message', function (e) {
      if (e.origin !== 'https://utteranc.es' || shown === theme()) return;
      shown = theme();
      e.source.postMessage({ type: 'set-theme', theme: shown }, e.origin);
    });
  }

  /* 낮하늘과 밤하늘 */
  var sw = $('.sky-switch');
  function label() { sw.setAttribute('aria-label', root.dataset.sky === 'night' ? '낮하늘로 바꾸기' : '밤하늘로 바꾸기'); }
  function flip() {
    root.dataset.sky = root.dataset.sky === 'night' ? 'day' : 'night';
    try { localStorage.setItem('sky', root.dataset.sky); } catch (e) {}
    label();
    stars();
    var f = $('.utterances-frame');
    if (f) f.contentWindow.postMessage({ type: 'set-theme', theme: theme() }, 'https://utteranc.es');
  }
  if (sw) {
    sw.hidden = false;
    label();
    sw.addEventListener('click', function () {
      if (!document.startViewTransition || calm.matches) return flip();
      var r = sw.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.classList.add('switching');
      var t = document.startViewTransition(flip);
      t.ready.then(function () {
        root.animate({ clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + far + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 800, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () {});
      var done = function () { root.classList.remove('switching'); };
      t.finished.then(done, done);
    });
  }

  /* 별: 밤이고 첫 화면이 보일 때만 그립니다 */
  var cv = $('.stars'), pts = [], raf = 0, seen = true, shot = null, nextShot = 0;
  function size() {
    if (!cv) return;
    var d = Math.min(devicePixelRatio || 1, 2);
    cv.width = cv.clientWidth * d;
    cv.height = cv.clientHeight * d;
    pts = [];
    var n = Math.min(420, Math.max(90, Math.round(cv.clientWidth * cv.clientHeight / 1300)));
    for (var k = 0; k < n; k++) pts.push({ x: Math.random(), y: Math.random(), r: (0.45 + Math.pow(Math.random(), 4) * 1.5) * d, p: Math.random() * 6.3, s: 0.4 + Math.random() * 1.3 });
  }
  function draw(t) {
    raf = 0;
    var g = cv.getContext('2d'), W = cv.width, H = cv.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#eef5ff';
    pts.forEach(function (s) {
      g.globalAlpha = calm.matches ? 0.8 : 0.5 + 0.45 * Math.sin(s.p + t / 1000 * s.s);
      g.beginPath();
      g.arc(s.x * W, s.y * H, s.r, 0, 6.3);
      g.fill();
    });
    if (calm.matches) return;
    if (!shot && t > nextShot) {
      if (nextShot) shot = { t: t, x: 0.25 + Math.random() * 0.6, y: 0.05 + Math.random() * 0.3 };
      nextShot = t + 4000 + Math.random() * 5000;
    }
    if (shot) {
      var q = (t - shot.t) / 900;
      if (q >= 1) shot = null;
      else {
        var L = Math.max(W * 0.22, 160), x = shot.x * W - q * L, y = shot.y * H + q * L * 0.45, tail = L * 0.45;
        var gr = g.createLinearGradient(x, y, x + tail, y - tail * 0.45);
        gr.addColorStop(0, 'rgba(255,255,255,1)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.globalAlpha = Math.sin(q * Math.PI);
        g.strokeStyle = gr;
        g.lineWidth = Math.max(1.5, W / 900);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + tail, y - tail * 0.45); g.stroke();
      }
    }
    stars();
  }
  function stars() {
    if (cv && !raf && seen && !document.hidden && root.dataset.sky === 'night') raf = requestAnimationFrame(draw);
  }
  if (cv) {
    size();
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; stars(); }).observe(cv);
    document.addEventListener('visibilitychange', stars);
    calm.addEventListener('change', stars);
    stars();
  }

  /* 사진이 화면에 들어올 때 펼쳐집니다 */
  if ('IntersectionObserver' in window && !calm.matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.firstElementChild.classList.remove('wait'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    all('.entry.has-photo a').forEach(function (a) {
      if (a.getBoundingClientRect().top < innerHeight) return;
      a.firstElementChild.classList.add('wait');
      io.observe(a);
    });
  }

  /* 스크롤: 하늘의 깊이, 파노라마 둘러보기, 사진의 느린 이동, 읽은 위치 */
  var sky = $('.hero .sky'), say = $('.say'), pan = $('.pan'), bar = $('.progress'), body = $('.prose');
  var shots = all('.frame img').filter(function (im) { return !/\.png$/i.test(im.src); }), tick = 0, mine = false, held = false;
  function place() {
    tick = 0;
    var vh = innerHeight, y = scrollY;
    if (bar && body) {
      var b = body.getBoundingClientRect();
      bar.style.transform = 'scaleX(' + clamp((vh * 0.6 - b.top) / Math.max(1, b.height)) + ')';
    }
    if (calm.matches) return;
    if (sky && y < vh * 1.3) {
      sky.style.transform = 'translateY(' + y * 0.28 + 'px)';
      say.style.transform = 'translateY(' + y * 0.12 + 'px)';
      say.style.opacity = 1 - clamp(y / (vh * 0.65));
    }
    if (pan && !mine) {
      var r = pan.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) pan.scrollLeft = clamp((vh - r.top) / (vh + r.height)) * (pan.scrollWidth - pan.clientWidth);
    }
    shots.forEach(function (im) {
      var f = im.parentNode.getBoundingClientRect();
      if (f.bottom < 0 || f.top > vh) return;
      im.style.transform = 'scale(1.1) translateY(' + ((f.top + f.height / 2 - vh / 2) / (vh + f.height) * -8) + '%)';
    });
  }
  function ask() { if (!tick) tick = requestAnimationFrame(place); }
  addEventListener('scroll', ask, { passive: true });
  addEventListener('load', ask);
  var wide = innerWidth;
  addEventListener('resize', function () { if (innerWidth !== wide) { wide = innerWidth; size(); stars(); } ask(); });
  place();

  /* 파노라마를 직접 잡아끌면 스크롤이 더는 움직이지 않습니다 */
  if (pan) {
    var sx = 0, sl = 0;
    pan.addEventListener('touchstart', function () { mine = true; }, { passive: true });
    pan.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) mine = true; }, { passive: true });
    pan.addEventListener('keydown', function (e) { if (/^Arrow(Left|Right)$/.test(e.key)) mine = true; });
    pan.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button) return;
      mine = held = true; sx = e.clientX; sl = pan.scrollLeft;
      pan.classList.add('held'); pan.setPointerCapture(e.pointerId);
    });
    pan.addEventListener('pointermove', function (e) { if (held) pan.scrollLeft = sl - (e.clientX - sx); });
    ['pointerup', 'pointercancel'].forEach(function (n) { pan.addEventListener(n, function () { held = false; pan.classList.remove('held'); }); });
  }

  /* 만든 것: 마우스를 따라 액자가 기웁니다 */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    all('.works a').forEach(function (a) {
      var f = a.querySelector('.frame');
      if (!f) return;
      a.addEventListener('pointermove', function (e) {
        if (calm.matches) return;
        var r = a.getBoundingClientRect();
        f.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 7 + 'deg');
        f.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 7 + 'deg');
      });
      a.addEventListener('pointerleave', function () { f.style.removeProperty('--rx'); f.style.removeProperty('--ry'); });
    });
  }

  /* 글 속 사진을 누르면 크게 봅니다 */
  var pics = all('.prose p img');
  if (pics.length && window.HTMLDialogElement) {
    var dlg = document.createElement('dialog'), close = document.createElement('button'), big = document.createElement('img');
    dlg.className = 'viewer';
    dlg.setAttribute('aria-label', '사진 크게 보기');
    close.type = 'button';
    close.setAttribute('aria-label', '닫기');
    close.appendChild(big); dlg.appendChild(close); document.body.appendChild(dlg);
    close.addEventListener('click', function () { dlg.close(); });
    pics.forEach(function (im) {
      if (im.closest('a')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'zoom';
      b.setAttribute('aria-label', '크게 보기: ' + im.alt);
      im.parentNode.insertBefore(b, im);
      b.appendChild(im);
      b.addEventListener('click', function () { big.src = im.src; big.alt = im.alt; dlg.showModal(); });
    });
  }
})();
