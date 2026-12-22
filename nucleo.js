// NÚCLEO do simulador: valores, regras, cálculo do orçamento, texto do WhatsApp, datas e medição (Umami).
// É a única cópia: index.html (conversa) e completo.html (todas as opções numa página) carregam este arquivo.
// Mudou preço, tabela ou regra? Mude aqui. tests/calculo-regressao.test.js trava o cálculo.

const VENUE_CONFIG = {
  brand: {
    name: "Colher de Pau – Gastronomia e Eventos",
    city: "Tubarão/SC",
    address: "Rua Manoel Medeiros Filho, s/n, casa 12, Residencial Recanto das Águas, bairro São Bernardo, Tubarão/SC",
    whatsappNumber: "5548998282753",
    whatsappDisplay: "(48) 99828-2753",
    since: "2014",
    heroImage: "./assets/foto-1.jpg",
    heroTitle: "Calcule o orçamento do seu evento exclusivo em Tubarão/SC",
    heroSubtitle: "Casa inteira reservada para até 120 convidados, com cerimônia ao ar livre, deck, salão climatizado e buffet próprio. Escolha seu formato e veja os valores com desconto ao final.",
    exclusivityNotice: "Atendemos exclusivamente eventos fechados no nosso espaço próprio (até 120 pessoas). Não funcionamos como restaurante aberto ao público e não realizamos buffet externo."
  },
  gallery: [
    {
      image: "./assets/foto-2.jpg",
      title: "Cerimônia ao Ar Livre",
      subtitle: "Jardim arborizado com iluminação cênica para momentos inesquecíveis."
    },
    {
      image: "./assets/foto-3.jpg",
      title: "Deck & Móveis Rústicos",
      subtitle: "Recepção acolhedora com cristaleiras, aparadores e decoração da casa."
    },
    {
      image: "./assets/foto-4.jpg",
      title: "Salão Climatizado & Balada",
      subtitle: "Ambiente interno preparado para festa, DJ e pista, com música sempre dentro do salão."
    },
    {
      image: "./assets/foto-5.jpg",
      title: "Gastronomia Própria",
      subtitle: "Buffet preparado na hora com louças premium e equipe dedicada."
    }
  ],
  differentials: [
    {
      icon: "🏡",
      title: "Espaço 100% Exclusivo",
      text: "Apenas um evento por data, com estacionamento e privacidade total."
    },
    {
      icon: "🪑",
      title: "Estrutura & Decoração",
      text: "Mesas, cadeiras, móveis rústicos, trilhos e itens decorativos inclusos."
    },
    {
      icon: "🍽️",
      title: "Louças & Equipe Base",
      text: "Louças premium (com buffet), 2 garçons de cortesia e limpeza completa."
    },
    {
      icon: "🤝",
      title: "Assessoria Própria",
      text: "Acompanhamento do planejamento ao dia do evento + apoio a fornecedores."
    }
  ],
  photosByContext: {
    buffet: {
      image: "./assets/foto-5.jpg",
      title: "Buffet preparado exclusivamente na nossa cozinha",
      text: "Ao contratar o buffet da casa, você já conta com louças premium (pratos, talheres, taças e copos) e descontos automáticos na locação acima de 60 e 80 buffets."
    },
    drinks: {
      image: "./assets/foto-6.jpg",
      title: "Bar próprio com pagamento apenas pelo consumo real",
      text: "Sem pacotes fechados por pessoa que encarecem o evento: você escolhe o que liberar e acerta somente o que for consumido."
    }
  },
  rules: {
    maxGuests: 120,
    minBuffetGuests: 20,
    extraWaitersThreshold: 50,
    extraWaitersStep: 20,
    extraWaiterUnitPrice: 150,
    extraWaitersNote: "Acima de 50 adultos, é obrigatório contratar +1 garçom a cada 20 adultos a mais (51–70 = +1, 71–90 = +2, 91–110 = +3, 111–120 = +4), no valor de R$ 150,00 cada. Bebês e crianças até 10 anos não contam.",
    childHalfPriceRate: 0.5,
    childFreeMaxAge: 5,
    childHalfMinAge: 6,
    childHalfMaxAge: 10,
    corkageBottleFee: 30,
    corkageChoppPerLiterFee: 5,
    eventMaxHours: 6,
    ambientSound: "Sonorização ambiente com conexão via Bluetooth",
    depositPercent: 30
  },
  periods: [
    {
      id: "2026",
      validaAte: "2026-12-31",
      rotuloValidade: "Promoção Especial 2026",
      label: "Ainda em 2026 (Promoção Especial)",
      badge: "Condição Promocional 2026",
      description: "Tarifa única promocional de locação por dia da semana para qualquer tipo de evento em 2026, com 10% (>60) e 20% (>80) de desconto na locação.",
      modalities: [
        {
          id: "2026-semana",
          label: "Segunda a Sexta ou Domingo",
          rentalPrice: 1000,
          discounts: [
            { minBuffets: 81, rate: 0.20, label: "20% (>80 buffets)" },
            { minBuffets: 61, rate: 0.10, label: "10% (>60 buffets)" }
          ],
          note: "Qualquer evento realizado de segunda a sexta ou domingo em 2026."
        },
        {
          id: "2026-sabado",
          label: "Sábado",
          rentalPrice: 1500,
          discounts: [
            { minBuffets: 81, rate: 0.20, label: "20% (>80 buffets)" },
            { minBuffets: 61, rate: 0.10, label: "10% (>60 buffets)" }
          ],
          note: "Qualquer evento realizado aos sábados em 2026."
        }
      ]
    },
    {
      id: "2027",
      validaAte: "2027-12-31",
      rotuloValidade: "Tabela Oficial 2027",
      label: "Eventos em 2027 (Tabela Oficial)",
      badge: "Tabela Oficial 2027",
      description: "Valores oficiais por tipo de evento e modalidade para reservas em 2027."
    }
  ],
  eventCategories: [
    {
      id: "casamento",
      name: "Casamento Completo",
      description: "Cerimônia no jardim, recepção no deck e festa com balada no salão climatizado.",
      badge: "Experiência completa",
      modalities: [
        {
          id: "casamento-completo",
          label: "Com balada (qualquer dia da semana)",
          rentalPrice: 3500,
          discounts: [
            { minBuffets: 81, rate: 0.10, label: "10% (>80 buffets)" },
            { minBuffets: 61, rate: 0.05, label: "5% (>60 buffets)" }
          ],
          note: "Inclui área de cerimônia ao ar livre, deck aconchegante e salão climatizado para a balada."
        }
      ]
    },
    {
      id: "mini-wedding",
      name: "Mini-Wedding",
      description: "Formato intimista ou casamento civil, sem balada.",
      badge: "Intimista · Sem balada",
      modalities: [
        {
          id: "mini-semana-dom",
          label: "Segunda a Sexta ou Domingo",
          rentalPrice: 2500,
          discounts: [
            { minBuffets: 81, rate: 0.15, label: "15% (>80 buffets)" },
            { minBuffets: 61, rate: 0.10, label: "10% (>60 buffets)" }
          ],
          note: "Clima acolhedor para almoços ou jantares comemorativos (exceto sábados)."
        },
        {
          id: "mini-sabado",
          label: "Sábado",
          rentalPrice: 3200,
          discounts: [
            { minBuffets: 81, rate: 0.15, label: "15% (>80 buffets)" },
            { minBuffets: 61, rate: 0.10, label: "10% (>60 buffets)" }
          ],
          note: "Formato intimista aos sábados, sem balada."
        }
      ]
    },
    {
      id: "formatura",
      name: "Formatura",
      description: "Possibilidade de unir 2 ou 3 formandos no mesmo evento (até 120 convidados no total).",
      badge: "Individual ou compartilhada",
      modalities: [
        {
          id: "formatura-jantar",
          label: "Recepção e jantar (sem balada)",
          rentalPrice: 2200,
          discounts: [
            { minBuffets: 81, rate: 0.15, label: "15% (>80 buffets)" },
            { minBuffets: 61, rate: 0.10, label: "10% (>60 buffets)" }
          ],
          note: "Ideal para celebrar a colação com jantar especial para família e amigos."
        },
        {
          id: "formatura-completo",
          label: "Completo (recepção + balada)",
          rentalPrice: 2700,
          discounts: [
            { minBuffets: 81, rate: 0.15, label: "15% (>80 buffets)" },
            { minBuffets: 61, rate: 0.10, label: "10% (>60 buffets)" }
          ],
          note: "Jantar + ambiente interno climatizado para baile e DJ."
        }
      ]
    },
    {
      id: "confra-social",
      name: "Confraternização / Aniversário / Chá",
      description: "Confraternizações, aniversários, bodas, Chá de Bebê e Chá de Casa Nova.",
      badge: "Social & Corporativo",
      modalities: [
        {
          id: "confra-semana",
          label: "Qualquer dia (exceto sábados)",
          rentalPrice: 1500,
          discounts: [
            { minBuffets: 90, rate: 0.20, label: "20% (90+ buffets)" },
            { minBuffets: 70, rate: 0.15, label: "15% (70+ buffets)" },
            { minBuffets: 50, rate: 0.10, label: "10% (50+ buffets)" }
          ],
          note: "Uso completo dos ambientes de segunda a sexta ou domingo."
        },
        {
          id: "confra-sabado",
          label: "Sábado",
          rentalPrice: 2250,
          discounts: [
            { minBuffets: 90, rate: 0.20, label: "20% (90+ buffets)" },
            { minBuffets: 70, rate: 0.15, label: "15% (70+ buffets)" },
            { minBuffets: 50, rate: 0.10, label: "10% (50+ buffets)" }
          ],
          note: "Disponibilidade para sábados."
        }
      ]
    }
  ],
  menus: [
    {
      id: "menu-01",
      name: "Menu 01",
      pricePerPerson: 90,
      badge: "Mais completo · Com Churrasco",
      hasPastaChoice: true,
      mains: [
        "Churrasco completo (bovino, suíno e linguiça)",
        "Strogonoff de frango",
        "Cuca de legumes",
        "Arroz branco e Arroz piamontês",
        "Massa penne (molho pomodoro ou molho branco)",
        "Farofa, Batata palha, Salpicão e Maionese",
        "Mix de folhas verdes com lascas de manga",
        "Tomate com manjericão e cebolas"
      ],
      desserts: ["Mousse de Maracujá", "Mousse de Limão", "Pudim de leite"]
    },
    {
      id: "menu-02",
      name: "Menu 02",
      pricePerPerson: 80,
      badge: "Clássico da Casa",
      hasPastaChoice: true,
      mains: [
        "Frango gratinado com molho de mostarda e creme de cebola",
        "Filé ao molho madeira c/ champignon",
        "Strogonoff de frango",
        "Cuca de legumes",
        "Arroz branco e Arroz piamontês",
        "Massa penne (molho pomodoro ou molho branco)",
        "Farofa, Batata palha e Maionese",
        "Mix de folhas verdes",
        "Tomate com manjericão e cebolas"
      ],
      desserts: ["Mousse de Limão", "Pudim de leite"]
    },
    {
      id: "menu-03",
      name: "Menu 03",
      pricePerPerson: 70,
      badge: "Essencial",
      hasPastaChoice: true,
      mains: [
        "Pernil suíno no forno",
        "Filé ao molho madeira c/ champignon",
        "Strogonoff de frango",
        "Cuca de legumes",
        "Arroz branco",
        "Massa penne (molho pomodoro ou molho branco)",
        "Farofa, Batata palha e Maionese",
        "Mix de folhas verdes com manga",
        "Tomate com manjericão e cebolas"
      ],
      desserts: ["Mousse de Limão", "Pudim de leite"]
    },
    {
      id: "somente-locacao",
      name: "Somente Locação do Espaço",
      pricePerPerson: 0,
      badge: "Sem buffet da casa",
      hasPastaChoice: false,
      mains: [
        "Contratação apenas do espaço (sem serviço de buffet da casa).",
        "Atenção: louças premium são inclusas somente com contratação de buffet.",
        "Não é autorizado uso da cozinha por equipe externa nem fritar na hora; entradinhas prontas, salgadinhos, docinhos e bolos são permitidos."
      ],
      desserts: []
    }
  ],
  drinks: [
    { id: "agua", name: "Água", price: 3, alcoholic: false },
    { id: "refri", name: "Refri lata", price: 5, alcoholic: false },
    { id: "tonica", name: "Água tônica", price: 5, alcoholic: false },
    { id: "suco", name: "Suco de laranja", price: 5, alcoholic: false },
    { id: "baly", name: "Energético Baly", price: 9, alcoholic: false },
    { id: "redbull", name: "Red Bull", price: 14, alcoholic: false },
    { id: "vodka", name: "Dose de Vodka", price: 10, alcoholic: true },
    { id: "campari", name: "Dose de Campari", price: 10, alcoholic: true },
    { id: "vinho-taca", name: "Taça Vinho Colonial", price: 12, alcoholic: true },
    { id: "red-label", name: "Dose de Red Label", price: 12, alcoholic: true },
    { id: "cerveja-600", name: "Cerveja 600ml", price: 14, alcoholic: true },
    { id: "caip-vinho", name: "Caipirinha de Vinho", price: 20, alcoholic: true },
    { id: "caip-vodka", name: "Caipirinha de Vodka", price: 20, alcoholic: true },
    { id: "gin-tonica", name: "Gin Tônica", price: 22, alcoholic: true },
    { id: "gin-tropical", name: "Gin Tropical", price: 25, alcoholic: true }
  ],
  inclusions: [
    { text: "Uso completo do espaço (área de cerimônia, deck, salão climatizado e estacionamento)", always: true },
    { text: "Mesas e cadeiras para até 120 convidados", always: true },
    { text: "Louças premium (pratos, talheres, taças e copos) — somente com buffet contratado", always: false },
    { text: "2 garçons profissionais de cortesia (acima de 50 adultos: +1 garçom a cada 20 adultos a mais, R$ 150,00/cada)", always: true },
    { text: "Limpeza completa antes e após o evento", always: true },
    { text: "Móveis rústicos (cristaleiras, aparadores, biombos) e itens de decoração da casa", always: true },
    { text: "Assessoria personalizada do planejamento ao dia do evento + suporte a fornecedores", always: true }
  ]
};

const state = {
  step: 1,
  period: "2027",
  promo2026ModalityId: "2026-sabado",
  categoryId: "casamento",
  modalityId: "casamento-completo",
  adults: 60,
  childrenHalf: 5,
  childrenFree: 3,
  menuId: "menu-01",
  pastaSauce: "Molho pomodoro",
  selectedDrinks: ["agua", "refri", "suco", "cerveja-600", "caip-vodka"],
  corkageBottles: false,
  corkageChopp: false,
  eventDate: "",
  dateUndefined: false,
  dateError: "",
  dataSemTabela: "",
  clientName: ""
};

const escapeHtml = (txt) => String(txt).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const brl = (val) => val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function getSelectedPeriod() {
  return VENUE_CONFIG.periods.find(p => p.id === state.period) || VENUE_CONFIG.periods[1];
}

function getSelectedCategory() {
  return VENUE_CONFIG.eventCategories.find(c => c.id === state.categoryId) || VENUE_CONFIG.eventCategories[0];
}

function getSelectedModality() {
  if (state.period === "2026") {
    const p = getSelectedPeriod();
    return p.modalities.find(m => m.id === state.promo2026ModalityId) || p.modalities[0];
  }
  const cat = getSelectedCategory();
  return cat.modalities.find(m => m.id === state.modalityId) || cat.modalities[0];
}

function getSelectedMenu() {
  return VENUE_CONFIG.menus.find(m => m.id === state.menuId) || VENUE_CONFIG.menus[0];
}

function computeQuote() {
  const periodObj = getSelectedPeriod();
  const category = getSelectedCategory();
  const modality = getSelectedModality();
  const menu = getSelectedMenu();
  const hasBuffet = menu.pricePerPerson > 0;

  const totalGuests = state.adults + state.childrenHalf + state.childrenFree;
  const rawBuffetEquivalent = state.adults + (state.childrenHalf * VENUE_CONFIG.rules.childHalfPriceRate);
  const effectiveBuffetCount = hasBuffet
    ? Math.max(VENUE_CONFIG.rules.minBuffetGuests, rawBuffetEquivalent)
    : 0;
  const minBuffetApplied = hasBuffet && rawBuffetEquivalent < VENUE_CONFIG.rules.minBuffetGuests;

  let appliedDiscount = null;
  if (hasBuffet && modality.discounts) {
    const sorted = [...modality.discounts].sort((a, b) => b.minBuffets - a.minBuffets);
    appliedDiscount = sorted.find(d => effectiveBuffetCount >= d.minBuffets) || null;
  }

  const baseRental = modality.rentalPrice;
  const discountAmount = appliedDiscount ? baseRental * appliedDiscount.rate : 0;
  const finalRental = baseRental - discountAmount;
  const depositAmount = finalRental * (VENUE_CONFIG.rules.depositPercent / 100);

  const buffetSubtotal = hasBuffet ? effectiveBuffetCount * menu.pricePerPerson : 0;

  const extraWaitersBase = state.adults;
  const extraWaitersCount = extraWaitersBase > VENUE_CONFIG.rules.extraWaitersThreshold
    ? Math.ceil((extraWaitersBase - VENUE_CONFIG.rules.extraWaitersThreshold) / VENUE_CONFIG.rules.extraWaitersStep)
    : 0;
  const extraWaitersRequired = extraWaitersCount > 0;
  const extraWaitersSubtotal = extraWaitersCount * VENUE_CONFIG.rules.extraWaiterUnitPrice;

  const totalEstimated = finalRental + buffetSubtotal + extraWaitersSubtotal;
  const overCapacity = totalGuests > VENUE_CONFIG.rules.maxGuests;

  return {
    periodObj,
    category,
    modality,
    menu,
    hasBuffet,
    totalGuests,
    rawBuffetEquivalent,
    effectiveBuffetCount,
    minBuffetApplied,
    appliedDiscount,
    baseRental,
    discountAmount,
    finalRental,
    depositAmount,
    buffetSubtotal,
    extraWaitersBase,
    extraWaitersCount,
    extraWaitersRequired,
    extraWaitersSubtotal,
    totalEstimated,
    overCapacity
  };
}

function buildWhatsAppText(mode) {
  const q = computeQuote();
  const dateStr = state.dateUndefined || !state.eventDate
    ? "A definir"
    : state.eventDate.split("-").reverse().join("/");
  const drinksNames = state.selectedDrinks.length
    ? state.selectedDrinks.map(id => VENUE_CONFIG.drinks.find(d => d.id === id)?.name).filter(Boolean).join(", ")
    : "Nenhuma selecionada ainda";

  const lines = [
    mode === "visit"
      ? `Olá, equipe Colher de Pau! Gostaria de *agendar uma visita* para conhecer o espaço. Segue a simulação do meu evento:`
      : `Olá, equipe Colher de Pau! Fiz uma simulação no site e gostaria de confirmar disponibilidade e orçamento:`,
    state.clientName ? `*Nome:* ${state.clientName}` : null,
    `*Período:* ${q.periodObj.label}`,
    `*Evento:* ${q.category.name} — ${q.modality.label}`,
    `*Data desejada:* ${dateStr}`,
    state.categoryId === "confra-social" ? `*Duração máxima do evento:* ${VENUE_CONFIG.rules.eventMaxHours}h` : null,
    `*Convidados:* ${q.totalGuests} pessoas (${state.adults} adultos, ${state.childrenHalf} crianças 6–10 anos [50%], ${state.childrenFree} crianças até 5 anos [grátis])`,
    "",
    `*Locação do Espaço:* ${brl(q.finalRental)}${q.appliedDiscount ? ` (com desconto de ${q.appliedDiscount.label} aplicado sobre ${brl(q.baseRental)})` : ""}`,
    `*Sinal para reserva (${VENUE_CONFIG.rules.depositPercent}% da locação):* ${brl(q.depositAmount)} na assinatura do contrato`,
    q.hasBuffet
      ? `*Buffet:* ${q.menu.name} (${brl(q.menu.pricePerPerson)}/pessoa · ${state.pastaSauce}) — ${q.effectiveBuffetCount.toString().replace(".", ",")} buffets${q.minBuffetApplied ? ` (mín. ${VENUE_CONFIG.rules.minBuffetGuests})` : ""} = *${brl(q.buffetSubtotal)}*`
      : `*Buffet:* Somente locação do espaço`,
    q.extraWaitersRequired
      ? `*Garçons extras:* +${q.extraWaitersCount} garçom(ns) × ${brl(VENUE_CONFIG.rules.extraWaiterUnitPrice)} = *${brl(q.extraWaitersSubtotal)}*`
      : null,
    `*Total Estimado (Locação + Buffet${q.extraWaitersRequired ? " + Garçons extras" : ""}):* *${brl(q.totalEstimated)}*`,
    "",
    `*Bebidas liberadas (por consumo real):* ${drinksNames}`,
    state.corkageBottles ? `• Pretendo levar bebidas extras (rolha R$ 30/un)` : null,
    state.corkageChopp ? `• Pretendo levar chopp externo (rolha R$ 5/litro)` : null,
    "",
    mode === "visit"
      ? "Quais dias e horários vocês têm disponíveis para visita?"
      : "Aguardo a confirmação de disponibilidade da data!"
  ].filter(line => line !== null);

  return lines.join("\n");
}

const analytics = {
  config: { scriptUrl: "https://cloud.umami.is/script.js", websiteId: "0996d61c-ed09-4ad3-869f-5e5193676f05" },
  eventos: ["simulador-abriu", "simulador-configurou", "etapa-2", "etapa-3", "etapa-4", "simulador-resumo", "copiar-resumo", "whatsapp-orcamento", "whatsapp-visita", "data-sem-tabela"],
  dominio: "colher-de-pau-simulador.netlify.app",
  estado: "off",   // off | carregando | pronto | falhou
  enviados: {},
  fila: [],
  configValida() {
    const c = this.config;
    return Boolean(c && c.scriptUrl === "https://cloud.umami.is/script.js" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(c.websiteId || ""));
  },
  reiniciar() { this.estado = "off"; this.enviados = {}; this.fila = []; },
  iniciar() {
    if (!this.configValida() || this.estado !== "off") return;
    try {
      const s = document.createElement("script");
      s.defer = true;
      s.setAttribute("defer", "");
      s.setAttribute("src", this.config.scriptUrl);
      s.setAttribute("data-website-id", this.config.websiteId);
      s.setAttribute("data-auto-track", "false");
      s.setAttribute("data-do-not-track", "true");
      s.setAttribute("data-exclude-search", "true");
      s.setAttribute("data-exclude-hash", "true");
      s.setAttribute("data-domains", this.dominio);
      s.onload = () => { this.estado = "pronto"; const f = this.fila; this.fila = []; f.forEach(e => this.enviar(e)); };
      s.onerror = () => { this.estado = "falhou"; this.fila = []; };
      this.estado = "carregando";
      document.head.appendChild(s);
    } catch { this.estado = "falhou"; this.fila = []; }
  },
  enviar(evento) {
    try { if (window.umami && typeof window.umami.track === "function") window.umami.track(evento); } catch { /* medir nunca atrapalha o orçamento */ }
  }
};

function registrar(evento) {
  if (analytics.eventos.indexOf(evento) === -1) return;
  if (analytics.estado !== "carregando" && analytics.estado !== "pronto") return;
  if (analytics.enviados[evento]) return;
  analytics.enviados[evento] = true;
  if (analytics.estado === "pronto") analytics.enviar(evento);
  else if (analytics.fila.length < 20) analytics.fila.push(evento);
}

const relogio = {
  hoje: () => {
    const d = new Date();
    const p2 = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  }
};

function periodosDisponiveis() {
  const hoje = relogio.hoje();
  return VENUE_CONFIG.periods.filter(p => !p.validaAte || p.validaAte >= hoje);
}

function modalidadePelaData(categoryId, iso) {
  const parts = String(iso || "").split("-").map(Number);
  if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return null;
  const [y, m, d] = parts;
  const isSaturday = new Date(y, m - 1, d).getDay() === 6;
  if (categoryId === "mini-wedding") return isSaturday ? "mini-sabado" : "mini-semana-dom";
  if (categoryId === "confra-social") return isSaturday ? "confra-sabado" : "confra-semana";
  return null;
}

function periodoDaData(iso) {
  const disponiveis = periodosDisponiveis();
  const comValidade = disponiveis.find(p => p.validaAte && p.validaAte >= iso);
  if (comValidade) return comValidade.id;
  const semValidade = disponiveis.find(p => !p.validaAte);
  return semValidade ? semValidade.id : null;
}

function dataMaxima() {
  const disponiveis = periodosDisponiveis();
  if (!disponiveis.length || disponiveis.some(p => !p.validaAte)) return "";
  return disponiveis.map(p => p.validaAte).sort().slice(-1)[0];
}

function dataParaBR(iso) {
  return String(iso || "").split("-").reverse().join("/");
}

function waTabelaUrl(texto) {
  return `https://wa.me/${VENUE_CONFIG.brand.whatsappNumber}?text=${encodeURIComponent(texto)}`;
}
