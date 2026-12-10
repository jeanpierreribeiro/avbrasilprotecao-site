import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
// Uso: node build.mjs [caminho/do/index.html]  (padrão: ../index.html, a pasta acima de _build)
const OUT = resolve(process.argv[2] || resolve(dirname(fileURLToPath(import.meta.url)), '..', 'index.html'));
import * as D from './data.mjs';
const LOGOS = JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'parceiros.json'), 'utf8'));
// Sorteio padrão com semente fixa (HTML estático/sem JS). No navegador, app.js sorteia de novo a cada carregamento.
const seeded = (() => { let a = 20261114; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const LOGOS_DEFAULT = LOGOS.map((l) => [seeded(), l]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
writeFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'js', 'parceiros.js'), '/* Gerado por _build/build.mjs a partir de _build/parceiros.json. Não editar. */\nwindow.REDE_AV_LOGOS = ' + JSON.stringify(LOGOS.map((l) => [l.n, l.f])) + ';\n');
import { vehicleArt, stepArt } from './art.mjs';

const P = {
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  headset: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  eye: '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
  'search-x': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/>',
  id: '<rect width="20" height="14" x="2" y="5" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M14 9h4"/><path d="M14 13h4"/><path d="M5 17c.5-1.5 1.5-2 3-2s2.5.5 3 2"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  cog: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  lamp: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>',
  tire: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/>',
  scale: '<path d="M12 3v18"/><path d="M8 21h8"/><path d="M5 7h14"/><path d="m6 7-4 8a4 4 0 0 0 8 0z"/><path d="m18 7-4 8a4 4 0 0 0 8 0z"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  fuel: '<path d="M3 22h12"/><path d="M4 9h10"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2 2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
  key: '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  play: '<path d="m6 3 14 9-14 9z"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  tow: '<circle cx="6.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/><path d="M8.5 18h6"/><path d="M4.5 18H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.2l1.8-3H10v8"/><path d="M10 12l7-8"/><path d="M17 4v5"/><path d="M17 9a1.6 1.6 0 1 1-1.6 1.6"/><path d="M18.5 18H22v-3l-2-2h-3"/>',
  youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  hand: '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
};
const fix = (s) => s.replace(/'handshake'/g, "'circle-check'").replace(/'hand'/g, "'heart'");
const ic = (n, c = '') => `<svg class="avb-icon ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${Object.entries(P).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</defs></svg>`;

const roll = (label) => `<span class="roll"><span class="roll__in"><span>${label}</span><span aria-hidden="true">${label}</span></span></span>`;
const cta = (label, key = 'padrao', cls = 'avb-btn--cta avb-btn--xl') => `<a class="avb-btn ${cls}" data-wa="${key}" href="#">${roll(label)}${ic('arrow-right')}</a>`;
const link = (label, href, cls) => `<a class="avb-btn ${cls}" href="${href}">${roll(label)}</a>`;
const ext = (label, key, cls) => `<a class="avb-btn ${cls}" data-url="${key}" href="#">${roll(label)}</a>`;
// AV Connect: só um link para a página de login (nova aba). "Área do Associado" fica logo abaixo, pequeno.
// V3 (10/11): no menu, dois botões separados (Área do Associado e Rastreamento) no lugar do botão AV Connect.
const acc = (cls) => `<a class="avb-btn ${cls} acc" data-url="URL_AREA_ASSOCIADO" href="#">${ic('lock')}<span>Área do Associado</span></a><a class="avb-btn ${cls} acc" data-url="URL_RASTREAMENTO" href="#">${ic('map-pin')}<span>Rastreamento</span></a>`;
// V3 (10/11): logo do cabeçalho em SVG embutido (vetor desenhado direto pelo navegador, bordas lisas em qualquer zoom).
// Como <img>, o Chrome rasterizava o SVG e reduzia a imagem, deixando a borda serrilhada.
const inlineLogo = (file, cls) => readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'logos', file), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '').replace(/<metadata[\s\S]*?<\/metadata>/g, '').replace(/<sodipodi:namedview[\s\S]*?\/>/g, '').replace(/<defs[\s\S]*?\/>/g, '')
  .replace(/\s(?:id|sodipodi:[\w-]+|inkscape:[\w-]+|xmlns:\w+|version|width|height|role|aria-label)="[^"]*"/g, '')
  .replace('<svg', `<svg class="${cls}" aria-hidden="true" focusable="false" preserveAspectRatio="xMinYMid meet"`)
  .replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();
const avc = (cls) => `<a class="avb-btn ${cls} avc" data-url="URL_AREA_ASSOCIADO" href="#"><span class="avc__t">AV Connect</span><span class="avc__s">Área do Associado</span></a>`;
// Selo "Cadastrada na SUSEP" (arte em assets/img): circular na primeira tela, retangular no rodapé.
const susep = (cls) => cls === 'susep--hero'
  ? `<div class="susep ${cls}"><img src="assets/img/selo-susep.svg" alt="Cadastrada na SUSEP" width="128" height="128" decoding="async"></div>`
  : `<div class="susep ${cls}"><img src="assets/img/selo-susep-horizontal.svg" alt="Cadastrada na SUSEP" width="176" height="64" loading="lazy" decoding="async"></div>`;
const eyebrow = (t, extra = '') => `<p class="eyebrow overline ${extra}">${t}</p>`;
const pad = (n) => String(n).padStart(2, '0');
const social = (name, key) => `<a class="soc" data-url="${key}" href="#" aria-label="${name}">${ic(name.toLowerCase())}</a>`;

const faqItem = ([q, a], i) => `<details class="faq__item"${i === 0 ? ' open' : ''}><summary><span>${q}</span>${ic('plus')}</summary><div class="faq__a"><p>${a}</p></div></details>`;

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Proteção Veicular para Carros e Caminhões | AV Brasil Proteção</title>
<meta name="description" content="Proteção veicular colaborativa em todo o Brasil, com assistência 24h, rastreamento e preço justo pelo rateio. Simule grátis.">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="AV Brasil Proteção — Proteção que anda junto">
<meta property="og:description" content="Proteção veicular colaborativa para carros, vans, caminhões e carretas em todo o Brasil. Assistência 24h e preço justo pelo rateio.">
<meta name="theme-color" content="#2A4A7A">
<script>(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion-ok");setTimeout(function(){if(!window.__p02ready)d.classList.remove("motion-ok")},4500)}})(document.documentElement)</script>
<link rel="icon" type="image/svg+xml" href="assets/logos/av-brasil-protecao-simbolo.svg">
<link rel="stylesheet" href="css/fonts.css">
<link rel="stylesheet" href="../../design-system/tokens.css">
<link rel="stylesheet" href="../../design-system/components/bundle.css">
<link rel="stylesheet" href="css/styles.css">
</head>
<body>
${sprite}
<a class="skip" href="#conteudo">Pular para o conteúdo</a>

<div class="topbar avb-on-brand" id="topo">
  <div class="avb-container topbar__in">
    <a class="topbar__tel" href="tel:08005003535">${ic('headset')}<span>Assistência 24h: <strong>0800 500 3535</strong></span></a>
    <a class="topbar__mail" href="mailto:contato@avbrasilprotecao.com.br">${ic('mail')}<span>contato@avbrasilprotecao.com.br</span></a>
    <div class="topbar__soc">${social('Instagram', 'INSTAGRAM')}${social('Facebook', 'FACEBOOK')}${social('LinkedIn', 'LINKEDIN')}</div>
  </div>
</div>

<header class="hdr" data-header>
  <div class="avb-container hdr__in">
    <a class="hdr__logo" href="#inicio" aria-label="AV Brasil Proteção">
      ${inlineLogo('av-brasil-protecao-logo-negativo.svg', 'hdr__logo--neg')}
      ${inlineLogo('av-brasil-protecao-logo.svg', 'hdr__logo--pos')}
    </a>
    <nav class="hdr__nav" aria-label="Principal"><ul>${D.menu.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></nav>
    <div class="hdr__act">
      <div class="hdr__area">${acc('avb-btn--outline')}</div>
      <!-- V3 (10/11): botão "Simular proteção" removido do cabeçalho; o principal fica na primeira tela -->
      <button class="hdr__burger" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-label="Abrir menu">${ic('menu')}</button>
    </div>
  </div>
</header>

<div id="menu-mobile" class="mmenu avb-on-brand" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="mmenu__top"><img src="assets/logos/av-brasil-protecao-logo-negativo.svg" alt="AV Brasil Proteção" width="140" height="56"><button class="mmenu__close" type="button" aria-label="Fechar menu">${ic('x')}</button></div>
  <ul class="mmenu__list">${D.menu.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
  <div class="mmenu__foot">
    ${acc('avb-btn--outline avb-btn--lg avb-btn--block')}
    <a class="mmenu__tel" href="tel:08005003535">0800 500 3535</a>
    <a class="mmenu__mail" href="mailto:contato@avbrasilprotecao.com.br">contato@avbrasilprotecao.com.br</a>
  </div>
</div>

<main id="conteudo">

<!-- 02 · HERO · copy §3.1 -->
<section id="inicio" class="hero avb-on-brand" data-tone="dark" aria-labelledby="hero-title">
  <div class="hero__bg" aria-hidden="true"><img src="assets/img/foto-rodovia-aerea-noturna.jpg" alt="" width="1024" height="575"></div>
  <svg class="hero__waves" aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="none">${Array.from({ length: 9 }, (_, i) => `<path d="M-20 ${140 + i * 38} C 280 ${40 + i * 30}, 520 ${300 + i * 22}, 800 ${160 + i * 34} S 1280 ${60 + i * 40}, 1480 ${200 + i * 30}" fill="none" stroke="#fff" stroke-width="1.4"/>`).join('')}</svg>
  <div class="avb-container hero__in">
    <div class="hero__copy">
      ${eyebrow('Proteção Veicular • Desde 2007', 'eyebrow--gold')}
      <h1 id="hero-title" class="hero__title"><span class="ln"><span>Quem roda junto,</span></span> <span class="ln"><span class="hl">se protege junto.</span></span></h1>
      <p class="hero__sub body-lg">A AV Brasil Proteção une motoristas, caminhoneiros e famílias em uma rede de ajuda mútua em todo o Brasil. Você contribui com um valor proporcional ao seu veículo e conta com proteção contra colisão, roubo, furto, incêndio e fenômenos naturais, além de assistência 24 horas.</p>
      <div class="hero__ctas body-lg">
        ${cta('Simular proteção')}
        ${link('Entender como funciona', '#como-funciona', 'avb-btn--outline avb-btn--lg')}
      </div>
      <p class="hero__micro caption">${ic('message-circle')} Simulação gratuita e sem compromisso. Resposta pelo WhatsApp.</p>
    </div>
    <div class="hero__visual">
      <div class="hcard hcard--back" aria-hidden="true"><img src="assets/img/foto-caminhao-na-estrada.jpg" alt="" width="681" height="382"></div>
      <div class="hcard hcard--main" aria-hidden="true"><img src="assets/img/foto-casal-no-carro.jpg" alt="" width="740" height="494"></div>
      <div class="hchip" aria-hidden="true">${ic('shield-check')}<span><strong>Assistência 24h</strong><small>Todo o Brasil</small></span></div>
      ${susep('susep--hero')}
    </div>
    <ul class="hero__seals" aria-label="Diferenciais">${[['search-x', 'Sem consulta ao SPC/Serasa'], ['calendar', 'Sem carência e sem fidelidade'], ['headset', 'Atendimento humano 24h']].map(([i, t]) => `<li class="avb-seal avb-seal--on-brand"><span class="avb-seal__icon">${ic(i)}</span><span class="avb-seal__text">${t}</span></li>`).join('')}</ul>
  </div>
  <div class="ticker" aria-hidden="true"><div class="ticker__track">${['Colisão', 'Roubo e furto', 'Incêndio', 'Fenômenos naturais', 'Guincho e reboque', 'Chaveiro', 'Troca de pneus', 'Rastreamento e monitoramento', 'Carro reserva'].concat(['Colisão', 'Roubo e furto', 'Incêndio', 'Fenômenos naturais', 'Guincho e reboque', 'Chaveiro', 'Troca de pneus', 'Rastreamento e monitoramento', 'Carro reserva']).map((t) => `<span>${t}</span>`).join('')}</div></div>
</section>

<!-- 10 · BENEFÍCIOS · "Benefícios para o seu veículo" (V3: 2ª dobra) -->
<section id="beneficios" class="ben avb-on-brand" data-tone="dark" aria-labelledby="ben-title" data-hs>
  <div class="ben__pin">
    <div class="ben__aside">
      ${eyebrow('Benefícios para o seu veículo', 'eyebrow--gold')}
      <h2 id="ben-title" class="h1">Tudo o que você precisa, em uma proteção só.</h2>
      <p class="body-lg">Seja para trabalhar ou para levar a família, seu veículo é essencial. Por isso, reunimos em um só lugar a proteção que você precisa e os serviços que resolvem o imprevisto na hora.</p>
      <div class="ben__ctrl" data-hs-ctrl hidden><span class="ben__prog"><span data-hs-count>01</span> / ${pad(D.benefits.length)}<i><b data-hs-bar></b></i></span><span class="ben__arrows"><button class="pillnav__arrow" type="button" data-hs-prev aria-label="Benefício anterior">${ic('chevron-left')}</button><button class="pillnav__arrow" type="button" data-hs-next aria-label="Próximo benefício">${ic('chevron-right')}</button></span></div>
      ${cta('Simular proteção')}
      <p class="caption ben__note">Benefícios disponíveis conforme o plano contratado.</p>
    </div>
    <div class="ben__view" data-hs-view role="region" aria-label="Lista de benefícios" tabindex="0"><ul class="ben__track" data-hs-track>${D.benefits.map((b, i) => `<li class="bcard bcard--${['blue', 'gold', 'sky', 'mist', 'paper'][i % 5]}${b.wide ? ' bcard--wide' : ''}"><span class="tile">${ic(b.icon)}</span><span class="overline bcard__n">${pad(i + 1)}</span><h3 class="h3">${b.t}</h3><p class="body-md">${b.d}</p>${b.li ? `<ul class="checks checks--sm">${b.li.map((l) => `<li>${ic('check')}<span>${l}</span></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul></div>
  </div>
</section>

<!-- 12 · VEÍCULOS · copy §3.8 -->
<section id="tipos-de-veiculos" class="veh avb-section" aria-labelledby="veh-title">
  <div class="avb-container">
    <header class="center">
      ${eyebrow('Veículos')}
      <h2 id="veh-title" class="h1" data-reveal>Do carro da família à carreta: protegemos o que leva você adiante.</h2>
      <p class="body-lg" data-reveal>Escolha a sua categoria e simule.</p>
    </header>
    <ul class="veh__grid">${D.vehicles.map((v) => `<li class="vcard vcard--${v.tint}"><div class="vcard__art" aria-hidden="true">${vehicleArt[v.art]}<span class="vcard__road"></span></div><h3 class="h3">${v.t}</h3><p class="body-sm">${v.d}</p>${cta(v.cta, v.k, 'avb-btn--secondary avb-btn--block')}</li>`).join('')}</ul>
  </div>
</section>

<!-- 09 · COMO SE ASSOCIAR · copy §3.5 -->
<section class="join" aria-labelledby="join-title" data-join>
  <div class="join__pin">
    <div class="avb-container">
      <h2 id="join-title" class="h1 join__title">Leva apenas alguns passos para associar-se.</h2>
      <div class="road" data-road>
        <div class="road__track" aria-hidden="true"><span class="road__lane"></span><span class="road__car" data-car><svg viewBox="-30 -17 60 34"><rect x="-26" y="-13" width="52" height="26" rx="9" fill="#2a4a7a" stroke="#fdfdfd" stroke-width="2"/><rect x="-6" y="-9" width="16" height="18" rx="4" fill="#ddeffb"/><rect x="-24" y="-3" width="8" height="6" rx="2" fill="#e3a52d"/><rect x="18" y="-9" width="5" height="5" rx="1" fill="#e3a52d"/><rect x="18" y="4" width="5" height="5" rx="1" fill="#e3a52d"/></svg><span class="car__ok" aria-hidden="true"><svg viewBox="0 0 28 32"><path d="M14 2 3 6v9c0 7.2 4.6 12.4 11 15 6.4-2.6 11-7.8 11-15V6L14 2Z" fill="#e3a52d" stroke="#fdfdfd" stroke-width="2.2" stroke-linejoin="round"/><path d="m9 16.2 3.6 3.6L19.2 12" fill="none" stroke="#1c3358" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></span></div>
        <ol class="road__stops">${D.join.map(([t, d], i) => `<li class="stop is-reached" style="--k:${i}"><span class="stop__m">${i + 1}</span><div class="stop__c"><h3 class="h4">${t}</h3><p class="body-sm">${d}</p></div></li>`).join('')}</ol>
      </div>
    </div>
  </div>
</section>

<!-- 14 · DIFERENCIAIS · copy §3.10 -->
<section id="diferenciais" class="dif avb-section" aria-labelledby="dif-title">
  <div class="avb-container">
    <header class="center">
      ${eyebrow('Diferenciais')}
      <h2 id="dif-title" class="mega" data-words>Por que escolher a AV Brasil Proteção</h2>
    </header>
    <ul class="bento">${fix(JSON.stringify(D.diffs)) && JSON.parse(fix(JSON.stringify(D.diffs))).map(([i, t, d], n) => `<li class="dcard${n === 0 ? ' dcard--feat avb-on-brand' : ''}${n === 3 || n === 6 ? ' dcard--gold' : ''}" data-reveal><span class="tile${n === 0 ? ' tile--gold' : ''}">${ic(i)}</span><h3 class="${n === 0 ? 'h2' : 'h4'}">${t}</h3><p class="${n === 0 ? 'body-lg' : 'body-sm'}">${d}</p></li>`).join('')}</ul>
  </div>
</section>

<!-- 06 · NÚMEROS · Ajustes_site.pdf (03/11/2026) -->
<section id="numeros" class="nums avb-on-brand" data-tone="dark" aria-labelledby="nums-title">
  <svg class="nums__waves" aria-hidden="true" viewBox="0 0 1440 500" preserveAspectRatio="none">${Array.from({ length: 8 }, (_, i) => `<path d="M-20 ${60 + i * 52} C 300 ${i * 30}, 600 ${300 + i * 12}, 900 ${100 + i * 40} S 1300 ${40 + i * 50}, 1480 ${120 + i * 36}" fill="none" stroke="#fff" stroke-width="1.4"/>`).join('')}</svg>
  <div class="avb-container">
    <h2 id="nums-title" class="h1 nums__title" data-reveal>A ajuda mútua funciona. Os números provam.</h2>
    <p class="nums__since overline" data-reveal>Desde 2007</p>
    <p class="nums__top" data-reveal><span class="nums__pre">${D.numbersTop.pre}</span> <span class="nums__big"><span class="nums__n" data-count="${D.numbersTop.n}" style="min-width:${String(D.numbersTop.n).length}ch">${D.numbersTop.n}</span> <span class="nums__suf">${D.numbersTop.suf}</span></span> <span class="nums__topcap">${D.numbersTop.cap}</span></p>
    <ul class="nums__grid">${D.numbers.map((n) => `<li data-reveal><p class="nums__v"><span class="nums__pre">${n.pre}</span><span class="nums__n" data-count="${n.n}" style="min-width:${String(n.n).length}ch">${n.n}</span><span class="nums__suf">${n.suf}</span></p><p class="nums__cap body-md">${n.cap}</p></li>`).join('')}</ul>
  </div>
</section>

<!-- 13 · REDE AV (V3: depois dos Números; logo no lugar da sobrelinha) -->
<section id="rede-av" class="rede avb-section" aria-labelledby="rede-title">
  <div class="avb-container">
    <header class="rede__head">
      <img class="rede__logo" src="${D.redeAv.logo.src}" alt="${D.redeAv.logo.alt}" width="${D.redeAv.logo.w}" height="${D.redeAv.logo.h}" decoding="async">
      <h2 id="rede-title" class="h1 rede__title" data-reveal>${D.redeAv.title}</h2>
      <p class="body-lg rede__lead" data-reveal>${D.redeAv.lead}</p>
    </header>
    <ul class="rede__perks">${D.redeAv.perks.map((k) => `<li class="rperk" data-reveal><span class="tile">${ic(k.icon)}</span><h3 class="h3">${k.t}</h3><p class="body-sm">${k.d}</p></li>`).join('')}</ul>
  <a class="rede__rows" data-url="URL_APP" href="#" aria-label="Ver os parceiros da REDE AV no app" data-reveal data-rede-rows>${Array.from({ length: D.redeAv.rows }, (_, r) => `<span class="rede__row" data-dir="${r % 2 === 0 ? 1 : -1}">${Array.from({ length: D.redeAv.tiles }, (_, t) => `<span class="ptile" aria-hidden="true"><img src="assets/parceiros/${LOGOS_DEFAULT[(r * D.redeAv.tiles + t) % LOGOS_DEFAULT.length].f}" alt="${LOGOS_DEFAULT[(r * D.redeAv.tiles + t) % LOGOS_DEFAULT.length].n}" width="231" height="231" loading="lazy" decoding="async" draggable="false"></span>`).join('')}</span>`).join('')}</a>
    <div class="rede__cta" data-reveal><a class="avb-btn avb-btn--cta avb-btn--xl" data-url="URL_APP" href="#">${roll(D.redeAv.cta)}${ic('arrow-right')}</a><p class="caption">${D.redeAv.note}</p></div>
  </div>
</section>

<!-- 08 · COMO FUNCIONA · copy §3.4 -->
<section id="como-funciona" class="how avb-section" aria-labelledby="how-title">
  <div class="avb-container">
    <header class="how__head">
      ${eyebrow('Como funciona')}
      <h2 id="how-title" class="display" data-reveal>Simples assim: o grupo protege cada um.</h2>
    </header>
    <ol class="steps">${D.how.map(([t, d], i) => `<li class="step step--${i + 1}" style="--i:${i}"><div class="step__body"><span class="step__n">${pad(i + 1)}</span><h3 class="h2">${t}</h3><p class="body-lg">${d}</p></div><div class="step__art" aria-hidden="true">${stepArt[i]}</div></li>`).join('')}</ol>
    <div class="boxes">
      <article class="box box--navy avb-on-brand" data-reveal><h3 class="h3">Por que o rateio é mais justo?</h3><p class="body-lg">Quem tem veículo de maior valor contribui mais. Quem tem veículo de menor valor, contribui menos.</p></article>
      <article class="box box--gold" data-reveal><span class="tile tile--gold">${ic('wrench')}</span><h3 class="h3">O que é a participação?</h3><p class="body-lg">É a sua parte no custo quando o veículo precisa de conserto. A associação cobre o restante, dentro do seu plano. E você escolhe, na hora da adesão, a forma de participação que faz mais sentido para o seu bolso.</p></article>
    </div>
  </div>
</section>

<!-- 11 · SITUAÇÕES · copy §3.7 -->
<section class="sit avb-section" aria-labelledby="sit-title">
  <div class="avb-container sit__in">
    <div class="sit__head">
      ${eyebrow('Soluções')}
      <h2 id="sit-title" class="h1" data-reveal>Na hora do imprevisto, você sabe exatamente o que esperar.</h2>
      <div data-reveal>${cta('Simular proteção')}</div>
    </div>
    <div class="sit__list">${D.situations.map(([i, q, a], n) => `<details class="sit__item" name="situacao"${n === 0 ? ' open' : ''}><summary><span class="tile">${ic(i)}</span><span class="sit__q">${q}</span>${ic('plus', 'sit__plus')}</summary><div class="sit__a"><p class="body-lg">${a}</p></div></details>`).join('')}</div>
  </div>
</section>

<!-- 16 · DÚVIDAS · copy §3.12 -->
<section id="duvidas" class="faq avb-section" aria-labelledby="faq-title">
  <div class="avb-container faq__in">
    <div class="faq__head">
      ${eyebrow('Dúvidas')}
      <h2 id="faq-title" class="h1" data-reveal>Perguntas que todo mundo faz antes de entrar.</h2>
      <a class="faq__more" href="/central-de-ajuda">Ver todas as dúvidas na Central de Ajuda ${ic('arrow-right')}</a>
    </div>
    <div class="faq__list">${D.faq.map(faqItem).join('')}</div>
  </div>
</section>

<!-- 11 · DEPOIMENTOS: suprimida na V3 (D.showTestimonials = false); volta aqui, antes de Quem somos -->
${D.showTestimonials ? `<section id="depoimentos" class="dep avb-section" aria-labelledby="dep-title">
  <div class="avb-container">
    <header class="center">
      <h2 id="dep-title" class="h1" data-reveal>Depoimentos</h2>
    </header>
    <ul class="dep__grid">${D.testimonials.map((t) => `<li class="tcard" data-reveal><div class="tcard__photo" role="img" aria-label="Espaço reservado para a foto do depoimento ${t.n}"><span>[DEPOIMENTO ${t.n}]</span><small>foto</small></div><p class="tcard__name"><span class="ph">[NOME]</span></p><a class="avb-btn avb-btn--secondary avb-btn--block" data-url="DEPOIMENTO_${t.n}_URL" href="#">${ic(t.platform)}${roll(t.btn)}</a></li>`).join('')}</ul>
  </div>
</section>` : ''}

<!-- 07 · QUEM SOMOS · copy §3.3 -->
<section id="quem-somos" class="about avb-section" aria-labelledby="about-title">
  <div class="avb-container about__in">
    <div class="about__media">
      <span class="about__av" aria-hidden="true">AV</span>
      <div class="about__frame"><picture><source srcset="assets/img/foto-quem-somos.webp" type="image/webp"><img class="about__photo" src="assets/img/foto-quem-somos.jpg" alt="Motoristas e caminhoneiro conversando e dividindo um café à beira da estrada, ao entardecer, com seus veículos ao fundo." width="1122" height="1402" loading="lazy" data-about-photo></picture></div>
      <div class="about__stat">Uma rede de gente que se ajuda</div>
    </div>
    <div class="about__copy">
      ${eyebrow('Quem somos')}
      <h2 id="about-title" class="h1" data-reveal>Feita por quem conhece a estrada, para quem depende do próprio veículo.</h2>
      <p class="body-lg" data-reveal>Desde 2007, a AV Brasil Proteção é uma associação civil sem fins lucrativos. Nossa missão é unir os profissionais do transporte a uma rede de prestadores de serviço em todo o país, criando uma corrente de apoio mútuo que protege o veículo de cada associado e oferece benefícios que fazem diferença no dia a dia.</p>
      <h3 class="h4 about__vt" data-reveal>Nossos valores</h3>
      <ul class="values">${D.values.map(([i, t, d]) => `<li data-reveal><span class="tile">${ic(i)}</span><div><h4 class="h4">${t}</h4><p class="body-sm">${d}</p></div></li>`).join('')}</ul>
      <div data-reveal>${cta('Simular proteção')}</div>
    </div>
  </div>
</section>

<!-- 17 · CTA FINAL · copy §3.13 -->
<section class="final" aria-labelledby="final-title">
  <div class="avb-container final__in">
    <h2 id="final-title" class="mega mega--sm" data-reveal>Entre para a rede que cuida de quem está na estrada.</h2>
    <p class="body-lg" data-reveal>Simule a proteção do seu veículo e descubra como é possível ter proteção completa pagando o justo.</p>
    <div data-reveal>${cta('Simular proteção', 'padrao', 'avb-btn--secondary avb-btn--xl')}</div>
    <p class="caption" data-reveal>Atendimento rápido pelo WhatsApp. Sem compromisso.</p>
  </div>
</section>

</main>

<!-- 18 · RODAPÉ · copy §3.14 -->
<footer id="contato" class="foot avb-on-brand" data-tone="dark">
  <img class="foot__mark" data-foot-mark src="assets/logos/av-brasil-protecao-simbolo-negativo.svg" alt="" aria-hidden="true" width="400" height="320" loading="lazy">
  <div class="avb-container foot__in">
    <div class="foot__grid">
      <div class="foot__brand"><img src="assets/logos/av-brasil-protecao-logo-negativo.svg" alt="AV Brasil Proteção" width="160" height="64" loading="lazy"><p class="body-sm foot__tag">AV Brasil Proteção. Proteção que anda junto.</p>${susep('susep--foot')}<div class="topbar__soc foot__soc">${social('Instagram', 'INSTAGRAM')}${social('Facebook', 'FACEBOOK')}${social('LinkedIn', 'LINKEDIN')}</div></div>
      <div><h3 class="overline foot__h">Central de Atendimento 24h</h3><a class="foot__tel" href="tel:08005003535">0800 500 3535</a><p class="body-sm">Assistência, eventos, monitoramento e rastreamento em um só número.</p><h3 class="overline foot__h foot__h--2">E-mail</h3><a class="body-sm" href="mailto:contato@avbrasilprotecao.com.br">contato@avbrasilprotecao.com.br</a></div>
      <div><h3 class="overline foot__h">Sede</h3><address class="body-sm">Av. Pres. Tancredo Neves, 2163 – Loja 06 – Paquetá<br>Belo Horizonte – MG – CEP 31330-472</address><h3 class="overline foot__h foot__h--2">Baixe nosso app</h3><ul class="foot__links"><li><a data-url="URL_GOOGLE_PLAY" href="#">Google Play</a></li><li><a data-url="URL_APP_STORE" href="#">App Store</a></li></ul></div>
      <div><h3 class="overline foot__h">Links</h3><ul class="foot__links"><li><a href="/central-de-ajuda">Central de Ajuda</a></li><li><a href="/seja-um-consultor">Seja um consultor</a></li><li><a href="/seja-um-parceiro">Seja um parceiro</a></li><li><a data-url="URL_VAGAS" href="#">Trabalhe conosco</a></li><li><a class="foot__avc" data-url="URL_AREA_ASSOCIADO" href="#"><span>AV Connect</span> <small>Área do Associado</small></a></li><li><a data-url="URL_RASTREAMENTO" href="#">Rastreamento</a></li><li><a href="/politica-de-privacidade">Política de Privacidade</a></li></ul></div>
    </div>
    <p class="caption foot__legal">© <span data-year>2026</span> <span data-config="RAZAO_SOCIAL">ASSOCIACAO DOS VEICULOS PESADOS</span> – CNPJ <span data-config="CNPJ">09.143.414/0001-44</span>. Todos os direitos reservados.</p>
  </div>
</footer>

<a class="fwa" data-wa="padrao" href="#" hidden>${ic('message-circle')}<span class="fwa__txt">Falar no WhatsApp</span></a>

<div class="cookie" role="region" aria-label="Cookies" hidden>
  <p class="body-sm">Usamos cookies para melhorar sua experiência. Você pode aceitar todos ou escolher apenas os essenciais.</p>
  <div class="cookie__act"><button type="button" class="avb-btn avb-btn--secondary avb-btn--sm" data-cookie="all">Aceitar todos</button><button type="button" class="avb-btn avb-btn--outline avb-btn--sm" data-cookie="min">Somente essenciais</button><a class="cookie__link" href="/politica-de-privacidade">Política de Privacidade</a></div>
</div>

<script defer src="assets/vendor/gsap.min.js"></script>
<script defer src="assets/vendor/ScrollTrigger.min.js"></script>
<script defer src="assets/vendor/SplitText.min.js"></script>
<script defer src="assets/vendor/MotionPathPlugin.min.js"></script>
<script defer src="assets/vendor/lenis.min.js"></script>
<script defer src="js/config.js"></script>
<script defer src="js/parceiros.js"></script>
<script defer src="js/app.js"></script>
</body>
</html>
`;
writeFileSync(OUT, html);
console.log('index.html', html.length, 'bytes');
