// Gerador das páginas de destino de anúncio (simular proteção).
// Uso: node _build/lp.mjs <pasta-do-repositório>   → grava <pasta>/<slug>.html para cada página de PAGES.
// (Lê js/config.js e assets/logos da pasta indicada; css/lp.css e js/lp.js ficam no repositório e são editados direto.)
// Reaproveita os ícones de build.mjs (sem executá-lo), as ilustrações de art.mjs e os textos de data.mjs.
// CSS próprio: css/lp.css (carregado só nestas páginas). JS próprio: js/lp.js. A página principal não muda.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as D from './data.mjs';
// Simulador: fotos reais recortadas (09/12; imagens geradas por IA, sem marcas) em assets/img/veiculo-*.webp|png.
// Os vetores de lp-art.mjs ficam guardados como alternativa.
const PHOTO = { car: 'carro', van: 'van', truck: 'caminhao', trailer: 'carreta' };
const PHOTO_WH = { car: [560, 215], van: [560, 209], truck: [560, 216], trailer: [640, 167] };

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE = resolve(process.argv[2] || resolve(HERE, '..'));

// Ícones: o mesmo dicionário P de build.mjs (fonte única), lido como texto.
const src = readFileSync(resolve(HERE, 'build.mjs'), 'utf8');
const P = new Function(`return ${src.slice(src.indexOf('const P = {') + 10, src.indexOf('};', src.indexOf('const P = {')) + 1)}`)();
const used = new Set();
const ic = (n, c = '') => { used.add(n); return `<svg class="avb-icon ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`; };
const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${[...used].map((k) => `<symbol id="i-${k}" viewBox="0 0 24 24">${P[k]}</symbol>`).join('')}</defs></svg>`;

const inlineLogo = (file, cls) => readFileSync(resolve(SITE, 'assets', 'logos', file), 'utf8')
  .replace(/<\?xml[^>]*>\s*/, '').replace(/<metadata[\s\S]*?<\/metadata>/g, '').replace(/<sodipodi:namedview[\s\S]*?\/>/g, '').replace(/<defs[\s\S]*?\/>/g, '')
  .replace(/\s(?:id|sodipodi:[\w-]+|inkscape:[\w-]+|xmlns:\w+|version|width|height|role|aria-label)="[^"]*"/g, '')
  .replace('<svg', `<svg class="${cls}" aria-hidden="true" focusable="false" preserveAspectRatio="xMinYMid meet"`)
  .replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim();

// Mensagens de WhatsApp: as mesmas de js/config.js (lidas do arquivo, para não duplicar texto).
const cfg = readFileSync(resolve(SITE, 'js', 'config.js'), 'utf8');
const WA = Object.fromEntries([...cfg.matchAll(/^\s*(\w+): '(Olá![^']*)'/gm)].map((m) => [m[1], m[2]]));
// href já pronto no HTML: sem JS o botão também abre o WhatsApp (com JS, config.js/lp.js colocam o número).
const waHref = (k) => `https://wa.me/?text=${encodeURIComponent(WA[k] || WA.padrao)}`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const roll = (label) => `<span class="roll"><span class="roll__in"><span>${label}</span><span aria-hidden="true">${label}</span></span></span>`;
const cta = (label, key = 'padrao', cls = 'avb-btn--cta avb-btn--xl', extra = '') => `<a class="avb-btn ${cls}" data-wa="${key}" href="${waHref(key)}"${extra}>${roll(label)}${ic('arrow-right')}</a>`;
const eyebrow = (t, extra = '') => `<p class="eyebrow overline ${extra}">${t}</p>`;
const checks = (items, cls = '') => `<ul class="checks ${cls}">${items.map((l) => `<li>${ic('check')}<span>${l}</span></li>`).join('')}</ul>`;
const faqItem = ([q, a], i) => `<details class="faq__item"${i === 0 ? ' open' : ''}><summary><span>${q}</span>${ic('plus')}</summary><div class="faq__a"><p>${a}</p></div></details>`;

// Logos da REDE AV (já aprovados, em assets/parceiros): seleção fixa para a vitrine compacta.
const LOGOS = JSON.parse(readFileSync(resolve(HERE, 'parceiros.json'), 'utf8')).map((l) => [l.n, l.f]);
const pickLogos = (n, seed) => { let a = seed; const r = () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; }; return LOGOS.map((l) => [r(), l]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]); };

/* ==========================================================================
   Conteúdo por página. Origem de cada texto: V3 = index.html no ar · Copy = 00_COPY_WEBSITE §x · NOVO = validar.
   ========================================================================== */
const byTitle = (t) => D.benefits.find((b) => b.t === t);
const diff = (t) => D.diffs.find((d) => d[1] === t);

const PAGES = {
  'simular-protecao': {
    title: 'Simular Proteção Veicular | AV Brasil Proteção', // NOVO (46)
    description: 'Simule grátis a proteção do seu carro, van, caminhão ou carreta. Rateio justo, assistência 24h em todo o Brasil e resposta pelo WhatsApp.', // NOVO (139)
    ogTitle: 'Simule a proteção do seu veículo | AV Brasil Proteção', // NOVO
    ogDescription: 'Proteção veicular colaborativa para carros, vans, caminhões e carretas em todo o Brasil. Assistência 24h e preço justo pelo rateio.', // Copy §8.3
    wa: 'padrao',
    hero: {
      eyebrow: 'Proteção Veicular', // V3 sem "• Desde 2007" (pedido do time, 03/12: o ano já está ao lado da logo)
      h1: ['Proteção veicular completa,', 'com o preço justo de quem divide.'], // Copy §3.1, variação A
      sub: 'Cuidamos do seu veículo e do seu bolso: você contribui na proporção do valor do veículo e conta com assistência 24 horas em todo o Brasil.', // NOVO
      seals: [['shield-check', 'Assistência 24h', 'Todo o Brasil'], ['calendar', 'Sem carência e sem fidelidade'], ['headset', 'Atendimento humano 24h']], // V3
    },
    sim: {
      title: 'Simule sua proteção em menos de 1 minuto', // Copy §7.3
      q: 'Qual é o seu veículo?', // NOVO
      // nomes: Copy §7.3 (tipo de veículo) · linha curta: resumo de Copy §3.8 (NOVO, validar)
      opts: [
        { k: 'carro', art: 'car', t: 'Automóvel ou SUV', d: 'Dia a dia, família ou aplicativo' },
        { k: 'van', art: 'van', t: 'Van ou furgão', d: 'Passageiros, entregas e trabalho' },
        { k: 'caminhao', art: 'truck', t: 'Caminhão ou rebocador', d: 'Do 3/4 ao cavalo mecânico' },
        { k: 'carreta', art: 'trailer', t: 'Semirreboque ou carreta', d: 'O implemento do seu frete' },
      ],
      more: 'Quer agilizar? Conte um pouco mais (opcional).', // NOVO
      fields: [ // rótulos: Copy §7.3 · exemplos: NOVO
        { id: 'modelo', label: 'Marca e modelo', ph: '', max: 60, ac: 'off' },
        { id: 'ano', label: 'Ano', ph: 'Ex.: 2020', max: 4, mode: 'numeric', ac: 'off' },
        { id: 'cidade', label: 'Cidade/UF', ph: 'Ex.: Belo Horizonte/MG', max: 60, ac: 'address-level2' },
      ],
      preview: 'Sua mensagem', // NOVO
      btn: 'Quero minha simulação', // Copy §7.3
      micro: 'Simulação gratuita e sem compromisso. Resposta pelo WhatsApp.', // V3
    },
    risk: {
      eyebrow: 'Imprevisto não avisa', // NOVO
      title: 'Vale a pena arriscar o que leva você adiante?', // NOVO (eco de "protegemos o que leva você adiante", V3)
      // dor: Copy §1.3 (NOVO na forma) · resposta: textos V3/Copy
      items: [
        ['wrench', 'Veículo parado é dinheiro perdido.', 'Assistência 24 horas em todo o Brasil e carro reserva, conforme o plano, para você não ficar parado.'],
        ['lock', 'Roubo e furto tiram o sono.', 'Rastreamento e monitoramento com pronta resposta: mais chances de recuperar o veículo.'],
        ['percent', 'Proteção cara por idade, perfil ou CEP.', 'Aqui você contribui na proporção do valor do seu veículo. Sem análise de perfil.'],
        ['zap', 'Burocracia na hora do acidente.', 'Em qualquer ocorrência, você fala direto com quem pode resolver.'],
      ],
    },
    benefits: {
      eyebrow: 'Benefícios para o seu veículo', // V3
      title: 'Tudo o que você precisa em um só lugar.', // pedido do time (03/12); antes V3 "Tudo o que você precisa, em uma proteção só." 
      cards: [
        { ...byTitle('Proteção do veículo'), li: ['Colisão', 'Incêndio', 'Roubo e furto', 'Fenômenos naturais'] }, // V3, sem a linha de perda total (percentual)
        byTitle('Proteção para terceiros'),
        byTitle('Rastreamento e monitoramento'),
        byTitle('Acidentes Pessoais por Passageiro (APP)'),
        byTitle('Carro reserva'), // nas páginas de caminhão este cartão sai (pedido do time, 03/12)
        // Pedido do time (03/12): entra no lugar de "Proteção de acessórios". Título juntando os cartões V3 "Vidros e para-brisas"
        // e "Retrovisores, faróis e lanternas"; texto NOVO, sem o percentual (regra de não publicar percentuais).
        { icon: 'panel', t: 'Vidros, faróis e retrovisores', d: 'Para-brisa trincado ou retrovisor quebrado? A reposição das peças entra na sua proteção, conforme o plano.' },
      ].map(({ icon, t, d, li }) => ({ icon, t, d, li: t === 'Proteção do veículo' ? li : null })),
      panel: { t: 'Assistência 24 horas', d: 'Socorro a qualquer hora, em todo o Brasil.', // V3
        li: ['Guincho e reboque', 'Socorro em pane elétrica ou falha mecânica', 'Pane seca (falta de combustível)', 'Troca de pneus', 'Chaveiro', 'Destombamento e retirada de buraco', 'Retorno ao domicílio', 'Hospedagem'] },
      note: 'Benefícios disponíveis conforme o plano contratado.', // V3
    },
    diffs: {
      eyebrow: 'Diferenciais', // V3
      title: 'Por que escolher a AV Brasil Proteção', // V3
      lead: 'Somos uma associação sem fins lucrativos: o que você paga serve para cobrir a proteção do grupo.', // adaptado de V3 (Sem fins lucrativos)
      items: [ // Copy §3.10 (cartões 5, 4, 7 e 13)
        ['user-check', 'Qualquer condutor habilitado', 'Não é preciso cadastrar quem vai dirigir. Basta ter CNH válida e compatível com o veículo.'],
        diff('Sem consulta ao SPC/Serasa'),
        ['tow', 'Guincho sem limite de km em eventos', diff('Guincho sem limite de km em eventos')[2]],
        ['smartphone', 'Autoatendimento completo', 'Aplicativo e chatbot 24h para emitir boleto, pedir assistência e acompanhar o rastreamento, mesmo fora do horário comercial.'],
      ],
    },
    rede: { lead: D.redeAv.lead, title: D.redeAv.title, perks: D.redeAv.perks, logos: 15, seed: 20261121 }, // V3
    faq: {
      title: 'Perguntas que todo mundo faz antes de entrar.', // V3
      items: [
        ['Como funciona a simulação?', 'Você conta pelo WhatsApp qual é o seu veículo e recebe a sua proposta, sem compromisso. Se fizer sentido para você, seguimos com a adesão.'], // NOVO
        ['Quais veículos vocês protegem?', 'Automóveis e SUVs, vans e furgões, caminhões e rebocadores, semirreboques e carretas. Simule pelo WhatsApp para confirmar o seu modelo.'], // Copy §3.12 #3
        ['Como é calculado o valor que eu pago?', 'Pelo rateio colaborativo: o custo mensal do grupo é dividido de forma proporcional ao valor do seu veículo na tabela FIPE.'], // Copy §3.12 #2 (sem a última frase)
        D.faq.find((f) => f[0].startsWith('Uso meu veículo')), // V3
        ['Tem carência, fidelidade ou multa para cancelar?', 'Não. Não há carência, e a adesão é mensal: você cancela quando quiser.'], // Copy §3.12 #6, encurtada
      ],
    },
    final: { title: 'Entre para a rede que cuida de quem está na estrada.', text: 'Simule a proteção do seu veículo e descubra como é possível ter proteção completa pagando o justo.', micro: 'Atendimento rápido pelo WhatsApp. Sem compromisso.' }, // V3
  },
};

/* --------------------------------------------------------------------------
   /simular-protecao-pesado (10/12/2026): derivada da genérica, só veículos pesados.
   Decisões do time nesta sessão: simulador com 2 opções; mensagens de WhatsApp próprias; título = Copy §3.1 variação B;
   sem "Carro reserva" (nem no cartão nem no texto); faixa de riscos refeita a partir da página antiga (custo do conserto +
   números recentes com fonte); Diferenciais, REDE AV, Como se associar e chamada final iguais aos da genérica.
   -------------------------------------------------------------------------- */
const G = PAGES['simular-protecao'];
PAGES['simular-protecao-pesado'] = {
  ...G,
  title: 'Proteção para Caminhão e Carreta | AV Brasil Proteção', // NOVO
  description: 'Simule grátis a proteção do seu caminhão, rebocador, carreta ou semirreboque. Assistência 24h em todo o Brasil e resposta pelo WhatsApp.', // NOVO
  ogTitle: 'Simule a proteção do seu caminhão ou carreta | AV Brasil Proteção', // NOVO
  ogDescription: 'Proteção veicular colaborativa para caminhões, rebocadores, carretas e semirreboques em todo o Brasil. Assistência 24h e preço justo pelo rateio.', // adaptado de Copy §8.3
  wa: 'pesado',
  hero: {
    ...G.hero,
    h1: ['Seu veículo é seu sustento.', 'A gente protege os dois.'], // Copy §3.1, variação B (aprovado pelo time, 10/12)
    sub: 'Proteção para caminhão, rebocador, carreta e semirreboque, com assistência 24 horas em todo o Brasil.', // NOVO (aprovado pelo time, 10/12)
    // Imagem gerada por IA (Gemini, 10/12): miniaturas só de pesados, sem pessoas e sem marcas.
    bg: { src: 'foto-miniaturas-pesados', w: 1600, h: 900 },
  },
  sim: {
    ...G.sim,
    opts: [ // nomes: pedido do time (10/12) · linhas curtas: as mesmas da genérica
      { k: 'pesado_caminhao', art: 'truck', t: 'Caminhão ou Rebocador', d: 'Do 3/4 ao cavalo mecânico' },
      { k: 'pesado_carreta', art: 'trailer', t: 'Carreta ou Semirreboque', d: 'O implemento do seu frete' },
    ],
  },
  risk: null,
  // Faixa de riscos (pedido do time, 10/12): base na página antiga, textos NOVOS. Peças: mesmos valores da página antiga.
  cost: {
    eyebrow: 'Imprevisto não avisa', // genérica
    title: 'Não ter proteção <span class="lp-em">pode custar mais caro</span> do que você imagina.', // página antiga
    label: 'Exemplo de orçamento', // NOVO
    case: 'Conserto de um caminhão após colisão frontal', // NOVO
    parts: [['Capô', 10500], ['Para-lama', 3470], ['Grade dianteira', 1900], ['Para-choque', 2870], ['Farol', 1400], ['Conjunto de radiadores', 4295], ['Travessa do chassi', 2875], ['Hélice do motor', 2800], ['Guincho e assistência', 4300]],
    totalLabel: 'Total do conserto', // NOVO
    note: 'Valores de referência. Podem variar conforme o modelo e a região.', // NOVO
    after: 'Sem proteção, essa conta é toda sua. Com a AV, você paga só a participação que escolheu na adesão, e o restante fica com a proteção, conforme o plano.', // NOVO (base: Copy §3.4 passo 3)
    photos: [['risco-batida-principal', 960, 640], ['risco-batida-detalhe', 720, 480]], // geradas por IA (Gemini, 10/12)
  },
  odds: {
    eyebrow: 'Os números da estrada', // NOVO
    title: 'Vale a pena colocar a <span class="lp-em">sua tranquilidade</span> em risco?', // página antiga
    // [ícone, número (count = inteiro animado), texto do número, resposta da AV, fonte]: números NOVOS, com fonte (validar)
    items: [
      ['alert', { n: 199 }, 'acidentes por dia nas rodovias federais', 'Proteção do veículo e proteção para terceiros, conforme o plano.', 'PRF, balanço de 2025'],
      ['tire', { v: '58,9%' }, 'das rodovias avaliadas têm problemas de conservação', 'Destombamento, retirada de buraco e assistência 24 horas em todo o Brasil.', 'Pesquisa CNT de Rodovias 2026'],
      ['lock', { pre: '+', n: 23 }, 'roubos de carga por dia no Brasil', 'Rastreamento e monitoramento com pronta resposta: mais chances de recuperar o seu veículo.', 'NTC&amp;Logística, levantamento de 2025'],
      ['tow', { t: 'Veículo parado' }, 'é dinheiro perdido', 'Assistência 24 horas onde você estiver: guincho, socorro mecânico e troca de pneu, conforme o plano.', null],
    ],
    photos: [['risco-rodovia', 960, 640], ['risco-noite', 720, 480]], // geradas por IA (Gemini, 10/12)
  },
  benefits: {
    ...G.benefits,
    // Pedido do time (10/12): sem "Carro reserva"; sai também o APP. Entram "Proteção de acessórios" e "Destombamento e retirada de buraco".
    cards: [
      { ...byTitle('Proteção do veículo'), li: ['Colisão', 'Incêndio', 'Roubo e furto', 'Fenômenos naturais'] }, // igual à genérica
      byTitle('Proteção para terceiros'),
      byTitle('Rastreamento e monitoramento'),
      { ...byTitle('Proteção de acessórios'), li: ['Implemento rodoviário', 'Munck', 'Kit gás'] }, // V3 (ordem: implemento primeiro)
      byTitle('Destombamento e retirada de buraco'), // V3
      G.benefits.cards[5], // Vidros, faróis e retrovisores (igual à genérica)
    ].map(({ icon, t, d, li }) => ({ icon, t, d, li: li && (t === 'Proteção do veículo' || t === 'Proteção de acessórios') ? li : null })),
    // Painel: sem "Destombamento e retirada de buraco" (virou cartão); carro reserva já não estava no painel.
    panel: { ...G.benefits.panel, li: G.benefits.panel.li.filter((l) => !l.startsWith('Destombamento')) },
  },
  faq: {
    ...G.faq,
    items: G.faq.items.map((f) => (f[0] === 'Quais veículos vocês protegem?'
      ? [f[0], 'Caminhões e rebocadores, carretas e semirreboques. Simule pelo WhatsApp para confirmar o seu modelo.'] // adaptado de Copy §3.12 #3
      : f)),
  },
};

/* ---- Faixa de riscos: genérica (4 dores) ou de pesados (custo do conserto + números) ---- */
const brl = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
const pic = (name, w, h, cls = '') => `<picture><source srcset="assets/img/${name}.webp" type="image/webp"><img${cls ? ` class="${cls}"` : ''} src="assets/img/${name}.jpg" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></picture>`;
function riskSection(p) {
  if (!p.cost) return `<!-- 02 · RISCO (dores do público, Copy §1.3) -->
<section id="riscos" class="lp-risk avb-section" aria-labelledby="risk-title">
  <div class="avb-container lp-risk__in">
    <div class="lp-risk__media" aria-hidden="true">
      <span class="lp-risk__dots"></span>
      <div class="lp-risk__ph lp-risk__ph--a"><img src="assets/img/foto-caminhao-na-estrada.jpg" alt="" width="780" height="438" loading="lazy" decoding="async"></div>
      <div class="lp-risk__ph lp-risk__ph--b"><img src="assets/img/foto-casal-no-carro.jpg" alt="" width="740" height="494" loading="lazy" decoding="async"></div>
      <div class="hchip lp-risk__chip">${ic('shield-check')}<span><strong>Assistência 24h</strong><small>Todo o Brasil</small></span></div>
    </div>
    <div class="lp-risk__copy">
      ${eyebrow(p.risk.eyebrow)}
      <h2 id="risk-title" class="h1" data-reveal>${p.risk.title}</h2>
      <ul class="lp-risk__list">${p.risk.items.map(([i, t, d]) => `<li data-reveal><span class="tile">${ic(i)}</span><div><h3 class="h4">${t}</h3><p class="body-md">${d}</p></div></li>`).join('')}</ul>
    </div>
  </div>
</section>`;
  const c = p.cost, o = p.odds, total = c.parts.reduce((s, [, v]) => s + v, 0);
  const media = (ph, mod, chip = '') => `<div class="lp-cost__media lp-cost__media--${mod}" aria-hidden="true" data-pair>
      <span class="lp-risk__dots"></span>
      <div class="lp-cost__ph lp-cost__ph--a" data-pair-a>${pic(...ph[0])}</div>
      <div class="lp-cost__ph lp-cost__ph--b" data-pair-b>${pic(...ph[1])}</div>${chip}
    </div>`;
  const stat = (s) => s.t ? `<strong class="lp-odds__n lp-odds__n--t">${s.t}</strong>`
    : `<strong class="lp-odds__n">${s.pre || ''}${s.n != null ? `<span data-count="${s.n}" style="min-width:${String(s.n).length}ch">${s.n}</span>` : s.v}</strong>`;
  return `<!-- 02 · RISCO (pesados): A) quanto custa uma batida · B) os números da estrada -->
<section id="riscos" class="lp-cost avb-section" aria-labelledby="cost-title">
  <div class="avb-container lp-cost__row">
    ${media(c.photos, 'a')}
    <div class="lp-cost__copy">
      ${eyebrow(c.eyebrow)}
      <h2 id="cost-title" class="h1" data-reveal>${c.title}</h2>
      <figure class="lp-bill" data-reveal data-bill>
        <figcaption class="lp-bill__head"><span class="overline">${c.label}</span><span class="lp-bill__case">${c.case}</span></figcaption>
        <ul class="lp-bill__list">${c.parts.map(([n, v], i) => `<li style="--i:${i}"><span class="lp-bill__n">${n}</span><span class="lp-bill__dots" aria-hidden="true"></span><span class="lp-bill__v">R$ ${brl(v)}</span></li>`).join('')}</ul>
        <p class="lp-bill__total"><span>${c.totalLabel}</span><strong>R$ <span data-bill-total="${total}">${brl(total)}</span></strong></p>
      </figure>
      <p class="caption lp-bill__note">${c.note}</p>
      <p class="body-lg lp-cost__after" data-reveal>${c.after}</p>
      <div data-reveal>${cta('Simular proteção', p.wa)}</div>
    </div>
  </div>
  <div class="avb-container lp-cost__row lp-cost__row--b">
    <div class="lp-cost__copy lp-odds">
      ${eyebrow(o.eyebrow)}
      <h2 id="odds-title" class="h1" data-reveal>${o.title}</h2>
      <ul class="lp-odds__list">${o.items.map(([i, s, t, a, src]) => `<li data-reveal><span class="tile">${ic(i)}</span><div><p class="lp-odds__stat">${stat(s)} <span class="lp-odds__t">${t}</span></p><p class="lp-odds__ans">${ic('shield-check')}<span>${a}</span></p>${src ? `<p class="caption lp-odds__src">Fonte: ${src}.</p>` : ''}</div></li>`).join('')}</ul>
    </div>
    ${media(o.photos, 'b', `\n      <div class="hchip lp-risk__chip lp-cost__chip">${ic('shield-check')}<span><strong>Assistência 24h</strong><small>Todo o Brasil</small></span></div>`)}
  </div>
</section>`;
}

/* ==========================================================================
   Marcação
   ========================================================================== */
function page(slug, p) {
  used.clear();
  const url = `https://avbrasilprotecao.com.br/${slug}`;
  const logos = pickLogos(p.rede.logos, p.rede.seed);
  const bg = p.hero.bg || { src: 'foto-miniaturas-veiculos', w: 1600, h: 893 };
  const body = `
<a class="skip" href="#conteudo">Pular para o conteúdo</a>

<header class="hdr lp-hdr" data-header>
  <div class="avb-container hdr__in">
    <a class="hdr__logo" href="#inicio" aria-label="AV Brasil Proteção, voltar ao início">
      ${inlineLogo('av-brasil-protecao-logo-negativo.svg', 'hdr__logo--neg')}
      ${inlineLogo('av-brasil-protecao-logo.svg', 'hdr__logo--pos')}
    </a>
    <p class="lp-since"><span class="lp-since__l">Desde</span> <strong class="lp-since__y">2007</strong></p>
    <nav class="hdr__nav" aria-label="Nesta página"><ul><li><a href="#beneficios">Benefícios</a></li><li><a href="#diferenciais">Por que a AV</a></li><li><a href="#duvidas">Dúvidas</a></li></ul></nav>
    <div class="hdr__act">${cta('Simular proteção', p.wa, 'avb-btn--cta hdr__cta')}</div>
  </div>
</header>

<main id="conteudo">

<!-- 01 · HERO + SIMULADOR -->
<section id="inicio" class="hero lp-hero avb-on-brand" data-tone="dark" aria-labelledby="hero-title">
  <div class="hero__bg lp-hero__bg" aria-hidden="true"><picture><source srcset="assets/img/${bg.src}.webp" type="image/webp"><img src="assets/img/${bg.src}.jpg" alt="" width="${bg.w}" height="${bg.h}" fetchpriority="high"></picture></div>
  <svg class="hero__waves" aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="none">${Array.from({ length: 9 }, (_, i) => `<path d="M-20 ${140 + i * 38} C 280 ${40 + i * 30}, 520 ${300 + i * 22}, 800 ${160 + i * 34} S 1280 ${60 + i * 40}, 1480 ${200 + i * 30}" fill="none" stroke="#fff" stroke-width="1.4"/>`).join('')}</svg>
  <div class="avb-container hero__in lp-hero__in">
    <div class="hero__copy lp-hero__copy">
      ${eyebrow(p.hero.eyebrow, 'eyebrow--gold')}
      <h1 id="hero-title" class="hero__title lp-hero__title"><span class="ln"><span>${p.hero.h1[0]}</span></span> <span class="ln"><span class="hl">${p.hero.h1[1]}</span></span></h1>
      <p class="hero__sub body-lg">${p.hero.sub}</p>
    </div>
    <ul class="lp-seals" aria-label="Diferenciais">${p.hero.seals.map(([i, t, s]) => `<li class="avb-seal avb-seal--on-brand"><span class="avb-seal__icon">${ic(i)}</span><span class="avb-seal__text">${t}${s ? `<small>${s}</small>` : ''}</span></li>`).join('')}</ul>
    <div class="sim-wrap">
      <div class="susep susep--lp"><img src="assets/img/selo-susep.svg" alt="Cadastrada na SUSEP" width="128" height="128" decoding="async"></div>
      <div class="sim" id="simular" data-sim>
        <h2 class="sim__title">${p.sim.title}</h2>
        <p class="sim__q" id="sim-q"><span class="sim__n" aria-hidden="true">1</span>${p.sim.q}</p>
        <ul class="sim__opts" data-sim-opts aria-labelledby="sim-q">${p.sim.opts.map((o) => `<li><a class="sim__opt" data-sim-opt="${o.k}" data-wa="${o.k}" href="${waHref(o.k)}"><span class="sim__art" aria-hidden="true"><picture><source srcset="assets/img/veiculo-${PHOTO[o.art]}.webp" type="image/webp"><img src="assets/img/veiculo-${PHOTO[o.art]}.png" alt="" width="${PHOTO_WH[o.art][0]}" height="${PHOTO_WH[o.art][1]}" decoding="async"></picture></span><span class="sim__t">${o.t}</span><span class="sim__d">${o.d}</span><span class="sim__ok" aria-hidden="true">${ic('check')}</span></a></li>`).join('')}</ul>
        <div class="sim__more" data-sim-more hidden>
          <p class="sim__q"><span class="sim__n" aria-hidden="true">2</span>${p.sim.more}</p>
          <div class="sim__fields">${p.sim.fields.map((f) => `<div class="avb-field sim__f sim__f--${f.id}"><label class="avb-label" for="sim-${f.id}">${f.label}</label><input class="avb-input" id="sim-${f.id}" name="${f.id}" type="text" maxlength="${f.max}" autocomplete="${f.ac}"${f.mode ? ` inputmode="${f.mode}" pattern="[0-9]*"` : ''}${f.ph ? ` placeholder="${esc(f.ph)}"` : ''} data-sim-field="${f.id}"></div>`).join('')}</div>
        </div>
        <div class="sim__msg"><p class="sim__msg-l overline">${ic('message-circle')}${p.sim.preview}</p><p class="sim__bubble" data-sim-preview aria-live="polite">${WA[p.wa]}</p></div>
        ${cta(p.sim.btn, p.wa, 'avb-btn--cta avb-btn--xl avb-btn--block sim__go', ' data-sim-go')}
        <p class="sim__micro caption">${ic('shield-check')}${p.sim.micro}</p>
      </div>
    </div>
  </div>
</section>

${riskSection(p)}

<!-- 03 · NÚMEROS (V3) -->
<section id="numeros" class="nums avb-on-brand" data-tone="dark" aria-labelledby="nums-title">
  <svg class="nums__waves" aria-hidden="true" viewBox="0 0 1440 500" preserveAspectRatio="none">${Array.from({ length: 8 }, (_, i) => `<path d="M-20 ${60 + i * 52} C 300 ${i * 30}, 600 ${300 + i * 12}, 900 ${100 + i * 40} S 1300 ${40 + i * 50}, 1480 ${120 + i * 36}" fill="none" stroke="#fff" stroke-width="1.4"/>`).join('')}</svg>
  <div class="avb-container">
    <h2 id="nums-title" class="h1 nums__title" data-reveal>A ajuda mútua funciona. Os números provam.</h2>
    <p class="nums__since overline" data-reveal>Desde 2007</p>
    <p class="nums__top" data-reveal><span class="nums__pre">${D.numbersTop.pre}</span> <span class="nums__big"><span class="nums__n" data-count="${D.numbersTop.n}" style="min-width:${String(D.numbersTop.n).length}ch">${D.numbersTop.n}</span> <span class="nums__suf">${D.numbersTop.suf}</span></span> <span class="nums__topcap">${D.numbersTop.cap}</span></p>
    <ul class="nums__grid">${D.numbers.map((n) => `<li data-reveal><p class="nums__v"><span class="nums__pre">${n.pre}</span><span class="nums__n" data-count="${n.n}" style="min-width:${String(n.n).length}ch">${n.n}</span><span class="nums__suf">${n.suf}</span></p><p class="nums__cap body-md">${n.cap}</p></li>`).join('')}</ul>
  </div>
</section>

<!-- 04 · BENEFÍCIOS (recorte da V3, em grade) -->
<section id="beneficios" class="lp-ben avb-section" aria-labelledby="ben-title">
  <div class="avb-container">
    <header class="center">
      ${eyebrow(p.benefits.eyebrow)}
      <h2 id="ben-title" class="h1" data-reveal>${p.benefits.title}</h2>
    </header>
    <div class="lp-ben__grid">
      <ul class="lp-ben__cards">${p.benefits.cards.map((b) => `<li class="lp-bcard" data-reveal><span class="tile">${ic(b.icon)}</span><h3 class="h4">${b.t}</h3><p class="body-sm">${b.d}</p>${b.li ? `<p class="lp-bcard__tags">${b.li.map((l) => `<span>${l}</span>`).join('')}</p>` : ''}</li>`).join('')}</ul>
      <aside class="lp-ben__panel avb-on-brand" data-reveal aria-labelledby="assist-title"><span class="tile tile--gold">${ic('truck')}</span><h3 id="assist-title" class="h3">${p.benefits.panel.t}</h3><p class="body-md">${p.benefits.panel.d}</p>${checks(p.benefits.panel.li, 'lp-checks')}</aside>
    </div>
    <div class="lp-ben__cta" data-reveal>${cta('Simular proteção', p.wa)}<p class="caption">${p.benefits.note}</p></div>
  </div>
</section>

<!-- 05 · DIFERENCIAIS (faixa com 4 ícones) -->
<section id="diferenciais" class="lp-dif avb-on-brand" data-tone="dark" aria-labelledby="dif-title">
  <div class="avb-container">
    <header class="center">
      ${eyebrow(p.diffs.eyebrow, 'eyebrow--gold')}
      <h2 id="dif-title" class="h1" data-reveal>${p.diffs.title}</h2>
      <p class="body-lg" data-reveal>${p.diffs.lead}</p>
    </header>
    <ul class="lp-dif__grid">${p.diffs.items.map(([i, t, d]) => `<li data-reveal><span class="lp-dif__ic">${ic(i === 'search-x' ? 'search-x' : i)}</span><h3 class="h4">${t}</h3><p class="body-sm">${d}</p></li>`).join('')}</ul>
  </div>
</section>

<!-- 06 · COMO SE ASSOCIAR (V3, estradinha) -->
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

<!-- 07 · REDE AV (compacta, sem link para fora) -->
<section id="rede-av" class="lp-rede avb-section" aria-labelledby="rede-title">
  <div class="avb-container lp-rede__in">
    <div class="lp-rede__phone" aria-hidden="true">
      <div class="phone"><div class="phone__screen lp-rede__screen">
        <img class="lp-rede__plogo" src="assets/img/logo-redeav.svg" alt="" width="636" height="239" loading="lazy">
        <p class="lp-rede__ptitle">Descontos e cashback</p>
        <span class="pv__bar w80"></span><span class="pv__bar w60"></span>
        <div class="lp-rede__pgrid">${logos.slice(0, 9).map(([n, f]) => `<span class="ptile"><img src="assets/parceiros/${f}" alt="" width="231" height="231" loading="lazy" decoding="async"></span>`).join('')}</div>
        <span class="pv__btn"></span>
      </div></div>
    </div>
    <div class="lp-rede__copy">
      <img class="rede__logo" src="assets/img/logo-redeav.svg" alt="REDE AV" width="636" height="239" loading="lazy" decoding="async">
      <h2 id="rede-title" class="h1" data-reveal>${p.rede.title}</h2>
      <p class="body-lg" data-reveal>${p.rede.lead}</p>
      <ul class="lp-rede__perks">${p.rede.perks.map((k) => `<li data-reveal><span class="tile">${ic(k.icon)}</span><div><h3 class="h4">${k.t}</h3><p class="body-sm">${k.d}</p></div></li>`).join('')}</ul>
      <ul class="lp-rede__logos" aria-label="Alguns parceiros da REDE AV">${logos.slice(9).map(([n, f]) => `<li class="ptile"><img src="assets/parceiros/${f}" alt="${esc(n)}" width="231" height="231" loading="lazy" decoding="async"></li>`).join('')}</ul>
      <p class="caption lp-rede__note">Vantagens conforme as regras de cada parceiro.</p>
    </div>
  </div>
</section>

<!-- 08 · DÚVIDAS -->
<section id="duvidas" class="faq avb-section" aria-labelledby="faq-title">
  <div class="avb-container faq__in">
    <div class="faq__head">
      ${eyebrow('Dúvidas')}
      <h2 id="faq-title" class="h1" data-reveal>${p.faq.title}</h2>
    </div>
    <div class="faq__list">${p.faq.items.map(faqItem).join('')}</div>
  </div>
</section>

<!-- 09 · CTA FINAL (V3) -->
<section class="final" aria-labelledby="final-title">
  <div class="avb-container final__in">
    <h2 id="final-title" class="mega mega--sm" data-reveal>${p.final.title}</h2>
    <p class="body-lg" data-reveal>${p.final.text}</p>
    <div data-reveal>${cta('Simular proteção', p.wa, 'avb-btn--secondary avb-btn--xl')}</div>
    <p class="caption" data-reveal>${p.final.micro}</p>
  </div>
</section>

</main>

<!-- 10 · RODAPÉ ENXUTO -->
<footer id="contato" class="foot lp-foot avb-on-brand" data-tone="dark">
  <img class="foot__mark" data-foot-mark src="assets/logos/av-brasil-protecao-simbolo-negativo.svg" alt="" aria-hidden="true" width="400" height="320" loading="lazy">
  <div class="avb-container foot__in">
    <div class="foot__grid lp-foot__grid">
      <div class="foot__brand"><img src="assets/logos/av-brasil-protecao-logo-negativo.svg" alt="AV Brasil Proteção" width="160" height="64" loading="lazy"><p class="body-sm foot__tag">AV Brasil Proteção. Proteção que anda junto.</p><div class="susep susep--foot"><img src="assets/img/selo-susep-horizontal.svg" alt="Cadastrada na SUSEP" width="176" height="64" loading="lazy" decoding="async"></div></div>
      <div><h3 class="overline foot__h">Central de Atendimento 24h</h3><a class="foot__tel" href="tel:08005003535">0800 500 3535</a><p class="body-sm">Assistência, eventos, monitoramento e rastreamento em um só número.</p><h3 class="overline foot__h foot__h--2">E-mail</h3><a class="body-sm" href="mailto:contato@avbrasilprotecao.com.br">contato@avbrasilprotecao.com.br</a></div>
      <div><h3 class="overline foot__h">Sede</h3><address class="body-sm">Av. Pres. Tancredo Neves, 2163 – Loja 06 – Paquetá<br>Belo Horizonte – MG – CEP 31330-472</address><h3 class="overline foot__h foot__h--2">Privacidade</h3><ul class="foot__links"><li><a href="/politica-de-privacidade">Política de Privacidade</a></li></ul></div>
    </div>
    <p class="caption foot__legal">© <span data-year>2026</span> <span data-config="RAZAO_SOCIAL">ASSOCIACAO DOS VEICULOS PESADOS</span> – CNPJ <span data-config="CNPJ">09.143.414/0001-44</span>. Todos os direitos reservados.</p>
  </div>
</footer>

<a class="fwa" data-wa="${p.wa}" href="${waHref(p.wa)}" hidden>${ic('message-circle')}<span class="fwa__txt">Falar no WhatsApp</span></a>

<div class="cookie" role="region" aria-label="Cookies" hidden>
  <p class="body-sm">Usamos cookies para melhorar sua experiência. Você pode aceitar todos ou escolher apenas os essenciais.</p>
  <div class="cookie__act"><button type="button" class="avb-btn avb-btn--secondary avb-btn--sm" data-cookie="all">Aceitar todos</button><button type="button" class="avb-btn avb-btn--outline avb-btn--sm" data-cookie="min">Somente essenciais</button><a class="cookie__link" href="/politica-de-privacidade">Política de Privacidade</a></div>
</div>
`;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="noindex, nofollow, noarchive">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.ogTitle)}">
<meta property="og:description" content="${esc(p.ogDescription)}">
<meta name="theme-color" content="#2A4A7A">
<script>(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion-ok");setTimeout(function(){if(!window.__lpready)d.classList.remove("motion-ok")},4500)}})(document.documentElement)</script>
<link rel="icon" type="image/svg+xml" href="assets/logos/av-brasil-protecao-simbolo.svg">
<link rel="stylesheet" href="css/fonts.css">
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components/bundle.css">
<link rel="stylesheet" href="css/styles.css">
<link rel="stylesheet" href="css/lp.css">
</head>
<body class="lp" data-lp="${slug}">
${sprite()}
${body}
<script defer src="assets/vendor/gsap.min.js"></script>
<script defer src="assets/vendor/ScrollTrigger.min.js"></script>
<script defer src="assets/vendor/lenis.min.js"></script>
<script defer src="js/config.js"></script>
<script defer src="js/lp.js"></script>
</body>
</html>
`;
}

for (const [slug, p] of Object.entries(PAGES)) {
  const html = page(slug, p);
  writeFileSync(resolve(SITE, `${slug}.html`), html);
  console.log(`${slug}.html`, html.length, 'bytes');
}
