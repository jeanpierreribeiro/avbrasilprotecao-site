/* ==========================================================================
   Protótipo 02 — configuração central
   Script clássico (sem módulos): funciona também aberto por duplo clique (file://).
   Todas as variáveis {{…}} do copy ficam AQUI (COPY_WEBSITE §9, "Dados ainda a preencher").
   Mensagens de WhatsApp: literais do copy §7.1 e §7.2 — não editar o texto.
   ========================================================================== */

const CONFIG = {
  WHATSAPP: '558007112120', // +55 800 711 2120 (somente dígitos com DDI)
  URL_AREA_ASSOCIADO: '{{URL_AREA_ASSOCIADO}}', // AV Connect: página de login (só um link; o ambiente do associado fica para um segundo momento)
  URL_APP: '{{URL_APP}}', // REDE AV: clique nos parceiros leva ao app (um link só, pendente)
  URL_RASTREAMENTO: '{{URL_RASTREAMENTO}}',
  URL_GOOGLE_PLAY: '{{URL_GOOGLE_PLAY}}',
  URL_APP_STORE: '{{URL_APP_STORE}}',
  URL_VAGAS: '{{URL_VAGAS}}',
  INSTAGRAM: '{{INSTAGRAM}}',
  FACEBOOK: '{{FACEBOOK}}',
  LINKEDIN: '{{LINKEDIN}}',
  DEPOIMENTO_1_URL: '{{DEPOIMENTO_1_URL}}', // Instagram ou YouTube
  DEPOIMENTO_2_URL: '{{DEPOIMENTO_2_URL}}',
  DEPOIMENTO_3_URL: '{{DEPOIMENTO_3_URL}}',
  // Páginas de anúncio (/simular-protecao…): pixel/tag só carregam com o ID preenchido E depois do "Aceitar todos" dos cookies.
  META_PIXEL_ID: '{{META_PIXEL_ID}}', // só dígitos
  GOOGLE_ADS_ID: '{{GOOGLE_ADS_ID}}', // ex.: AW-123456789
  GOOGLE_ADS_LABEL: '{{GOOGLE_ADS_LABEL}}', // rótulo da conversão "clique no WhatsApp"
  RAZAO_SOCIAL:'ASSOCIACAO DOS VEICULOS PESADOS',
  CNPJ: '09.143.414/0001-44',
};

const WA_MESSAGES = {
  padrao: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção do meu veículo.',
  carro: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção do meu carro.',
  van: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção da minha van/furgão.',
  caminhao: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção do meu caminhão.',
  carreta: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção da minha carreta.',
  // Página /simular-protecao-pesado (textos novos aprovados pelo time em 10/12/2026)
  pesado: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção do meu caminhão/rebocador ou carreta/semirreboque.',
  pesado_caminhao: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção do meu caminhão ou rebocador.',
  pesado_carreta: 'Olá! Vim pelo site da AV Brasil Proteção e quero simular a proteção da minha carreta ou semirreboque.',
};

const isPlaceholder = (v) => typeof v === 'string' && v.startsWith('{{');

function waLink(key = 'padrao') {
  const text = encodeURIComponent(WA_MESSAGES[key] ?? WA_MESSAGES.padrao);
  const phone = isPlaceholder(CONFIG.WHATSAPP) ? '' : CONFIG.WHATSAPP.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${text}`;
}

/** [data-wa] → WhatsApp · [data-url] → URL externa · [data-config] → texto · [data-year] → ano */
function applyConfig(root = document) {
  root.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  root.querySelectorAll('[data-url]').forEach((a) => {
    const v = CONFIG[a.dataset.url];
    if (!v || isPlaceholder(v)) { a.href = '#'; a.dataset.todo = a.dataset.url; return; }
    a.href = v; a.target = '_blank'; a.rel = 'noopener';
  });
  root.querySelectorAll('[data-config]').forEach((el) => { el.textContent = CONFIG[el.dataset.config] ?? el.textContent; });
  root.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
}

window.AVB = { CONFIG, WA_MESSAGES, waLink, applyConfig };
