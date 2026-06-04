/* ============================================================
   SuperHippo.ai — shared chrome (header + footer) + behaviors
   Include on every page AFTER styles.css and the iconify script.
   Set <body data-page="..."> to highlight the active nav.
   ============================================================ */
(function () {
  const brand = `<a class="brand logo-link" href="index.html"><img src="assets/logo.svg" alt="SuperHippo" height="26" style="display:block;width:auto;max-width:180px"></a>`;
  const brandFooter = `<a class="brand logo-link" href="index.html" style="margin-bottom:16px"><img src="assets/logo.svg" alt="SuperHippo" height="26" style="display:block;width:auto;max-width:180px;filter:brightness(0) invert(1)"></a>`;

  const products = [
    ['Conversational Support','Bots, chat & calls in one shared inbox','ph:chats-circle-fill','conversational-support.html','#16449B','var(--wash-blue)'],
    ['AI Voice Agent','A human-like agent that handles every call','solar:phone-calling-rounded-bold','ai-voice-agent.html','#8A38F5','var(--wash-lilac)'],
    ['Engagement Automation','Automate journeys across every channel','solar:routing-2-bold','engagement-automation.html','#1C6F92','var(--wash-teal)'],
    ['Ticketing','Track, route and resolve every query','ph:ticket-fill','ticketing.html','#B5760F','var(--wash-amber)'],
    ['NOTP','Frictionless login over WhatsApp','solar:shield-check-bold','notp.html','#16A34A','#E4F6EA'],
    ['Help Center','A searchable self-service knowledge base','ph:book-open-text-fill','conversational-support.html#help','#16449B','var(--wash-blue)'],
  ];
  const useCases = [
    ['WhatsApp Marketing','whatsapp-marketing.html','ph:whatsapp-logo-fill'],
    ['Personalize Customer Journey','personalize-journey.html','solar:user-heart-rounded-bold'],
    ['Recover Abandoned Carts','abandoned-cart-recovery.html','solar:cart-large-2-bold'],
    ['Reduce Customer Churn','reduce-churn.html','solar:graph-down-bold'],
    ['Surveys','surveys.html','solar:clipboard-list-bold'],
    ['Loyalty Building','loyalty-building.html','solar:medal-ribbons-star-bold'],
    ['Customer Acquisition','customer-acquisition.html','solar:users-group-rounded-bold'],
  ];

  const ddProducts = `<div class="dropdown">${products.map(p=>`
    <a class="dd-link" href="${p[3]}">
      <span class="dd-ico" style="background:${p[5]};color:${p[4]}"><iconify-icon icon="${p[2]}"></iconify-icon></span>
      <span><span class="dd-title">${p[0]}</span><span class="dd-desc">${p[1]}</span></span>
    </a>`).join('')}</div>`;

  const ddUseCases = `<div class="dropdown" style="min-width:420px">${useCases.map(u=>`
    <a class="dd-link" href="${u[1]}">
      <span class="dd-ico" style="background:var(--wash-blue);color:var(--blue)"><iconify-icon icon="${u[2]}"></iconify-icon></span>
      <span><span class="dd-title">${u[0]}</span></span>
    </a>`).join('')}</div>`;

  const header = `
  <header class="site-header" id="siteHeader">
    <div class="wrap-wide">
      <nav class="nav">
        ${brand}
        <div class="nav-links">
          <div class="nav-item"><span class="nav-link" data-nav="products">Products <iconify-icon icon="ph:caret-down"></iconify-icon></span>${ddProducts}</div>
          <div class="nav-item"><span class="nav-link" data-nav="use-cases">Use Cases <iconify-icon icon="ph:caret-down"></iconify-icon></span>${ddUseCases}</div>
          <a class="nav-link" data-nav="integrations" href="integrations.html">Integrations</a>
          <a class="nav-link" data-nav="pricing" href="pricing.html">Pricing</a>
          <a class="nav-link" data-nav="resources" href="blogs.html">Resources</a>
        </div>
        <div class="nav-spacer"></div>
        <div class="nav-cta">
          <a class="btn btn-ghost" href="#" data-demo>Login</a>
          <a class="btn btn-blue" href="#" data-demo>Request a demo</a>
          <button class="btn btn-ghost menu-toggle" id="menuToggle" aria-label="Menu" style="padding:11px"><iconify-icon icon="ph:list" style="font-size:20px"></iconify-icon></button>
        </div>
      </nav>
    </div>
    <div class="mobile-menu" id="mobileMenu"></div>
  </header>`;

  const footerProducts = products.slice(0,5);
  const footer = `
  <footer class="site-footer">
    <div class="wrap-wide">
      <div class="footer-grid">
        <div class="footer-brand">
          ${brandFooter}
          <p style="font-size:14.5px;line-height:1.6;max-width:34ch;margin-top:6px">The AI-first customer engagement platform — voice agents, chat, ticketing and automation from a single dashboard.</p>
          <div class="footer-social" style="margin-top:22px">
            <a href="#" aria-label="X"><iconify-icon icon="ph:x-logo"></iconify-icon></a>
            <a href="#" aria-label="LinkedIn"><iconify-icon icon="ph:linkedin-logo"></iconify-icon></a>
            <a href="#" aria-label="YouTube"><iconify-icon icon="ph:youtube-logo"></iconify-icon></a>
            <a href="#" aria-label="Instagram"><iconify-icon icon="ph:instagram-logo"></iconify-icon></a>
          </div>
        </div>
        <div><h4>Products</h4><div class="footer-links">${footerProducts.map(p=>`<a href="${p[3]}">${p[0]}</a>`).join('')}</div></div>
        <div><h4>Use cases</h4><div class="footer-links">${useCases.map(u=>`<a href="${u[1]}">${u[0]}</a>`).join('')}</div></div>
        <div><h4>Company</h4><div class="footer-links"><a href="#">About Jungleworks</a><a href="blogs.html">Blog</a><a href="integrations.html">Integrations</a><a href="pricing.html">Pricing</a><a href="#" data-demo>Contact sales</a></div></div>
        <div><h4>Resources</h4><div class="footer-links"><a href="blogs.html">Blog</a><a href="#">Help center</a><a href="#">API docs</a><a href="#">Status</a><a href="#">Changelog</a></div></div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 SuperHippo.ai — a Jungleworks product. All rights reserved.</span>
        <span style="display:flex;gap:22px"><a href="#" style="color:inherit">Terms</a><a href="#" style="color:inherit">Privacy</a><a href="#" style="color:inherit">Cookies</a></span>
      </div>
    </div>
  </footer>`;

  // ---- inject ----
  function inject() {
    const h = document.createElement('div'); h.innerHTML = header;
    document.body.insertBefore(h.firstElementChild, document.body.firstChild);
    const f = document.createElement('div'); f.innerHTML = footer;
    document.body.appendChild(f.firstElementChild);

    // active nav
    const page = document.body.dataset.page;
    if (page) document.querySelectorAll('[data-nav="'+page+'"]').forEach(el=>{ el.style.color='var(--blue)'; el.style.background='rgba(22,68,155,.07)'; });

    // mobile menu content
    const mm = document.getElementById('mobileMenu');
    mm.innerHTML = `
      <div style="padding:14px 20px 28px;display:flex;flex-direction:column;gap:2px">
        ${products.map(p=>`<a href="${p[3]}" style="padding:13px 6px;font-weight:600;color:var(--ink);border-bottom:1px solid var(--line);display:flex;gap:10px;align-items:center"><iconify-icon icon="${p[2]}" style="color:${p[4]};font-size:20px"></iconify-icon>${p[0]}</a>`).join('')}
        <a href="integrations.html" style="padding:13px 6px;font-weight:600;color:var(--ink);border-bottom:1px solid var(--line)">Integrations</a>
        <a href="pricing.html" style="padding:13px 6px;font-weight:600;color:var(--ink);border-bottom:1px solid var(--line)">Pricing</a>
        <a href="blogs.html" style="padding:13px 6px;font-weight:600;color:var(--ink);border-bottom:1px solid var(--line)">Resources</a>
        <a class="btn btn-blue" href="#" data-demo style="margin-top:18px">Request a demo</a>
      </div>`;

    bind();
  }

  function bind() {
    const header = document.getElementById('siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    const mt = document.getElementById('menuToggle');
    const mm = document.getElementById('mobileMenu');
    if (mt) mt.addEventListener('click', () => mm.classList.toggle('open'));

    // demo buttons -> open modal
    document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openDemo(); }));

    // accordions
    document.querySelectorAll('.acc-q').forEach(q => q.addEventListener('click', () => {
      const item = q.closest('.acc-item');
      const a = item.querySelector('.acc-a');
      const open = item.classList.contains('open');
      item.classList.toggle('open', !open);
      a.style.maxHeight = open ? '0px' : a.querySelector('.acc-a-inner').scrollHeight + 'px';
    }));

    // reveal — content is visible by default; we only pre-hide below-the-fold
    // elements, then un-hide them as they scroll into view. This guarantees
    // above-the-fold content (hero) is never blank, even if effects stall.
    const vh0 = window.innerHeight || document.documentElement.clientHeight;
    const reveals = [...document.querySelectorAll('.reveal')];
    reveals.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top > vh0 * 0.9) el.classList.add('pre');
    });
    function showReveals() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      reveals.forEach(el => {
        if (!el.classList.contains('pre')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.88) el.classList.remove('pre');
      });
    }
    window.addEventListener('scroll', showReveals, { passive: true });
    window.addEventListener('resize', showReveals);
    setTimeout(showReveals, 50);

    // tabs
    document.querySelectorAll('[data-tabs]').forEach(group => {
      const btns = group.querySelectorAll('[data-tab]');
      const panels = document.querySelectorAll('[data-panel][data-group="'+group.dataset.tabs+'"]');
      btns.forEach(btn => btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        panels.forEach(p => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
      }));
    });
  }

  // demo modal
  function openDemo() {
    let m = document.getElementById('demoModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'demoModal'; m.className = 'dm-hidden';
      m.innerHTML = `
        <div class="dm-backdrop"></div>
        <div class="dm-card" role="dialog">
          <button class="dm-close" aria-label="Close"><iconify-icon icon="ph:x"></iconify-icon></button>
          <div class="dm-left">
            <span class="eyebrow no-rule">Talk to us</span>
            <h3 class="h-md" style="margin:10px 0 12px">See SuperHippo in action</h3>
            <p style="color:var(--body);font-size:15px">A product expert will walk you through voice agents, chat, ticketing and automation — tailored to your use case.</p>
            <ul class="check-list" style="margin-top:18px">
              <li><span class="ico"><iconify-icon icon="ph:check"></iconify-icon></span>30-minute personalized walkthrough</li>
              <li><span class="ico"><iconify-icon icon="ph:check"></iconify-icon></span>No credit card required</li>
              <li><span class="ico"><iconify-icon icon="ph:check"></iconify-icon></span>Free migration support</li>
            </ul>
          </div>
          <form class="dm-right" onsubmit="return false">
            <label>Full name<input required placeholder="Jordan Rivera"></label>
            <label>Work email<input required type="email" placeholder="you@company.com"></label>
            <label>Phone number<input placeholder="+1 (555) 000-0000"></label>
            <label>What do you need?<select><option>AI Voice Agent</option><option>Conversational Support</option><option>Ticketing</option><option>Engagement Automation</option><option>NOTP login</option></select></label>
            <button class="btn btn-blue btn-lg" style="width:100%;margin-top:4px" onclick="document.getElementById('demoModal').querySelector('.dm-right').innerHTML='<div style=\\'text-align:center;padding:40px 10px\\'><div style=\\'width:60px;height:60px;border-radius:50%;background:var(--wash-teal);color:var(--teal-deep);display:grid;place-items:center;margin:0 auto 16px;font-size:30px\\'>&#10003;</div><h3 class=&quot;h-sm&quot;>Thanks — you are all set</h3><p style=\\'margin-top:8px;color:var(--body)\\'>Our team will reach out within one business day.</p></div>'">Request a demo</button>
            <p style="font-size:12.5px;color:var(--muted);text-align:center">By submitting you agree to our terms & privacy policy.</p>
          </form>
        </div>`;
      document.body.appendChild(m);
      m.querySelector('.dm-backdrop').addEventListener('click', closeDemo);
      m.querySelector('.dm-close').addEventListener('click', closeDemo);
    }
    setTimeout(() => m.classList.remove('dm-hidden'), 20);
    document.body.style.overflow = 'hidden';
  }
  function closeDemo() { const m = document.getElementById('demoModal'); if (m) m.classList.add('dm-hidden'); document.body.style.overflow = ''; }
  window.openDemo = openDemo;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
