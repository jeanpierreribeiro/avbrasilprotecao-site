// Ilustrações dos veículos do simulador (páginas de anúncio). Vetores próprios, vista lateral, frente à direita.
// Paleta da marca: azul #2A4A7A · azul-escuro #1B2F4F · céu #DDEFFB · dourado #E3A52D / #F0B94D.
const C = { navy: '#2a4a7a', deep: '#1b2f4f', tire: '#132239', sky: '#ddeffb', glass: '#bfdcf3', panel: '#f4f7fb', line: '#c9d5e6', gold: '#e3a52d', gold2: '#f0b94d', rim: '#e3eaf4' };

const wheel = (cx, cy, r = 13) => `<g transform="translate(${cx} ${cy})"><g class="wheel">
<circle r="${r}" fill="${C.tire}"/><circle r="${r * 0.62}" fill="${C.rim}"/><circle r="${r * 0.62}" fill="none" stroke="${C.line}" stroke-width="1.2"/>
${[0, 72, 144, 216, 288].map((a) => `<rect x="-1.1" y="${-r * 0.56}" width="2.2" height="${r * 0.36}" rx="1" fill="${C.line}" transform="rotate(${a})"/>`).join('')}
<circle r="${r * 0.22}" fill="${C.navy}"/></g></g>`;
const arch = (cx, cy, r = 17) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.deep}"/>`;
const shadow = (cx, w) => `<ellipse cx="${cx}" cy="90" rx="${w}" ry="3.6" fill="${C.deep}" opacity=".14"/>`;
const svg = (body) => `<svg viewBox="0 0 200 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;

export const vehicleArt2 = {
  // Automóvel / SUV compacto
  car: svg(`${shadow(101, 86)}
<path d="M14 72V61c0-6 4-9.5 11-10.5l25-3.5 21-16.5c5-4 11-6 18-6h41c8 0 13 2.5 18 7.5l13 14 18 3c6 1 9 4.5 9 9.5V72c0 3-2 5-5 5H19c-3 0-5-2-5-5z" fill="${C.navy}"/>
<path d="M14 66h174v6c0 3-2 5-5 5H19c-3 0-5-2-5-5z" fill="${C.deep}"/>
<path d="M17 62.5h168" stroke="${C.gold}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M58 46.5 74 34c4-3 8.5-4.5 14-4.5h16v17z" fill="${C.glass}"/><path d="M110 46.5v-17h19c5 0 9 1.6 12.5 5.2l11 11.8z" fill="${C.glass}"/>
<path d="M62 44 76 33" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M116 44l6-11" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>
<path d="M107 30v34" stroke="${C.deep}" stroke-width="1.4" opacity=".55"/><rect x="92" y="51" width="8" height="2.4" rx="1.2" fill="${C.rim}"/><rect x="134" y="51" width="8" height="2.4" rx="1.2" fill="${C.rim}"/>
<path d="M150 44.5h7v4h-7z" fill="${C.deep}"/>
<path d="M180 52.5c3 .3 5.5 1.6 7 3.5h-7z" fill="${C.gold2}"/><path d="M14 54h5v5h-5z" fill="${C.gold}"/>
${arch(50, 77)}${arch(152, 77)}${wheel(50, 77)}${wheel(152, 77)}`),

  // Van / furgão de teto alto
  van: svg(`${shadow(101, 88)}
<path d="M12 74V23c0-4 3-7 7-7h121c6 0 10 2.6 13 7.5L167 45l16 4.6c4 1.2 6 4 6 8V74c0 3-2 5-5 5H17c-3 0-5-2-5-5z" fill="${C.navy}"/>
<path d="M12 67h177v7c0 3-2 5-5 5H17c-3 0-5-2-5-5z" fill="${C.deep}"/>
<path d="M15 62h171" stroke="${C.gold}" stroke-width="2.6" stroke-linecap="round"/>
${[[21, 30], [57, 30], [93, 30]].map(([x, w]) => `<rect x="${x}" y="24" width="${w}" height="19" rx="3.5" fill="${C.glass}"/><path d="M${x + 5} 40l9-13" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/>`).join('')}
<path d="M132 24h11c3 0 5 1.3 6.5 3.6L160 43h-28z" fill="${C.glass}"/><path d="M137 40l7-12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/>
<path d="M128 22v44M90 22v44" stroke="${C.deep}" stroke-width="1.4" opacity=".5"/><rect x="118" y="49" width="8" height="2.4" rx="1.2" fill="${C.rim}"/>
<path d="M158 44h7v4.5h-7z" fill="${C.deep}"/>
<path d="M182 52c3 .8 5.5 2.6 6.5 4.8H182z" fill="${C.gold2}"/><path d="M12 52h5v7h-5z" fill="${C.gold}"/>
${arch(46, 79)}${arch(156, 79)}${wheel(46, 79)}${wheel(156, 79)}`),

  // Caminhão baú (do 3/4 ao toco)
  truck: svg(`${shadow(101, 90)}
<rect x="8" y="14" width="122" height="54" rx="3.5" fill="${C.navy}"/>
${[32, 56, 80, 104].map((x) => `<path d="M${x} 17v48" stroke="#fff" stroke-opacity=".14" stroke-width="1.6"/>`).join('')}
<path d="M11 18h116" stroke="#fff" stroke-opacity=".18" stroke-width="2"/><path d="M16 18v44M24 18v44" stroke="#fff" stroke-width="1.2" opacity=".3"/>
<path d="M10 56h118" stroke="${C.gold}" stroke-width="3"/>
<rect x="6" y="67" width="182" height="7" rx="2" fill="${C.deep}"/>
<path d="M134 70V25c0-4 3-7 7-7h24c5 0 8 2 10 6l9.5 20c2 3 3 6 3 9.5V70z" fill="${C.navy}"/>
<path d="M141 25h22c3 0 5 1.4 6.2 3.8L177 44h-36z" fill="${C.glass}"/><path d="M146 41l8-13" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/>
<path d="M134 58h53.5" stroke="${C.gold}" stroke-width="2.6"/><path d="M160 46v20" stroke="${C.deep}" stroke-width="1.4" opacity=".5"/>
<rect x="164" y="50" width="7" height="2.4" rx="1.2" fill="${C.rim}"/>
<path d="M183 61h5.5v5H183z" fill="${C.gold2}"/><rect x="144" y="70" width="12" height="3" rx="1.5" fill="${C.rim}"/>
${arch(44, 78)}${arch(160, 78)}${wheel(44, 78)}${wheel(160, 78)}`),

  // Semirreboque baú (carreta), pino-rei à direita
  trailer: svg(`${shadow(98, 92)}
<rect x="6" y="14" width="176" height="52" rx="3.5" fill="${C.navy}"/>
${[30, 54, 78, 102, 126, 150].map((x) => `<path d="M${x} 17v46" stroke="#fff" stroke-opacity=".14" stroke-width="1.6"/>`).join('')}
<path d="M9 18h170" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>
<path d="M8.5 54h171" stroke="${C.gold}" stroke-width="3"/>
<path d="M14 18v44M22 18v44" stroke="#fff" stroke-width="1.2" opacity=".3"/>
<rect x="4" y="65" width="180" height="6.5" rx="2" fill="${C.deep}"/>
<path d="M150 71v12M158 71v12" stroke="${C.navy}" stroke-width="3" stroke-linecap="round"/><rect x="146" y="82" width="16" height="3" rx="1.5" fill="${C.deep}"/>
<rect x="176" y="71" width="12" height="4" rx="1.5" fill="${C.navy}"/>
<rect x="4" y="66" width="5" height="5" fill="${C.gold}"/>
${[30, 58, 86].map((x) => arch(x, 77, 15.5)).join('')}${[30, 58, 86].map((x) => wheel(x, 77, 12)).join('')}`),
};
