Հայկ Աբրահամյան-ՖաբԴպրոց
title: Գլխավոր
hide:
  - navigation
  - toc
---

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;600;800&display=swap');

.hx { --ink:#000; --card:#18181b; --line:#27272a; --mute:#a1a1aa;
  font-family:'Noto Sans Armenian','Roboto',sans-serif; }
.hx a { color:inherit; text-decoration:none; }

/* ---------- HERO: lazer-փորագրվող կետային ցանց ---------- */
.hx .hero { position:relative; overflow:hidden; background:var(--card);
  border-radius:20px; padding:4.5rem 3rem 3.5rem; color:#fff; min-height:480px; }
.hx .hero canvas { position:absolute; inset:0; width:100%; height:100%; }
.hx .hero > *:not(canvas) { position:relative; pointer-events:none; }
.hx .hero .btns, .hx .hero .btns a { pointer-events:auto; }
.hx .name { font-weight:800; font-size:clamp(2.6rem,7vw,5.6rem); line-height:1.05;
  letter-spacing:-.02em; margin:0 0 1.5rem; color:#fff; }
.hx .lead { max-width:34rem; font-size:1.05rem; line-height:1.8; color:var(--mute); margin:0 0 2.2rem; }
.hx .btns { display:flex; gap:.8rem; flex-wrap:wrap; }
.hx .btn { padding:.85rem 1.4rem; border-radius:10px; font-weight:600; font-size:.95rem;
  background:#fff; color:#000; transition:transform .15s; }
.hx .btn.alt { background:transparent; color:#fff; border:1px solid #3f3f46; }
.hx .btn:hover { transform:translateY(-2px); }

/* ---------- ՇԵՐՏԵՐ: 20 շաբաթ = 20 շերտ ---------- */
.hx .layers { margin:3.5rem 0 1rem; }
.hx .layers h2 { font-weight:800; font-size:1.7rem; color:var(--ink); margin:0 0 .4rem; }
.hx .layers p { color:#52525b; margin:0 0 1.6rem; }
.hx .stack { display:grid; grid-template-columns:repeat(20,1fr); gap:6px; align-items:end;
  height:190px; background:var(--card); border-radius:16px; padding:1.2rem 1.2rem 0; }
.hx .layer { position:relative; display:block; border-radius:4px 4px 0 0;
  border:1px solid #3f3f46; border-bottom:0; background:transparent;
  height:var(--h); transition:background .2s, transform .2s; }
.hx .layer.done { background:#fff; border-color:#fff; }
.hx .layer:hover { transform:scaleY(1.06); transform-origin:bottom; background:#d4d4d8; }
.hx .layer span { position:absolute; bottom:calc(100% + 8px); left:50%; transform:translateX(-50%);
  background:#fff; color:#000; font-size:.75rem; font-weight:600; padding:.2rem .5rem;
  border-radius:6px; white-space:nowrap; opacity:0; pointer-events:none; transition:opacity .15s; }
.hx .layer:hover span { opacity:1; }
.hx .legend { display:flex; gap:1.4rem; margin-top:.8rem; font-size:.85rem; color:#52525b; }
.hx .legend i { display:inline-block; width:10px; height:10px; border-radius:2px; margin-right:.4rem;
  border:1px solid #71717a; vertical-align:-1px; }
.hx .legend i.f { background:#18181b; border-color:#18181b; }

/* ---------- ՍԿԶԲՈՒՆՔ ---------- */
.hx .creed { display:grid; grid-template-columns:repeat(3,1fr); margin:3rem 0 1rem;
  background:var(--card); border-radius:16px; color:#fff; overflow:hidden; }
.hx .creed div { padding:2rem; border-left:1px solid var(--line); }
.hx .creed div:first-child { border-left:0; }
.hx .creed b { display:block; font-size:1.5rem; font-weight:800; margin-bottom:.5rem; }
.hx .creed span { color:var(--mute); line-height:1.7; font-size:.95rem; }

@media (max-width:768px) {
  .hx .hero { padding:3rem 1.4rem 2.5rem; }
  .hx .creed { grid-template-columns:1fr; }
  .hx .creed div { border-left:0; border-top:1px solid var(--line); }
  .hx .creed div:first-child { border-top:0; }
  .hx .stack { gap:3px; padding:1rem .7rem 0; }
}
@media (prefers-reduced-motion:reduce) { .hx * { transition:none !important; } }
</style>

<div class="hx">

<section class="hero" id="hero">
  <canvas id="grid" aria-hidden="true"></canvas>
  <h1 class="name">Հայկ<br>Աբրահամյան</h1>
  <p class="lead">Ես 16 տարեկան եմ, սովորում եմ Դիլիջանի Կենտրոնական դպրոցում։ Այս կայքում հավաքել եմ իմ շաբաթական աշխատանքները, փորձերը և նախագծերը՝ Fab Academy 2026։</p>
  <div class="btns">
    <a class="btn" href="assignments/">Դիտել առաջադրանքները</a>
    <a class="btn alt" href="about/">Իմ մասին</a>
  </div>
</section>

<section class="layers">
  <h2>20 շաբաթ՝ 20 շերտ</h2>
  <p>Ինչպես 3D տպիչը, ես էլ ամեն շաբաթ մի նոր շերտ եմ ավելացնում։ Սեղմիր շերտի վրա՝ շաբաթը բացելու համար։</p>
  <div class="stack" id="stack"></div>
  <div class="legend"><span><i class="f"></i>արված է</span><span><i></i>առջևում է</span></div>
</section>

<section class="creed">
  <div><b>Փորձել</b><span>Նոր գաղափարներ և տեխնոլոգիաներ։</span></div>
  <div><b>Ստեղծել</b><span>Գաղափարները դարձնել իրական նախագծեր։</span></div>
  <div><b>Սովորել</b><span>Ամեն աշխատանքից վերցնել նոր փորձ, այդ թվում՝ սխալներից։</span></div>
</section>

</div>

<script>
(function () {
  /* ====== ՓՈԽԻՐ ՍԱ ====== */
  var DONE = 4;     // քանի շաբաթ է արդեն արված
  var TOTAL = 20;
  /* ======================= */

  var stack = document.getElementById('stack');
  if (stack) {
    stack.innerHTML = '';
    for (var i = 1; i <= TOTAL; i++) {
      var n = String(i).padStart(2, '0');
      var a = document.createElement('a');
      a.className = 'layer' + (i <= DONE ? ' done' : '');
      a.href = 'assignments/week' + n + '/';
      a.style.setProperty('--h', (30 + (i / TOTAL) * 65) + '%');
      a.innerHTML = '<span>Շաբաթ ' + i + '</span>';
      stack.appendChild(a);
    }
  }

  var c = document.getElementById('grid');
  if (!c) return;
  var hero = document.getElementById('hero'), ctx = c.getContext('2d');
  var mx = -999, my = -999, W, H, dpr = window.devicePixelRatio || 1, GAP = 26;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() {
    W = hero.clientWidth; H = hero.clientHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var x = GAP / 2; x < W; x += GAP) {
      for (var y = GAP / 2; y < H; y += GAP) {
        var d = Math.hypot(x - mx, y - my), t = Math.max(0, 1 - d / 160);
        ctx.fillStyle = 'rgba(255,255,255,' + (0.09 + t * 0.85) + ')';
        ctx.beginPath(); ctx.arc(x, y, 1.2 + t * 2.2, 0, 6.283); ctx.fill();
      }
    }
  }
  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    if (!still) requestAnimationFrame(draw);
  });
  hero.addEventListener('pointerleave', function () { mx = my = -999; draw(); });
  window.addEventListener('resize', size);
  size();
})();
</script>
