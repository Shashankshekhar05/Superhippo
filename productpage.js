/* ============================================================
   SuperHippo — product page renderer.
   Define window.PAGE = {...} BEFORE loading this script.
   Renders into <main id="ppRoot">. components.js handles chrome.
   ============================================================ */
(function () {
  const P = window.PAGE || {};
  const accent = P.accentVar || 'var(--blue)';
  const wash = P.washVar || 'var(--wash-blue)';

  const stat = s => `<div><div class="stat-num" style="font-size:34px">${s[0]}</div><p class="muted" style="font-size:13.5px">${s[1]}</p></div>`;
  const check = b => `<li><span class="ico"><iconify-icon icon="ph:check"></iconify-icon></span>${b}</li>`;

  const hero = `
  <section class="bg-paper" style="overflow:hidden">
    <div class="wrap-wide" style="padding-top:64px;padding-bottom:72px">
      <div class="split" style="gap:56px">
        <div class="reveal">
          <span class="chip" style="background:${wash};color:${accent};margin-bottom:20px"><iconify-icon icon="${P.icon}"></iconify-icon> ${P.eyebrow}</span>
          <h1 class="display" style="font-size:clamp(38px,5vw,64px)">${P.title}</h1>
          <p class="lede measure-wide" style="margin-top:22px">${P.sub}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px">
            <a class="btn btn-blue btn-lg" href="#" data-demo>Request a demo</a>
            <a class="btn btn-ghost btn-lg" href="#features">Explore features</a>
          </div>
          ${P.stats ? `<div style="display:flex;gap:26px;margin-top:30px;flex-wrap:wrap">${P.stats.map(stat).join('')}</div>` : ''}
        </div>
        <div class="reveal reveal-d2" style="display:grid;place-items:center">${P.heroMock}</div>
      </div>
    </div>
  </section>`;

  const pillars = `
  <section class="sec bg-white" id="features">
    <div class="wrap-wide">
      <div class="center reveal" style="margin-bottom:48px"><span class="eyebrow">${P.pillarsEyebrow||'Capabilities'}</span><h2 class="h-xl" style="margin:14px auto 0;max-width:20ch">${P.pillarsTitle}</h2></div>
      <div class="grid-3 reveal">${P.pillars.map(p=>`<div class="card card-hover"><div class="feature-ico" style="background:${p.wash||wash};color:${p.color||accent}"><iconify-icon icon="${p.icon}"></iconify-icon></div><h3 class="h-sm" style="margin:18px 0 9px">${p.title}</h3><p style="font-size:14.5px;color:var(--body)">${p.body}</p></div>`).join('')}</div>
    </div>
  </section>`;

  const deepdives = (P.deepDives||[]).map((d,i)=>`
  <section class="sec ${i%2===0?'bg-paper':'bg-white'}">
    <div class="wrap-wide">
      <div class="split" ${d.flip?'style="direction:rtl"':''}>
        <div class="reveal" ${d.flip?'style="direction:ltr"':''}>
          <span class="chip" style="margin-bottom:16px;background:${d.wash||wash};color:${d.color||accent}">${d.chip}</span>
          <h2 class="h-lg" style="margin-bottom:14px">${d.title}</h2>
          <p class="lede" style="margin-bottom:20px">${d.body}</p>
          <ul class="check-list">${d.bullets.map(check).join('')}</ul>
        </div>
        <div class="reveal reveal-d2" ${d.flip?'style="direction:ltr"':''}>${d.mock}</div>
      </div>
    </div>
  </section>`).join('');

  const band = P.band ? `
  <section class="sec bg-ink"><div class="wrap-wide">
    <div class="center reveal" style="margin-bottom:48px"><span class="eyebrow">${P.band.eyebrow}</span><h2 class="h-xl" style="margin:14px auto 0;max-width:22ch">${P.band.title}</h2></div>
    <div class="grid-4 reveal">${P.band.items.map(it=>`<div style="text-align:center"><div class="stat-num">${it[0]}</div><p style="color:#93A1B3;margin-top:8px;font-size:15px">${it[1]}</p></div>`).join('')}</div>
  </div></section>` : '';

  const faq = P.faqs ? `
  <section class="sec bg-paper"><div class="wrap" style="max-width:860px">
    <div class="center reveal" style="margin-bottom:24px"><span class="eyebrow">FAQ</span><h2 class="h-xl" style="margin:14px auto 0">${P.faqTitle||'Questions, answered'}</h2></div>
    <div class="reveal">${P.faqs.map(f=>`<div class="acc-item"><button class="acc-q">${f[0]}<iconify-icon icon="ph:plus"></iconify-icon></button><div class="acc-a"><div class="acc-a-inner">${f[1]}</div></div></div>`).join('')}</div>
  </div></section>` : '';

  const cta = `
  <section class="sec bg-ink center"><div class="wrap"><div class="reveal">
    <h2 class="display" style="font-size:clamp(32px,4.6vw,52px);max-width:20ch;margin:0 auto 18px">${P.ctaTitle}</h2>
    <p class="lede" style="color:#A9B7C8;max-width:48ch;margin:0 auto 30px">${P.ctaSub}</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn btn-white btn-lg" href="#" data-demo>Request a demo</a><a class="btn btn-ghost btn-lg" href="pricing.html" style="color:#fff;border-color:rgba(255,255,255,.25)">See pricing</a></div>
  </div></div></section>`;

  document.getElementById('ppRoot').innerHTML = hero + pillars + deepdives + band + faq + cta;
})();
