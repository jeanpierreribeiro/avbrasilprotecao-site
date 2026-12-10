(function () {
'use strict';
/* ==========================================================================
   Páginas de destino de anúncio (simular proteção) — comportamento e animação
   Script próprio, para não depender das faixas da página principal (js/app.js não é carregado aqui).
   Sem JS: tudo aparece, e cada botão já abre o WhatsApp com a mensagem certa (href gerado no HTML).
   ========================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HDR = () => (innerWidth < 640 ? 68 : 80);
const { CONFIG, WA_MESSAGES, applyConfig } = window.AVB;
const isPh = (v) => !v || (typeof v === 'string' && v.startsWith('{{'));
let lenis = null;

applyConfig();

/* ---------- Origem do anúncio (utm_*): vai numa linha curta no fim da mensagem ---------- */
const origin = (() => {
  const clean = (v) => String(v || '').replace(/[^\p{L}\p{N} ._\-/]/gu, '').trim().slice(0, 40);
  let o = null;
  try { o = JSON.parse(sessionStorage.getItem('avb-utm') || 'null'); } catch (e) { /* sem storage */ }
  const q = new URLSearchParams(location.search);
  if (q.get('utm_source') || q.get('utm_campaign')) {
    o = { s: clean(q.get('utm_source')), c: clean(q.get('utm_campaign')) };
    try { sessionStorage.setItem('avb-utm', JSON.stringify(o)); } catch (e) { /* ok */ }
  }
  if (!o || !(o.s || o.c)) return '';
  return 'Origem: ' + [o.s, o.c].filter(Boolean).join(' / ');
})();

const phone = () => (isPh(CONFIG.WHATSAPP) ? '' : CONFIG.WHATSAPP.replace(/\D/g, ''));
const waUrl = (text) => `https://wa.me/${phone()}?text=${encodeURIComponent(text)}`;
const withOrigin = (text) => (origin ? `${text}\n${origin}` : text);
const setWa = (a, key) => { a.href = waUrl(withOrigin(WA_MESSAGES[key] || WA_MESSAGES.padrao)); a.target = '_blank'; a.rel = 'noopener'; };
$$('[data-wa]').forEach((a) => { if (!a.hasAttribute('data-sim-opt') && !a.hasAttribute('data-sim-go')) setWa(a, a.dataset.wa); });

/* ---------- Simulador: escolhe o veículo, completa (opcional) e abre o WhatsApp ---------- */
(() => {
  const sim = $('[data-sim]'); if (!sim) return;
  const list = $('[data-sim-opts]', sim), opts = $$('[data-sim-opt]', sim), more = $('[data-sim-more]', sim);
  const preview = $('[data-sim-preview]', sim), go = $('[data-sim-go]', sim);
  const fields = Object.fromEntries($$('[data-sim-field]', sim).map((i) => [i.dataset.simField, i]));
  const LBL = { modelo: 'Modelo', ano: 'Ano', cidade: 'Cidade' };
  let key = go.dataset.wa || 'padrao';

  // Sem JS são links; com JS viram um grupo de escolha (rádio) acessível pelo teclado.
  list.setAttribute('role', 'radiogroup');
  opts.forEach((o, i) => { o.setAttribute('role', 'radio'); o.setAttribute('aria-checked', 'false'); o.tabIndex = i === 0 ? 0 : -1; o.removeAttribute('target'); });

  const compose = () => {
    const lines = [WA_MESSAGES[key] || WA_MESSAGES.padrao];
    Object.entries(fields).forEach(([k, el]) => { const v = el.value.replace(/\s+/g, ' ').trim(); if (v) lines.push(`${LBL[k]}: ${v}`); });
    if (origin) lines.push(origin);
    return lines.join('\n');
  };
  const update = () => { const t = compose(); preview.textContent = t; go.href = waUrl(t); go.dataset.wa = key; go.target = '_blank'; go.rel = 'noopener'; };
  const pick = (o, focus) => {
    key = o.dataset.simOpt;
    opts.forEach((x) => { const on = x === o; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
    if (focus) o.focus();
    if (more.hidden) { more.hidden = false; }
    sim.classList.add('is-picked');
    update();
  };
  opts.forEach((o, i) => {
    o.addEventListener('click', (e) => { e.preventDefault(); pick(o, false); });
    o.addEventListener('keydown', (e) => {
      const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (n) { e.preventDefault(); pick(opts[(i + n + opts.length) % opts.length], true); }
      if (e.key === ' ') { e.preventDefault(); pick(o, false); }
    });
  });
  if (fields.ano) fields.ano.addEventListener('input', () => { fields.ano.value = fields.ano.value.replace(/\D/g, '').slice(0, 4); });
  Object.values(fields).forEach((el) => el.addEventListener('input', update));
  update();
})();

/* ---------- Conversão: evento de anúncio ao abrir o WhatsApp (só se o pixel estiver ativo) ---------- */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="https://wa.me/"]'); if (!a) return;
  const veiculo = a.dataset.wa || 'padrao';
  try { if (window.fbq) window.fbq('track', 'Lead', { content_name: veiculo }); } catch (err) { /* ok */ }
  try { if (window.gtag && !isPh(CONFIG.GOOGLE_ADS_ID) && !isPh(CONFIG.GOOGLE_ADS_LABEL)) window.gtag('event', 'conversion', { send_to: `${CONFIG.GOOGLE_ADS_ID}/${CONFIG.GOOGLE_ADS_LABEL}` }); } catch (err) { /* ok */ }
});

/* ---------- Lenis + GSAP ---------- */
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}

/* ---------- Âncoras (só desta página) ---------- */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: -(HDR() + 8), duration: 1.2 });
    else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', location.search + id);
  });
});

/* ---------- Cabeçalho: transparente no topo, vidro escuro sobre faixas escuras, claro no resto ---------- */
const header = $('[data-header]'), hero = $('#inicio'), darkZones = $$('[data-tone="dark"]');
const onScroll = () => {
  const y = header.offsetHeight / 2;
  const under = darkZones.find((z) => { const r = z.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  header.classList.toggle('is-solid', !under);
  header.classList.toggle('is-dark', !!under);
  header.classList.toggle('is-top', under === hero && scrollY < 24);
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
addEventListener('load', onScroll);
onScroll();

const links = new Map($$('.hdr__nav a').map((a) => [a.getAttribute('href'), a]));
const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  links.forEach((a) => a.classList.remove('is-current'));
  links.get('#' + e.target.id)?.classList.add('is-current');
}), { rootMargin: '-45% 0px -50% 0px' });
['inicio', 'beneficios', 'diferenciais', 'duvidas'].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

/* ---------- Pixel/tag de anúncio: só com ID preenchido em config.js E consentimento "Aceitar todos" ---------- */
function loadAds() {
  if (!isPh(CONFIG.META_PIXEL_ID) && !window.fbq) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', CONFIG.META_PIXEL_ID); window.fbq('track', 'PageView');
  }
  if (!isPh(CONFIG.GOOGLE_ADS_ID) && !window.gtag) {
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.GOOGLE_ADS_ID); document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', CONFIG.GOOGLE_ADS_ID);
  }
}

/* ---------- Cookies + WhatsApp flutuante ---------- */
(() => {
  const bar = $('.cookie'); let saved = null;
  try { saved = localStorage.getItem('avb-cookies'); } catch (e) { /* sem storage */ }
  if (saved === 'all') loadAds();
  const showBar = () => { if (!bar.hidden || saved) return; saved = 'shown'; bar.hidden = false; if (hasGsap && !reduce) gsap.from(bar, { y: 24, autoAlpha: 0, duration: 0.6, ease: 'expo.out' }); };
  if (!saved) { addEventListener('scroll', () => { if (scrollY > innerHeight * 0.9) showBar(); }, { passive: true }); setTimeout(showBar, 20000); }
  $$('[data-cookie]', bar).forEach((b) => b.addEventListener('click', () => { try { localStorage.setItem('avb-cookies', b.dataset.cookie); } catch (e) { /* ok */ } bar.hidden = true; if (b.dataset.cookie === 'all') loadAds(); }));

  const fwa = $('.fwa'); if (!fwa) return;
  fwa.hidden = false; fwa.classList.add('is-away');
  let heroVis = true, finalVis = false;
  const upd = () => fwa.classList.toggle('is-away', heroVis || finalVis);
  new IntersectionObserver(([e]) => { heroVis = e.isIntersecting; upd(); }).observe(hero);
  const fin = $('.final'); if (fin) new IntersectionObserver(([e]) => { finalVis = e.isIntersecting; upd(); }, { threshold: 0.3 }).observe(fin);
})();

if (!hasGsap) document.documentElement.classList.remove('motion-ok');

/* ==========================================================================
   Animações (somente com GSAP e sem prefers-reduced-motion)
   ========================================================================== */
if (hasGsap && !reduce) {
  const easeOut = 'expo.out';

  const tl = gsap.timeline({ defaults: { ease: easeOut } });
  tl.from('.hdr', { yPercent: -100, duration: 0.7, clearProps: 'transform' }, 0)
    .from('.hero .eyebrow', { y: 16, autoAlpha: 0, duration: 0.7 }, 0.1)
    .to('.hero__title .ln > span', { y: 0, duration: 1.1, stagger: 0.12 }, 0.2)
    .from('.hero__sub, .lp-seals li', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.07 }, 0.55)
    .from('.sim', { y: 60, autoAlpha: 0, duration: 1.1 }, 0.35)
    .from('.sim__opt', { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.75)
    .from('.susep--lp', { scale: 0.7, rotate: -20, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' }, 1.05);
  gsap.to('.lp-hero__bg img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: easeOut, stagger: 0.08, overwrite: true }),
  });

  // Risco: as duas fotos se separam devagar com a rolagem
  if ($('.lp-risk__media')) {
    gsap.fromTo('.lp-risk__ph--a', { yPercent: 6 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.lp-risk__media', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.lp-risk__ph--b', { yPercent: -4 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.lp-risk__media', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  // Pesados (/simular-protecao-pesado): pares de fotos da faixa de riscos se separam com a rolagem;
  // o orçamento de exemplo entra linha a linha e o total sobe até o valor final (que já está no HTML).
  $$('[data-pair]').forEach((m) => {
    const st = { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true };
    gsap.fromTo($('[data-pair-a]', m), { yPercent: 6 }, { yPercent: -4, ease: 'none', scrollTrigger: st });
    gsap.fromTo($('[data-pair-b]', m), { yPercent: -4 }, { yPercent: 8, ease: 'none', scrollTrigger: { ...st } });
  });
  $$('[data-bill]').forEach((bill) => {
    const tot = $('[data-bill-total]', bill), end = +tot.dataset.billTotal;
    const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    tot.textContent = fmt(0);
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; ob.disconnect(); bill.classList.add('is-in');
      const o = { v: 0 };
      gsap.to(o, { v: end, delay: 0.5, duration: 2.2, ease: 'power2.out', onUpdate: () => (tot.textContent = fmt(Math.round(o.v))), onComplete: () => (tot.textContent = fmt(end)) });
    }, { threshold: 0.35 });
    ob.observe(bill);
  });

  // Números: contagem (o valor final já está no HTML sem JS ou com movimento reduzido)
  const countEls = $$('[data-count]');
  const runCount = (el) => { const end = +el.dataset.count, o = { v: 0 }; gsap.to(o, { v: end, delay: 0.6, duration: 4, ease: 'sine.inOut', onUpdate: () => (el.textContent = Math.round(o.v)), onComplete: () => (el.textContent = end) }); };
  countEls.forEach((el) => (el.textContent = '0'));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); runCount(e.target); } }), { threshold: 0.6 });
  countEls.forEach((el) => io.observe(el));

  // REDE AV: celular entra levemente inclinado
  if ($('.lp-rede .phone')) gsap.fromTo('.lp-rede .phone', { rotate: -10, y: 40 }, { rotate: -4, y: 0, ease: 'none', scrollTrigger: { trigger: '.lp-rede', start: 'top bottom', end: 'center center', scrub: true } });

  if ($('[data-foot-mark]')) gsap.from('[data-foot-mark]', { yPercent: 18, autoAlpha: 0, duration: 1.2, ease: easeOut, scrollTrigger: { trigger: '.foot', start: 'top 85%', once: true } });

  // Como se associar: estrada + carro (mesmo comportamento da página principal, com guarda)
  const section = $('[data-join]'), road = $('[data-road]'), car = $('[data-car]');
  if (section && road && car) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const stops = $$('.stop', road), from = 12.5, to = 95, fr = [12.5, 37.5, 62.5, 87.5];
      road.classList.add('is-animated'); stops.forEach((s) => s.classList.remove('is-reached'));
      gsap.set(car, { left: from + '%' });
      const pin = innerHeight >= 700;
      gsap.to(car, { left: to + '%', ease: 'none',
        onUpdate: () => { const x = parseFloat(car.style.left) || from; stops.forEach((s, i) => s.classList.toggle('is-reached', x >= fr[i] - 0.5)); car.classList.toggle('is-protected', x >= to - 0.5); },
        scrollTrigger: { trigger: section, start: pin ? 'top top+=' + HDR() : 'top 60%', end: pin ? '+=100%' : 'bottom 60%', scrub: 0.6, pin: pin ? '.join__pin' : false, invalidateOnRefresh: true } });
      return () => { road.classList.remove('is-animated'); car.classList.remove('is-protected'); stops.forEach((s) => s.classList.add('is-reached')); gsap.set(car, { clearProps: 'left' }); };
    });
    mm.add('(max-width: 1023.98px)', () => {
      const stops = $$('.stop', road);
      road.classList.add('is-animated'); stops.forEach((s) => s.classList.remove('is-reached'));
      const ob = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-reached'); }), { rootMargin: '-30% 0px -30% 0px' });
      stops.forEach((s) => ob.observe(s));
      return () => { ob.disconnect(); road.classList.remove('is-animated'); stops.forEach((s) => s.classList.add('is-reached')); };
    });
  }
}

if (hasGsap) {
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
}
window.__lpready = true;
})();
