---
title: Իմ մասին
hide:
  - navigation
  - toc
---

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;600;800&display=swap');

.ab { --ink:#000; --card:#18181b; --line:#27272a; --mute:#a1a1aa;
  font-family:'Noto Sans Armenian','Roboto',sans-serif; }
.ab a { color:inherit; text-decoration:none; }

/* ---------- ՀԵՐՈՅ + ԲԵՅՋ ---------- */
.ab .top { display:grid; grid-template-columns:300px 1fr; gap:3rem; align-items:center;
  background:var(--card); border-radius:20px; padding:3rem; color:#fff; }
.ab .stage { perspective:900px; display:flex; justify-content:center; }
.ab .badge { position:relative; width:250px; background:#000; border:1px solid #3f3f46;
  border-radius:18px; padding:3.2rem 1.4rem 1.6rem; text-align:center;
  transform-style:preserve-3d; transition:transform .15s ease-out; overflow:hidden; }
.ab .badge::before { content:""; position:absolute; top:14px; left:50%; width:54px; height:8px;
  margin-left:-27px; border-radius:6px; background:var(--card); border:1px solid #3f3f46; }
.ab .badge::after { content:""; position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(115deg,transparent calc(var(--sx,30%) - 18%),rgba(255,255,255,.13) var(--sx,30%),transparent calc(var(--sx,30%) + 18%)); }
.ab .avatar { width:104px; height:104px; margin:0 auto 1.1rem; border-radius:50%;
  border:1px solid #3f3f46; background:var(--card); display:grid; place-items:center;
  font-weight:800; font-size:3.2rem; color:#fff; }
.ab .badge b { display:block; font-size:1.25rem; font-weight:800; }
.ab .badge small { display:block; color:var(--mute); margin-top:.3rem; font-size:.85rem; }
.ab .badge .rows { margin-top:1.3rem; border-top:1px solid var(--line); text-align:left; }
.ab .badge .rows div { display:flex; justify-content:space-between; gap:1rem;
  padding:.55rem 0; border-bottom:1px solid var(--line); font-size:.85rem; }
.ab .badge .rows span { color:var(--mute); }

.ab .intro h1 { font-weight:800; font-size:clamp(2.4rem,5.5vw,4.4rem); line-height:1.08;
  letter-spacing:-.02em; margin:0 0 1.3rem; color:#fff; }
.ab .intro p { color:var(--mute); font-size:1.05rem; line-height:1.85; max-width:36rem; margin:0 0 .9rem; }
.ab .intro p strong { color:#fff; font-weight:600; }

/* ---------- ԵՐԿՈՒ ՈՒՂԻ ---------- */
.ab h2 { font-weight:800; font-size:1.7rem; color:var(--ink); margin:3.5rem 0 .4rem; }
.ab .sub { color:#52525b; margin:0 0 1.5rem; }
.ab .paths { display:flex; gap:10px; height:340px; }
.ab .path { position:relative; flex:1; min-width:0; overflow:hidden; cursor:pointer;
  background:var(--card); color:#fff; border-radius:16px; padding:1.8rem; outline-offset:3px;
  transition:flex .45s cubic-bezier(.3,.7,.2,1); }
.ab .path.on, .ab .path:hover, .ab .path:focus-visible { flex:2.4; }
.ab .paths:hover .path.on:not(:hover) { flex:1; }
.ab .path .art { position:absolute; inset:0; opacity:.55; }
.ab .path.eng .art { background:
  linear-gradient(#27272a 1px,transparent 1px) 0 0/28px 28px,
  linear-gradient(90deg,#27272a 1px,transparent 1px) 0 0/28px 28px; }
.ab .path.ir .art { background:repeating-radial-gradient(circle at 85% 110%,
  transparent 0 22px,#27272a 22px 23px); }
.ab .path .txt { position:absolute; left:1.8rem; right:1.8rem; bottom:1.8rem; }
.ab .path b { display:block; font-size:1.6rem; font-weight:800; margin-bottom:.6rem; white-space:nowrap; }
.ab .path p { margin:0; color:var(--mute); line-height:1.75; max-width:26rem;
  opacity:0; max-height:0; transition:opacity .3s .1s, max-height .4s; }
.ab .path.on p, .ab .path:hover p, .ab .path:focus-visible p { opacity:1; max-height:12rem; }
.ab .paths:hover .path.on:not(:hover) p { opacity:0; max-height:0; }
.ab .bridge { color:#52525b; margin-top:1.2rem; line-height:1.8; max-width:42rem; }

/* ---------- ԺԱՄԱՆԱԿԱԳԻԾ ---------- */
.ab .tl { background:var(--card); border-radius:16px; padding:2.2rem 2rem 2rem; color:#fff; }
.ab .track { position:relative; height:2px; background:var(--line); margin:1.2rem 1rem 1.6rem; }
.ab .track i { position:absolute; left:0; top:0; height:2px; background:#fff; width:var(--p,0%); }
.ab .track em { position:absolute; top:-6px; width:14px; height:14px; border-radius:50%;
  background:var(--card); border:2px solid #fff; transform:translateX(-50%); }
.ab .track em.now { background:#fff; }
.ab .labels { display:flex; justify-content:space-between; gap:1rem; }
.ab .labels div { max-width:16rem; }
.ab .labels div:last-child { text-align:right; }
.ab .labels b { display:block; font-weight:600; }
.ab .labels span { color:var(--mute); font-size:.9rem; line-height:1.6; }

@media (max-width:820px) {
  .ab .top { grid-template-columns:1fr; padding:2rem 1.4rem; gap:2rem; }
  .ab .paths { flex-direction:column; height:auto; }
  .ab .path, .ab .path.on { flex:none; min-height:230px; }
  .ab .path p { opacity:1; max-height:none; }
  .ab .path .txt { position:relative; left:0; right:0; bottom:0; padding-top:5rem; }
  .ab .labels { flex-direction:column; }
  .ab .labels div:last-child { text-align:left; }
}
@media (prefers-reduced-motion:reduce) { .ab * { transition:none !important; } }
</style>

<div class="ab">

<section class="top">
  <div class="stage">
    <div class="badge" id="badge">
      <div class="avatar">Հ</div>
      <b>Հայկ Աբրահամյան</b>
      <small>Fab Academy 2026</small>
      <div class="rows">
        <div><span>Տարիք</span><strong>18</strong></div>
        <div><span>Դպրոց</span><strong>ԴԿԴ</strong></div>
        <div><span>Fab Lab-ում</span><strong>2026 սեպտեմբերից</strong></div>
      </div>
    </div>
  </div>
  <div class="intro">
    <h1>Ես Հայկն եմ։</h1>
    <p>Ես <strong>18 տարեկան</strong> եմ և սովորում եմ <strong>Դիլիջանի Կենտրոնական Դպրոցում (ԴԿԴ)</strong>։</p>
    <p>Ինձ հետաքրքրում են երկու թվացյալ տարբեր բան՝ <strong>ինժեներիան</strong> և <strong>միջազգային հարաբերությունները</strong>։ 2026 թվականի սեպտեմբերին միացել եմ Fab Lab-ին, որտեղ սովորում եմ գաղափարները դարձնել իրական իրեր։</p>
  </div>
</section>

<h2>Երկու ուղի</h2>
<p class="sub">Մկնիկը տար վրան կամ սեղմիր։</p>
<div class="paths" id="paths">
  <div class="path eng on" tabindex="0">
    <div class="art"></div>
    <div class="txt"><b>Ինժեներիա</b>
      <p>Սիրում եմ հասկանալ, թե ինչպես են իրերը աշխատում, և կառուցել դրանք ինքս՝ նախագծից մինչև պատրաստի սարք։</p></div>
  </div>
  <div class="path ir" tabindex="0">
    <div class="art"></div>
    <div class="txt"><b>Միջազգային հարաբերություններ</b>
      <p>Հետաքրքրում է, թե ինչպես են երկրները համագործակցում, բանակցում և լուծում ընդհանուր խնդիրները։</p></div>
  </div>
</div>
<p class="bridge">Երկուսն էլ նույն հարցն են տալիս՝ ինչպես է աշխատում մի բարդ համակարգ, և ինչպես կարելի է այն ավելի լավը դարձնել։</p>

<h2>Ճանապարհս մինչ այժմ</h2>
<div class="tl">
  <div class="track" id="track"><i></i>
    <em style="left:0"></em><em class="now" id="nowdot" style="left:0"></em></div>
  <div class="labels">
    <div><b>2026 սեպտեմբեր</b><span>Միացա Fab Lab-ին։</span></div>
    <div><b>Այսօր՝ <span id="days" style="color:#fff;font-weight:800"></span> օր անց</b><span>Շարունակում եմ սովորել և ստեղծել։</span></div>
  </div>
</div>

</div>

<script>
(function () {
  // Fab Lab-ին միանալու օրը (փոխիր ճիշտ ամսաթվով)
  var START = new Date('2026-09-01');
  var END_WEEKS = 20;

  // Բեյջի թեքում
  var b = document.getElementById('badge');
  if (b && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var s = b.parentElement;
    s.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      b.style.transform = 'rotateY(' + (x * 18) + 'deg) rotateX(' + (-y * 14) + 'deg)';
      b.style.setProperty('--sx', (x + .5) * 100 + '%');
    });
    s.addEventListener('pointerleave', function () { b.style.transform = ''; b.style.setProperty('--sx', '30%'); });
  }

  // Ուղիների ընտրություն սեղմելով (հեռախոսի համար)
  var ps = document.querySelectorAll('#paths .path');
  ps.forEach(function (p) {
    p.addEventListener('click', function () {
      ps.forEach(function (q) { q.classList.remove('on'); }); p.classList.add('on');
    });
  });

  // Օրերի հաշվիչ + առաջընթաց
  var days = Math.max(0, Math.floor((Date.now() - START) / 864e5));
  var pct = Math.min(100, days / (END_WEEKS * 7) * 100);
  document.getElementById('days').textContent = days;
  var t = document.getElementById('track');
  t.style.setProperty('--p', pct + '%');
  document.getElementById('nowdot').style.left = pct + '%';
})();
</script>
