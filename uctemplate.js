/* ============================================================
   SuperHippo.ai — use-case page renderer
   Define window.UC = { ... } BEFORE loading this script.
   Renders into <main id="ucRoot">. components.js handles chrome.
   ============================================================ */
(function () {
  const U = window.UC || {};
  const accent = U.accent || 'var(--blue)';
  const wash = U.wash || 'var(--wash-blue)';

  /* ---- helpers ---- */
  const chk = t => `<li class="check-list-item"><span class="ico"><iconify-icon icon="ph:check"></iconify-icon></span>${t}</li>`;
  const stat = (n,l) => `<div style="text-align:center"><div class="stat-num" style="font-size:clamp(36px,4vw,56px)">${n}</div><p class="muted" style="font-size:14px;margin-top:6px">${l}</p></div>`;

  /* ---- HERO ---- */
  const hero = `
  <section class="bg-paper" style="overflow:hidden">
    <div class="wrap-wide" style="padding-top:72px;padding-bottom:72px">
      <div class="split" style="gap:60px;align-items:center">
        <div class="reveal">
          <span class="chip" style="background:${wash};color:${accent};margin-bottom:20px"><iconify-icon icon="${U.icon}"></iconify-icon> ${U.category}</span>
          <h1 class="display" style="font-size:clamp(36px,5vw,62px)">${U.title}</h1>
          <p class="lede measure-wide" style="margin-top:22px">${U.sub}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px">
            <a class="btn btn-blue btn-lg" href="#" data-demo>Get in touch</a>
            <a class="btn btn-ghost btn-lg" href="#features">See how it works</a>
          </div>
        </div>
        <div class="reveal reveal-d2" style="display:grid;place-items:center">${U.heroMock || ''}</div>
      </div>
    </div>
  </section>`;

  /* ---- STATS ---- */
  const statsSection = U.stats ? `
  <section class="sec-sm bg-white">
    <div class="wrap-wide">
      <div class="grid-4 reveal" style="text-align:center">${U.stats.map(s=>stat(s[0],s[1])).join('')}</div>
    </div>
  </section>` : '';

  /* ---- OFFERINGS ---- */
  const offeringsSection = U.offerings ? `
  <section class="sec bg-paper" id="features">
    <div class="wrap-wide">
      <div class="center reveal" style="margin-bottom:48px">
        <span class="eyebrow">${U.offeringsEyebrow||'Our offerings'}</span>
        <h2 class="h-xl" style="margin:14px auto 0;max-width:22ch">${U.offeringsTitle}</h2>
        ${U.offeringsSub ? `<p class="lede muted measure-wide" style="margin:16px auto 0">${U.offeringsSub}</p>` : ''}
      </div>
      <div class="grid-3 reveal">${U.offerings.map(o=>`
        <div class="card card-hover">
          <div class="feature-ico" style="background:${o.wash||wash};color:${o.color||accent}"><iconify-icon icon="${o.icon}"></iconify-icon></div>
          <h3 class="h-sm" style="margin:18px 0 10px">${o.title}</h3>
          <p style="font-size:14.5px;color:var(--body)">${o.body}</p>
          ${o.tags ? `<div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:16px">${o.tags.map(t=>`<span class="tag" style="background:var(--paper);border:1px solid var(--line);color:var(--muted)">${t}</span>`).join('')}</div>` : ''}
        </div>`).join('')}</div>
    </div>
  </section>` : '';

  /* ---- FEATURE DEEP DIVES ---- */
  const deepDives = (U.deepDives||[]).map((d,i)=>`
  <section class="sec ${i%2===0?'bg-white':'bg-paper'}">
    <div class="wrap-wide">
      <div class="split" ${d.flip?'style="direction:rtl"':''}>
        <div class="reveal" ${d.flip?'style="direction:ltr"':''}>
          <span class="chip" style="background:${d.wash||wash};color:${d.color||accent};margin-bottom:16px">${d.chip}</span>
          <h2 class="h-lg" style="margin-bottom:14px">${d.title}</h2>
          <p class="lede" style="margin-bottom:20px">${d.body}</p>
          <ul class="check-list">${d.bullets.map(chk).join('')}</ul>
        </div>
        <div class="reveal reveal-d2" ${d.flip?'style="direction:ltr"':''}>${d.mock}</div>
      </div>
    </div>
  </section>`).join('');

  /* ---- TESTIMONIAL ---- */
  const testimonial = U.testimonial ? `
  <section class="sec bg-paper">
    <div class="wrap" style="max-width:760px;text-align:center">
      <div class="reveal">
        <blockquote style="font-family:var(--display);font-weight:700;font-size:clamp(20px,2.6vw,28px);color:var(--ink);letter-spacing:-.02em;line-height:1.35;margin:0 0 24px">"${U.testimonial.quote}"</blockquote>
        <div style="display:flex;align-items:center;gap:13px;justify-content:center">
          <div style="width:48px;height:48px;border-radius:50%;background:${U.testimonial.avBg||'linear-gradient(135deg,#2F9CC0,#16449B)'};color:#fff;display:grid;place-items:center;font-weight:700">${U.testimonial.initials}</div>
          <div style="text-align:left"><div style="font-weight:700;color:var(--ink)">${U.testimonial.name}</div><div style="font-size:13.5px;color:var(--muted)">${U.testimonial.role}</div></div>
        </div>
      </div>
    </div>
  </section>` : '';

  /* ---- CTA ---- */
  const cta = `
  <section class="sec bg-ink center"><div class="wrap"><div class="reveal">
    <h2 class="display" style="font-size:clamp(32px,4.6vw,52px);max-width:20ch;margin:0 auto 18px">${U.ctaTitle}</h2>
    <p class="lede" style="color:#A9B7C8;max-width:48ch;margin:0 auto 30px">${U.ctaSub}</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a class="btn btn-white btn-lg" href="#" data-demo>Request a demo</a>
      <a class="btn btn-ghost btn-lg" href="pricing.html" style="color:#fff;border-color:rgba(255,255,255,.25)">See pricing</a>
    </div>
  </div></div></section>`;

  document.getElementById('ucRoot').innerHTML = hero + statsSection + offeringsSection + deepDives + testimonial + cta;
})();
