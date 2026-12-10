// Copy literal — COPY_WEBSITE_AV_BRASIL_PROTECAO.md v1.1 + decisões de 03/11/2026 (Ajustes_site.pdf), V2.
// V3: reunião de 10/11/2026 (nova ordem das faixas, textos e menu); mudanças em docs/ajustes-v3.md.
// Onde o texto difere da copy v1.1, a mudança está na lista de cortes e reescritas (docs/lista-de-cortes-e-reescritas.md).

export const menu = [
  ['Início', '#inicio'], ['Benefícios', '#beneficios'], ['Veículos', '#tipos-de-veiculos'],
  ['Diferenciais', '#diferenciais'], ['Quem somos', '#quem-somos'],
  ['Contato', '#contato'],
];

// REDE AV (substitui o carrossel de 3 cartões). Texto para validação; logos dos parceiros pendentes: espaços reservados.
export const redeAv = {
  // V3 (10/11): no lugar da sobrelinha "Rede AV · Clube de vantagens", a logo da REDE AV, discreta.
  logo: { src: 'assets/img/logo-redeav.svg', alt: 'REDE AV', w: 636, h: 239 },
  title: 'Descubra como é fácil economizar!',
  lead: 'A REDE AV é o clube de vantagens da AV Brasil Proteção. Descontos e cashback em lojas físicas e online, do posto de combustível à farmácia.',
  perks: [
    { icon: 'percent', t: 'Descontos todo dia', d: 'Postos de combustível, farmácias, beleza e bem-estar, casa e alimentação. Ofertas perto de você e nas lojas online.' },
    { icon: 'coins', t: 'Cashback no PIX', d: 'Parte do que você compra volta como dinheiro, para sacar via PIX, nas lojas online participantes.' },
    { icon: 'map-pin', t: 'Vantagens em todo o Brasil', d: 'Grandes parceiros e parceiros próprios, onde você estiver.' },
  ],
  cta: 'Conhecer a REDE AV',
  note: 'Baixe o app e comece a explorar. Vantagens conforme as regras de cada parceiro.',
  // 3 faixas de logos que deslizam com a rolagem (1ª → direita, 2ª ← esquerda, 3ª → direita). Logos pendentes: espaços reservados.
  rows: 3,
  tiles: 24,

};

// Depoimentos: só espaços reservados (foto, nome e link a enviar pela AV). Plataforma: Instagram ou YouTube.
// V3 (10/11): faixa suprimida até chegarem foto, nome e link. Para voltar: true e `node _build/build.mjs`.
export const showTestimonials = false;
export const testimonials = [
  { n: 1, platform: 'instagram', btn: 'Ver no Instagram' },
  { n: 2, platform: 'youtube', btn: 'Assistir no YouTube' },
  { n: 3, platform: 'instagram', btn: 'Ver no Instagram' },
];

// Números (Ajustes_site.pdf, 03/11/2026). Destaque grande e sozinho em cima; 4 menores abaixo.
export const numbersTop = { pre: 'Mais de', n: 130, suf: 'mil', cap: 'acionamentos dos benefícios da AV Brasil Proteção' };
export const numbers = [
  { pre: '+R$', n: 200, suf: 'milhões', cap: 'em indenizações aos associados' },
  { pre: '+R$', n: 50, suf: 'milhões', cap: 'em veículos recuperados' },
  { pre: '+', n: 10, suf: 'mil', cap: 'acionamentos de eventos' },
  { pre: '+', n: 20, suf: 'mil', cap: 'acionamentos de guincho 24 horas' },
];

// §3.3
export const values = [
  ['users', 'Associativismo', 'A força está no grupo. Cada associado protege e é protegido.'],
  ['eye', 'Transparência', 'Você sabe para onde vai cada real do rateio.'],
  ['shield-check', 'Integridade', 'Fazemos o certo, mesmo quando ninguém está olhando.'],
  ['handshake', 'Comprometimento', 'Seu problema vira nosso problema até ser resolvido.'],
  ['headset', 'Dedicação', 'Atendimento de gente que se importa com você.'],
];

// §3.4
export const how = [
  ['Você se associa', 'Faz a simulação, escolhe o plano ideal para o seu veículo e passa por uma vistoria rápida.'],
  ['Todos contribuem de forma justa', 'Todo mês, os custos com os eventos do grupo e a operação da associação são divididos entre os associados, na proporção do valor de cada veículo (tabela FIPE).'],
  ['Aconteceu um imprevisto? O grupo cobre', 'A associação arca com o reparo ou a indenização, conforme o seu plano. Você paga apenas a participação que escolheu na adesão.'],
  ['Ninguém lucra com o seu problema', 'O que é arrecadado volta para os próprios associados, em proteção e benefícios.'],
];

// §3.5
export const join = [
  ['Simule pelo WhatsApp', 'Conte qual é o seu veículo e receba sua proposta.'],
  ['Escolha o seu plano', 'Defina os benefícios que combinam com você.'],
  ['Envie os documentos e faça a vistoria', 'Seus documentos pessoais e do veículo, mais uma vistoria rápida com fotos e registro do estado de conservação.'],
  ['Pronto, você está protegido', 'Você recebe o acesso ao aplicativo e, quando indicado, agendamos a instalação do rastreador em comodato.'],
];

// §3.6 + ajustes de 03/11/2026: ordem 01 Proteção do veículo · 02 Terceiros · 03 Assistência 24 horas · 04 Destombamento e retirada de buraco (novo) · 05+ na ordem anterior.
export const benefits = [
  { icon: 'car', t: 'Proteção do veículo', d: 'Seu veículo protegido contra os principais riscos da estrada e da cidade.', li: ['Colisão', 'Incêndio', 'Roubo e furto', 'Fenômenos naturais, como enchente, granizo e queda de árvore', 'Perda total: indenização pelo valor de mercado (tabela FIPE) quando o dano ultrapassa 70% do valor do veículo'], wide: true },
  { icon: 'users', t: 'Proteção para terceiros', d: 'Bateu em alguém? Seu bolso fica protegido contra os danos materiais causados a terceiros.' },
  { icon: 'truck', t: 'Assistência 24 horas', d: 'Socorro a qualquer hora, em todo o Brasil.', li: ['Guincho e reboque', 'Chaveiro', 'Troca de pneus', 'Socorro em pane elétrica ou falha mecânica', 'Pane seca (falta de combustível)', 'Carro reserva', 'Retorno ao domicílio', 'Hospedagem'], wide: true },
  { icon: 'tow', t: 'Destombamento e retirada de buraco', d: 'Enviamos a equipe para destombar ou retirar o veículo do buraco e levá-lo em segurança.' },
  { icon: 'panel', t: 'Vidros e para-brisas', d: 'Reposição de 70% do valor das peças.' },
  { icon: 'lamp', t: 'Retrovisores, faróis e lanternas', d: 'Reposição de 70% do valor das peças.' },
  { icon: 'wrench', t: 'Proteção de acessórios', d: 'O que faz o seu veículo trabalhar também fica protegido.', li: ['Kit gás', 'Implemento rodoviário', 'Munck'] },
  { icon: 'map-pin', t: 'Rastreamento e monitoramento', d: 'Mais chances de recuperar o veículo e mais tranquilidade para você.', li: ['Equipamento de rastreamento em comodato', 'Acompanhamento pelo aplicativo', 'Pronta resposta em caso de roubo ou furto'] },
  { icon: 'heart', t: 'Acidentes Pessoais por Passageiro (APP)', d: 'Cuidado com quem está dentro do veículo: motorista e passageiros.', li: ['Indenização em caso de morte ou invalidez permanente', 'Despesas hospitalares'] },
  { icon: 'key', t: 'Carro reserva', d: 'Seu veículo vai passar um tempo na oficina? Você não fica parado.' },
  { icon: 'percent', t: 'Rede AV de descontos', d: 'Economia que vai além da proteção, com descontos exclusivos nos parceiros da Rede AV.' },
];

// §3.7, mais curta: situações que já são cartão de Benefícios (tombamento, perda total, vidros) saem; pane, combustível e pneu viram uma só.
export const situations = [
  ['car', 'Bati o veículo.', 'Cuidamos de toda a remoção e guarda do veículo em segurança. Depois, a proteção cobre o reparo, conforme o seu plano.'],
  ['map-pin', 'Meu veículo foi roubado ou furtado.', 'O rastreamento e o monitoramento entram em ação para localizar e recuperar o veículo. Se ele não for encontrado, você recebe a indenização.'],
  ['wrench', 'Quebrou, acabou o combustível ou furou o pneu.', 'Mandamos um profissional até você: socorro mecânico, combustível ou troca de pneu no local. Se não der para resolver ali, levamos o veículo em segurança.'],
  ['key', 'Perdi ou tranquei a chave dentro do carro.', 'Enviamos um chaveiro até o local para abrir o veículo.'],
  ['users', 'Fiquei a pé longe de casa.', 'Providenciamos táxi ou carro por aplicativo para você e os passageiros chegarem ao destino. Se for preciso, providenciamos também a hospedagem.'],
  ['car', 'Causei dano ao veículo de outra pessoa.', 'A proteção para terceiros indeniza os danos materiais, conforme o seu plano.'],
];

// §3.8
export const vehicles = [
  { k: 'carro', art: 'car', t: 'Automóveis e SUVs', d: 'Para o dia a dia, a família ou o trabalho com aplicativo.', cta: 'Simular meu carro', tint: 'blue' },
  { k: 'van', art: 'van', t: 'Vans e furgões', d: 'Para quem transporta passageiros, faz entregas ou carrega a própria ferramenta de trabalho.', cta: 'Simular minha van', tint: 'sky' },
  { k: 'caminhao', art: 'truck', t: 'Caminhões e rebocadores', d: 'Do 3/4 ao cavalo mecânico: proteção para quem move a economia do país.', cta: 'Simular meu caminhão', tint: 'gold' },
  { k: 'carreta', art: 'trailer', t: 'Semirreboques e carretas', d: 'O implemento que carrega o seu frete também merece proteção.', cta: 'Simular minha carreta', tint: 'mist' },
];

// §3.9
export const driver = [
  'Uso profissional sem acréscimo na contribuição: frete, entregas e aplicativo.',
  'Proteção para implemento rodoviário, munck e kit gás.',
  'Qualquer condutor habilitado pode dirigir o veículo protegido.',
  'Rastreamento com pronta resposta.',
  'Assistência em todo o Brasil.',
];

// §3.10
export const diffs = [
  ['hand', 'Sem fins lucrativos', 'Nosso objetivo é gerar benefício para o associado, não lucro. O que você paga serve para cobrir a proteção do grupo.'],
  ['scale', 'Rateio justo', 'Você contribui na proporção do valor do seu veículo. Nada além do justo.'],
  ['user-check', 'Sem análise de perfil', 'Idade, região ou histórico não deixam a sua proteção mais cara.'],
  ['search-x', 'Sem consulta ao SPC/Serasa', 'Sua adesão não depende de restrições de crédito.'],
  ['calendar', 'Sem carência e sem fidelidade', 'Proteção ativa sem período de carência. Adesão mensal, renovada automaticamente, e você cancela quando quiser.'],
  ['truck', 'Guincho sem limite de km em eventos', 'Em colisão, incêndio ou tombamento, o reboque até a nossa base não tem limite de distância.'],
  ['map', 'Cobertura em todo o Brasil', 'Onde a estrada levar você, a nossa assistência chega.'],
  ['zap', 'Menos burocracia', 'Em qualquer ocorrência, você fala direto com quem pode resolver. Menos espera, menos ruído.'],
  ['cog', 'Atendimento sem terceirização', 'Assistência 24 horas, rastreamento, monitoramento e regulação de eventos são feitos pela nossa equipe, com o nosso padrão de qualidade.'],
];

// §3.11
export const appItems = ['2ª via de boleto', 'Solicitação de assistência 24h', 'Rastreamento do veículo', 'Acompanhamento de eventos', 'Chatbot 24 horas'];

// §3.12, mais curta: ficam as perguntas cuja resposta não está em outra faixa (as demais estão em Como funciona, Diferenciais, Veículos e na Central de Ajuda).
export const faq = [
  ['O que é proteção veicular colaborativa?', 'É um modelo em que os associados se unem para dividir os custos de proteger seus veículos. Quando alguém tem um imprevisto, o grupo cobre. O valor de cada um segue o rateio explicado em “Como funciona”.'],
  ['Uso meu veículo para trabalhar. Posso me associar?', 'Pode. Nascemos para atender profissionais do transporte. Usar o veículo para frete, entregas ou aplicativo não altera o valor da sua contribuição.'],
  ['Como acesso o AV Connect (Área do Associado)?', 'Pelo botão AV Connect no topo do site ou pelo aplicativo. Lá você consulta o status da proteção, emite a 2ª via do boleto, pede assistência 24h e acompanha seus eventos. O chatbot responde a qualquer hora.'],
  ['Como peço ajuda em uma emergência?', 'Ligue para o 0800 500 3535, a qualquer hora. Você também pode pedir assistência pelo aplicativo.'],
];
