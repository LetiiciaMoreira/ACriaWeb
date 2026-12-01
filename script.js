document.querySelectorAll("img[data-logo]").forEach(i => i.src = document.querySelector(".nv img").src);

/* ===== CONFIGURAÇÃO: ===== */
const WHATSAPP = "5533988453092"; 
const INSTAGRAM = "https://www.instagram.com/acriaweb/";

/* ====================================== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rm = matchMedia("(prefers-reduced-motion:reduce)").matches, touch = matchMedia("(pointer:coarse)").matches;
$("#yr").textContent = new Date().getFullYear();
[["#ig", INSTAGRAM], ["#wa", "https://wa.me/" + WHATSAPP]].forEach(([s, h]) => $(s).href = h);

/* nav */
const hd = $("#hd"), mn = $("#mn"), mb = $("#mb");
addEventListener("scroll", () => hd.classList.toggle("s", scrollY > 30), { passive: true });
mb.onclick = () => {
  const o = mn.classList.toggle("o");
  mb.setAttribute("aria-expanded", o);
};
mn.onclick = e => {
  if (e.target.tagName == "A") {
    mn.classList.remove("o");
    mb.setAttribute("aria-expanded", false);
  }
};

/* data */
const SOL = [
  [
    "Sites institucionais", "Para empresas que desejam apresentar sua marca, seus serviços e suas informações de maneira profissional.", "a"
  ],
  [
    "Landing Pages", "Páginas estratégicas para campanhas, divulgação de produtos, serviços e captação de clientes.", "k"
  ],
  [
    "Sites para advogados e escritórios", "Páginas profissionais com especialidades, áreas de atuação, informações institucionais e contato.", "r"
  ],
  [
    "Portfólios profissionais", "Sites personalizados para apresentar trabalhos, projetos, experiências e serviços de diferentes áreas.", "g"
  ],
  [
    "Sites comerciais", "Soluções para lojas, pequenos negócios, empreendedores e empresas que querem fortalecer a presença digital.", "c"
  ],
  [
    "Sites personalizados", "Projetos feitos para necessidades específicas, com identidade visual e estrutura próprias.", "o"
  ]
];
const MINI = {
  a: '<u class="a"></u><u class="k"></u><u></u><u style="width:70%"></u>', k: '<u class="a" style="width:80%;height:16px"></u><u style="width:50%"></u><u class="k" style="height:26px;width:40%;border-radius:99px"></u>', r: '<u class="a"></u><u></u><div class="r"><u></u><u></u><u></u></div>', g: '<div class="r"><u></u><u></u><u></u></div><div class="r"><u></u><u></u><u></u></div><u class="a" style="width:35%"></u>', c: '<u class="a" style="width:40%"></u><div class="r"><u></u><u></u><u></u></div><u style="width:60%"></u>', o: '<u class="k" style="height:20px"></u><u class="a" style="width:30%"></u><div class="r"><u></u><u></u><u></u></div>'
};
$("#sg").innerHTML = SOL.map(s => `<article class="sc rv"><div class="mini" aria-hidden="true">${MINI[s[2]]}</div><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join("");
const DM = [
  [
    "Advocacia", "#0e1626", "#eef0f5", "#c9a15b", "Advocacia com clareza e solidez", "Atuação em áreas do direito, com atendimento próximo e transparente.", "Fale com o escritório", "Escritório Modelo"
  ],
  [
    "Landing Page", "#12072b", "#f5eeff", "#d946ef", "Lance seu produto com impacto", "Uma página direta, pensada para transformar visitas em contatos.", "Quero saber mais", "Seu Produto"
  ],
  [
    "Clínica", "#eefaf6", "#0d3b36", "#0f9f8a", "Cuidado que começa no primeiro clique", "Especialidades, equipe e agendamento em um só lugar.", "Agendar consulta", "Clínica Modelo"
  ],
  [
    "Portfólio", "#101010", "#f4f1ea", "#a78bfa", "Trabalhos que falam por si", "Projetos, experiência e serviços reunidos em uma vitrine única.", "Ver projetos", "Seu Nome"
  ],
  [
    "Loja", "#fff6ee", "#3a1d0c", "#ea580c", "Sua loja aberta o dia todo", "Produtos, novidades e contato fácil para vender mais.", "Ver produtos", "Loja Modelo"
  ]
];
const scr = d => `<div class="n"><b>${d[7]}</b><span>Início · Sobre · Contato</span></div><h4>${d[3]}</h4><div class="q">${d[4]}</div><div class="cta">${d[5]}</div><div class="g"><div></div><div></div><div></div></div>`;

function demo(i) {
  const d = DM[i];
  [$("#ds"), $("#dp")].forEach(e => {
    e.style.cssText = `--bgc:${d[1]};--fg:${d[2]};--ac:${d[3]}`;
    e.innerHTML = scr([0, 0, 0, d[4], d[5], d[6], 0, d[7]]);
  });
}

// ordem do array: [nome,bg,fg,ac,titulo,texto,cta,marca]
$("#tb").innerHTML = DM.map((d, i) => `<button role="tab" aria-selected="${i == 0}" data-i="${i}">${d[0]}</button>`).join("");
$("#tb").onclick = e => {
  const b = e.target.closest("button");
  if (!b)
    return;
  $$("#tb button").forEach(x => x.setAttribute("aria-selected", x == b));
  demo(+b.dataset.i);
};
demo(0);
const WH = [
  [
    "Mais credibilidade", "Quem pesquisa por você encontra uma imagem profissional e confiável.", '<path d="M4 34l14 14L52 8"/>'
  ],
  [
    "Marca bem apresentada", "Cores, tom e estrutura que mostram quem você é.", '<circle cx="30" cy="32" r="22"/><circle class="fl" cx="30" cy="32" r="8"/>'
  ],
  [
    "Serviços fáceis de entender", "Tudo organizado para o visitante decidir com clareza.", '<rect x="4" y="6" width="90" height="12"/><rect x="4" y="26" width="64" height="12"/><rect x="4" y="46" width="78" height="12"/>'
  ],
  [
    "Maior alcance", "Seu negócio presente onde as pessoas procuram.", '<path d="M2 56C30 56 30 30 54 30S80 8 110 4"/>'
  ],
  ["Contato sem atrito", "Do site direto para o WhatsApp em um toque.", '<path d="M4 8h70v34H30l-14 12V42H4z"/>'],
  [
    "Identidade digital forte", "Um endereço seu, com a sua cara.", '<path d="M30 4l8 18 20 2-15 13 5 19-18-10-18 10 5-19L2 24l20-2z"/>'
  ]
];
$("#wg").innerHTML = WH.map(w => `<div class="wc rv"><div class="vz"><svg viewBox="0 0 120 64">${w[2]}</svg></div><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("");
const PR = [
  ["Primeiro contato", "Entendemos sua ideia e suas necessidades."], ["Planejamento", "Definimos a estrutura, os objetivos e a proposta visual."], ["Desenvolvimento", "Transformamos o planejamento em um site funcional e personalizado."], ["Ajustes", "Apresentamos o projeto e fazemos os ajustes necessários, conforme o combinado."], ["Entrega", "Seu site está pronto para entrar no ar."]
];
const tl = $("#tl");
tl.innerHTML = PR.map((p, i) => `<button class="st" data-i="${i}"><div class="nm">0${i + 1}</div><strong>${p[0]}</strong><span class="d">${p[1]}</span></button>`).join("");
let cur = 0, hold = false;
const stp = $$(".st");

function go(i) {
  cur = i;
  stp.forEach((s, k) => s.classList.toggle("on", k <= i && k == i));
  tl.style.setProperty("--pg", i / (PR.length - 1));
}
tl.onclick = e => {
  const b = e.target.closest(".st");
  if (b) {
    hold = true;
    go(+b.dataset.i);
  }
};
go(0);
let vis = false;
new IntersectionObserver(e => vis = e[0].isIntersecting).observe(tl);
if (!rm)
  setInterval(() => {
    if (vis && !hold)
      go((cur + 1) % 5);
  }, 2600);

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add("in");
    io.unobserve(e.target);
  }
}), { threshold: .15 });
$$(".rv").forEach((e, i) => {
  e.style.transitionDelay = (i % 3) * 90 + "ms";
  io.observe(e);
});

/* hero 3D + parallax */
const sc = $("#sc"), hero = $("#hero");
if (!rm && !touch) {
  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect();
    sc.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 22 + "deg");
    sc.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 16 + "deg");
  });
  hero.addEventListener("pointerleave", () => {
    sc.style.setProperty("--rx", "0deg");
    sc.style.setProperty("--ry", "0deg");
  });
}
if (!rm)
  addEventListener("scroll", () => {
    if (scrollY < innerHeight)
      sc.parentElement.style.transform = `translateY(${scrollY * .12}px)`;
  }, { passive: true });

/* tilt nos cards */
$$(".sc").forEach(c => {
  if (rm || touch)
    return;
  c.onpointermove = e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.transform = `rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg)`;
    c.style.setProperty("--mx", x * 100 + "%");
    c.style.setProperty("--my", y * 100 + "%");
  };
  c.onpointerleave = () => c.style.transform = "";
});

/* partículas */
const cv = $("#pc"), cx = cv.getContext("2d");
let P = [], W, H, run = true;

function rs() {
  W = cv.width = cv.offsetWidth;
  H = cv.height = cv.offsetHeight;
  P = Array.from({ length: innerWidth < 700 ? 28 : 60 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .4, v: Math.random() * .25 + .05, a: Math.random() }));
}
rs();
addEventListener("resize", rs);
new IntersectionObserver(e => {
  run = e[0].isIntersecting;
  if (run)
    dr();
}).observe(hero);

function dr() {
  if (!run || rm)
    return;
  cx.clearRect(0, 0, W, H);
  P.forEach(p => {
    p.y -= p.v;
    p.a += .012;
    if (p.y < 0) {
      p.y = H;
      p.x = Math.random() * W;
    }
    cx.fillStyle = `rgba(216,180,254,${.25 + .5 * Math.abs(Math.sin(p.a))})`;
    cx.beginPath();
    cx.arc(p.x, p.y, p.r, 0, 7);
    cx.fill();
  });
  requestAnimationFrame(dr);
}
dr();

/* surpresa: clique na logo do hero lança brilhos */
$(".lg").parentElement.style.pointerEvents = "none";
hero.addEventListener("click", e => {
  if (rm || e.target.closest("a,button"))
    return;
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("i");
    const a = Math.random() * 6.28, d = 40 + Math.random() * 60;
    s.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:6px;height:6px;border-radius:50%;background:#f5d0fe;box-shadow:0 0 12px #a855f7;pointer-events:none;z-index:60;transition:transform .8s,opacity .8s`;
    document.body.appendChild(s);
    requestAnimationFrame(() => {
      s.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`;
      s.style.opacity = 0;
    });
    setTimeout(() => s.remove(), 850);
  }
});

/* ===== sites de demonstração ===== */
let U = 0;
const rc = (x, y, w, h, f, o = 1, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" opacity="${o}"/>`;
const art = (k, [a, b, c]) => {
  const i = "g" + U++;
  const S = {
    law: [0, 1, 2, 3, 4].map(n => rc(70 + n * 55, 115, 26, 135, c, .9)).join("") + `<path d="M45 115L200 40L355 115Z" fill="${c}"/>` + rc(35, 250, 330, 20, c),
    city: [[30, 140, 60, 130], [100, 90, 70, 180], [180, 120, 50, 150], [240, 60, 80, 210], [330, 130, 50, 140]].map(([x, y, w, h]) => rc(x, y, w, h, "#fff", .8) + rc(x + 8, y + 14, w - 16, 6, b, .35) + rc(x + 8, y + 34, w - 16, 6, b, .35) + rc(x + 8, y + 54, w - 16, 6, b, .35)).join(""),
    clin: rc(50, 40, 140, 180, "#fff", .55, 6) + `<path d="M120 40v180M50 130h140" stroke="${b}" stroke-width="4"/><path d="M300 235c-34-44-34-86 0-118 34 32 34 74 0 118z" fill="${c}"/>` + rc(230, 228, 140, 44, "#fff", .85, 14),
    prod: rc(140, 26, 120, 248, "#0b0b14", 1, 24) + rc(150, 40, 100, 220, c, .9, 16) + `<circle cx="200" cy="150" r="34" fill="#fff" opacity=".9"/><circle cx="90" cy="220" r="26" fill="${c}" opacity=".7"/><circle cx="320" cy="90" r="18" fill="#fff" opacity=".6"/>`,
    shop: `<circle cx="140" cy="170" r="80" fill="${c}"/><circle cx="270" cy="190" r="60" fill="#fff" opacity=".8"/>` + rc(110, 60, 60, 30, "#fff", .9, 15) + rc(250, 110, 70, 90, b, .7, 12),
    abs: `<circle cx="120" cy="170" r="90" fill="${c}" opacity=".85"/><rect x="190" y="60" width="160" height="160" rx="24" fill="#fff" opacity=".18" transform="rotate(14 270 140)"/><path d="M0 260C100 200 200 300 400 220V300H0Z" fill="#000" opacity=".25"/>`
  };
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${i}r"><stop stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="300" fill="url(#${i})"/><circle cx="310" cy="70" r="140" fill="url(#${i}r)"/>${S[k]}</svg>`;
};
const SITES = {
  inst: {
    tb: "Institucional", t: "Sites institucionais", d: "Para empresas que desejam apresentar marca, serviços e informações de forma profissional.", cap: "Institucional: azul vibrante, layout limpo, serviços e chamadas para contato.", l: "std", n: "Vértice Engenharia", nav: ["Início", "Serviços", "Obras", "Contato"], cta: "Falar com a equipe", cta2: "Ver obras", h: "Engenharia que constrói confiança", p: "Projetos, obras e consultoria com planejamento, prazo e transparência.", pl: ["#0b5fff", "#0a2a6b", "#7dd3fc"], k: "city", bg: "#fff", fg: "#0b1630", ac: "#0b5fff", s: "#eef3ff", hf: "Space Grotesk", r: 12, sec: "O que fazemos", it: [
      ["Projetos", "Concepção e detalhamento técnico.", "city"], ["Obras", "Execução com acompanhamento.", "abs"], ["Consultoria", "Análise e laudos especializados.", "city"]
    ], band: "Vamos conversar sobre sua obra?"
  },
  land: {
    tb: "Landing Page", t: "Landing Pages", d: "Páginas estratégicas para campanhas, produtos e captação de clientes.", cap: "Landing page: cores quentes, produto em destaque, benefícios e botão de conversão.", l: "land", n: "Pulse", nav: ["Benefícios", "Como usar", "Dúvidas", "Baixar"], cta: "Quero experimentar", h: "Foco total em cada tarefa do seu dia", p: "O app que organiza sua rotina e protege seu tempo, com lembretes inteligentes.", pl: ["#ffedd5", "#fdba74", "#ea580c"], k: "prod", bg: "#fff7ed", fg: "#2b1305", ac: "#ea580c", s: "#ffe8d1", hf: "Hanken Grotesk", r: 99, it: [
      ["Rotina clara", "Tudo do dia em uma tela."], ["Lembretes", "Avisos na hora certa."], ["Sem distração", "Modo foco com um toque."]
    ], band: "Comece hoje, é rápido."
  },
  law: {
    tb: "Advocacia", t: "Sites para advogados e escritórios", d: "Especialidades, áreas de atuação, informações institucionais e contato, com sobriedade.", cap: "Advocacia: azul-marinho, branco e dourado, tipografia clássica, áreas de atuação e contato.", l: "std", n: "Aurora & Costa", nav: ["Escritório", "Áreas", "Artigos", "Contato"], cta: "Agendar consulta", cta2: "Áreas de atuação", h: "Defesa técnica com atenção a cada detalhe", p: "Atendimento próximo, estratégia clara e compromisso com o seu caso.", pl: ["#14305f", "#06122b", "#c9a45c"], k: "law", bg: "#0b1b3a", fg: "#f5f1e8", ac: "#c9a45c", s: "#13264b", hf: "Playfair Display", r: 2, sec: "Áreas de atuação", rows: 1, it: [
      ["Direito civil", "Contratos, família, sucessões e responsabilidade civil."], ["Direito empresarial", "Consultoria preventiva e contratos para empresas."], ["Direito trabalhista", "Orientação para empregadores e trabalhadores."]
    ], band: "Fale com nossa equipe"
  },
  cli: {
    tb: "Clínica", t: "Sites para clínicas e profissionais da saúde", d: "Presença sofisticada com especialidades, equipe, ambientes e agendamento.", cap: "Clínica: tons verde-água, formas suaves, barra de agendamento e especialidades.", l: "std", n: "Clínica Serena", nav: ["Especialidades", "Equipe", "Estrutura", "Agendar"], cta: "Agendar consulta", cta2: "Conhecer a clínica", h: "Cuidado que acolhe, tecnologia que precisa", p: "Atendimento humanizado em um ambiente pensado para o seu bem-estar.", pl: ["#d9f3ee", "#7fd1c3", "#0e9f8a"], k: "clin", bg: "#f3faf8", fg: "#12342f", ac: "#0e9f8a", s: "#e2f3ef", hf: "Fraunces", r: 24, bar: '<div class="bar"><div><small>Especialidade</small><b>Clínica geral</b></div><div><small>Dia</small><b>Escolher data</b></div><div><small>Período</small><b>Manhã ou tarde</b></div><span class="bt2">Agendar</span></div>', sec: "Especialidades", it: [
      ["Clínica geral", "Check-ups e acompanhamento.", "clin"], ["Dermatologia", "Saúde e cuidado da pele.", "abs"], ["Nutrição", "Planos alimentares individuais.", "clin"]
    ], band: "Sua consulta a poucos cliques"
  },
  port: {
    tb: "Portfólio", t: "Portfólios profissionais", d: "Trabalhos, projetos e experiências apresentados de forma criativa.", cap: "Portfólio: fundo claro, tipografia grande e grade de trabalhos em mosaico.", l: "port", n: "Marina Lopes", nav: ["Trabalhos", "Sobre", "Contato", "2026"], cta: "Vamos conversar", h: "Design de marcas e interfaces", p: "Projetos selecionados de identidade visual, web e direção de arte.", pl: ["#ff4d2e", "#111", "#ffd1c7"], bg: "#efe9dd", fg: "#111", ac: "#ff4d2e", s: "#fff", hf: "Instrument Serif", r: 0, it: [["Identidade", 0, "abs"], ["Web", 0, "city"], ["Embalagem", 0, "shop"], ["Campanha", 0, "prod"], ["Editorial", 0, "abs"]], band: "Disponível para novos projetos"
  },
  shop: {
    tb: "Loja", t: "Sites comerciais e lojas virtuais", d: "Vitrine de produtos, categorias e identidade própria para vender mais.", cap: "Loja: verde-floresta e tons naturais, categorias, vitrine de produtos e promoções.", l: "shop", n: "Casa Verde", nav: ["Plantas", "Vasos", "Kits", "Contato"], cta: "Ver coleção", h: "Plantas e vasos para viver melhor", promo: "Frete combinado para sua região", pl: ["#1f4d3a", "#0d2a1f", "#9ae6b4"], bg: "#f6f3ec", fg: "#17251c", ac: "#1f4d3a", s: "#fff", hf: "Space Grotesk", r: 14, cats: ["Plantas", "Vasos", "Kits", "Cuidados"], sec: "Mais procurados", it: [["Jiboia", "", "shop"], ["Vaso cerâmica", "", "abs"], ["Kit iniciante", "", "shop"], ["Samambaia", "", "abs"]], band: ""
  },
  cre: {
    tb: "Personalizado", t: "Projetos personalizados", d: "Estrutura e identidade visual próprias para necessidades específicas.", cap: "Personalizado: identidade exclusiva criada do zero para o seu projeto.", l: "port", n: "Ateliê Nova", nav: ["Conceito", "Experiência", "Contato", "Novo"], cta: "Criar junto", h: "Uma experiência feita só para você", p: "Estrutura, interação e visual desenhados a partir da sua ideia.", pl: ["#0a2a33", "#04141a", "#5eead4"], bg: "#05161b", fg: "#e6fffa", ac: "#5eead4", s: "#0a2a33", hf: "Instrument Serif", r: 20, it: [["Conceito", 0, "abs"], ["Interação", 0, "prod"], ["Marca", 0, "abs"], ["Estrutura", 0, "city"], ["Detalhes", 0, "abs"]], band: "Qual é a sua ideia?"
  }
};
const AR = (c, k, h) => `<div class="art" style="height:${h}px">${art(k || c.k, c.pl)}</div>`, nav = c => `<div class="nv2"><b>${c.n}</b><span>${c.nav.map(x => `<i>${x}</i>`).join("")}</span><em class="bt2">${c.cta}</em></div>`, ft = c => `<div class="ft"><span>${c.n}</span><span>Demonstração conceitual</span></div>`, bd = c => c.band ? `<div class="band"><h2>${c.band}</h2><span class="bt2 inv">${c.cta}</span></div>` : "";
const sty = c => `--b:${c.bg};--f:${c.fg};--a:${c.ac};--s:${c.s};--hf:'${c.hf}';--r:${c.r}px`;

function R(c) {
  const L = c.l;
  if (L == "std")
    return nav(c) + `<div class="hero"><div><h1>${c.h}</h1><p>${c.p}</p><span class="bt2">${c.cta}</span><span class="bt2 o">${c.cta2}</span></div>${AR(c, c.k, 380)}</div>${c.bar || ""}<div class="sec"><h2>${c.sec}</h2>` + (c.rows ? c.it.map(x => `<div class="row"><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join("") : `<div class="g3">${c.it.map(x => `<div class="card">${AR(c, x[2], 140)}<h4>${x[0]}</h4><p>${x[1]}</p></div>`).join("")}</div>`) + `</div>${bd(c)}${ft(c)}`;
  if (L == "land")
    return nav(c) + `<div class="lh"><h1>${c.h}</h1><p>${c.p}</p><span class="bt2">${c.cta}</span></div><div class="land">${AR(c, c.k, 340)}</div><div class="sec"><div class="g3">${c.it.map(x => `<div class="card"><h4>${x[0]}</h4><p>${x[1]}</p></div>`).join("")}</div></div>${bd(c)}${ft(c)}`;
  if (L == "shop")
    return `<div class="promo">${c.promo}</div>` + nav(c) + `<div class="ban">${AR(c, "shop", 300)}<div class="bt"><h1>${c.h}</h1><span class="bt2">${c.cta}</span></div></div><div class="sec"><div class="g4">${c.cats.map((x, i) => `<div>${AR(c, i % 2 ? "abs" : "shop", 110)}<h4 style="margin-top:8px">${x}</h4></div>`).join("")}</div></div><div class="sec" style="padding-top:0"><h2>${c.sec}</h2><div class="g4">${c.it.map(x => `<div class="card">${AR(c, x[2], 150)}<h4>${x[0]}</h4><span class="bt2" style="margin-top:8px">Comprar</span></div>`).join("")}</div></div>${ft(c)}`;
  return nav(c) + `<h1 class="big">${c.h}</h1><p class="pp">${c.p}</p><div class="mas">${c.it.map((x, i) => `<div class="m${i}">${AR(c, x[2], 0)}<span>${x[0]}</span></div>`).join("")}</div>${bd(c)}${ft(c)}`;
}

/* montagem, rolagem ao passar o cursor e ampliação */

function fit(el) {
  const s = el.firstChild;
  if (!s || !el.clientWidth)
    return;
  el._k = el.clientWidth / (el.dataset.m ? 390 : 1100);
  s.style.transform = `scale(${el._k})`;
}
const RO = new ResizeObserver(es => es.forEach(e => fit(e.target)));

function mount(el, id, m, z) {
  const c = SITES[id];
  el.dataset.s = id;
  el.setAttribute("role", z ? "img" : "button");
  el.setAttribute("aria-label", (z ? "" : "Ampliar ") + "demonstração conceitual de site: " + c.tb);
  if (m)
    el.dataset.m = 1;
  else
    delete el.dataset.m;
  el.innerHTML = `<div class="site${m ? " m" : ""}" style="${sty(c)}">${R(c)}</div>`;
  fit(el);
  if (z)
    return;
  RO.observe(el);
  el.onpointerenter = () => {
    if (touch)
      return;
    const s = el.firstChild, sh = Math.max(0, s.offsetHeight - el.clientHeight / el._k);
    s.style.transition = `transform ${Math.max(4, sh / 80)}s linear`;
    s.style.transform = `scale(${el._k}) translateY(${-sh}px)`;
  };
  el.onpointerleave = () => {
    const s = el.firstChild;
    s.style.transition = "transform .6s";
    s.style.transform = `scale(${el._k})`;
  };
  el.onclick = () => zoom(id, m);
  el.tabIndex = 0;
  el.onkeydown = e => {
    if (e.key == "Enter")
      zoom(id, m);
  };
}
const lb = document.createElement("div");
lb.id = "lb";
lb.hidden = true;
lb.innerHTML = '<button class="x" aria-label="Fechar">×</button><div class="lbw"><div class="vp full"></div></div>';
document.body.appendChild(lb);

function zoom(id, m) {
  const v = lb.querySelector(".vp");
  lb.hidden = false;
  v.style.width = Math.min(m ? 390 : 1100, innerWidth - 24) + "px";
  mount(v, id, m, 1);
  v.style.height = v.firstChild.offsetHeight * v._k + "px";
}
lb.onclick = e => {
  if (e.target == lb || e.target.className == "x")
    lb.hidden = true;
};
addEventListener("keydown", e => {
  if (e.key == "Escape")
    lb.hidden = true;
});

/* etapas: painel com setas */

/* documentos legais */
const DC = {
  priv: [
    "Política de Privacidade", `<p>Última atualização: novembro de 2026.</p><h3>1. Quem somos</h3><p>A CriaWeb é um estúdio digital que desenvolve sites personalizados. Para os fins da Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD), a A CriaWeb é a controladora dos dados tratados em razão deste site e do atendimento. Contato: WhatsApp (33) 98845-3092 ou Instagram @acriaweb.</p><h3>2. Dados que tratamos</h3><p>Este site não possui formulários, cadastros ou área de login e não coleta dados pessoais diretamente. Tratamos dados somente quando você nos chama pelo WhatsApp: seu nome e número de telefone, o conteúdo das mensagens e as informações sobre o projeto que você decidir compartilhar.</p><h3>3. Finalidades e bases legais</h3><ul><li>Responder mensagens, entender sua necessidade e elaborar orçamentos (procedimentos preliminares a um contrato, a seu pedido).</li><li>Executar o contrato, caso o projeto seja contratado.</li><li>Cumprir obrigações legais e regulatórias.</li><li>Exercer direitos em eventual processo e aprimorar o atendimento, com base em legítimo interesse, sempre respeitando seus direitos.</li></ul><h3>4. WhatsApp</h3><p>O botão de orçamento abre uma conversa no WhatsApp com uma mensagem inicial preenchida, que só é enviada se você decidir enviá-la. A conversa passa a ser regida também pelos termos e pela política de privacidade do WhatsApp, sobre os quais a A CriaWeb não tem controle.</p><h3>5. Compartilhamento</h3><p>Não vendemos seus dados. Eles podem ser compartilhados apenas com prestadores de serviço necessários ao atendimento e à operação do site, ou por determinação legal.</p><h3>6. Cookies e serviços de terceiros</h3><p>Este site não utiliza cookies de rastreamento, publicidade ou análise de audiência. Para exibir as fontes de texto, o navegador carrega arquivos do Google Fonts, o que pode envolver o envio do seu endereço IP a esse serviço. Os links para WhatsApp e Instagram levam a plataformas de terceiros, com políticas próprias.</p><h3>7. Armazenamento</h3><p>Mantemos os dados pelo tempo necessário às finalidades acima e ao cumprimento de obrigações legais. Depois disso, eles são eliminados ou anonimizados.</p><h3>8. Seus direitos</h3><p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informações sobre compartilhamento e a revogação do consentimento, nos termos do art. 18 da LGPD. Basta nos chamar pelos canais de contato. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p><h3>9. Segurança e alterações</h3><p>Adotamos medidas razoáveis para proteger as informações. Esta política pode ser atualizada, e a versão vigente estará sempre disponível neste site.</p>`
  ], termos: [
    "Termos de Uso", `<p>Última atualização: novembro de 2026.</p><h3>1. Aceitação</h3><p>Ao acessar este site, você concorda com estes termos. Se não concordar, recomendamos não utilizá-lo.</p><h3>2. Finalidade do site</h3><p>O site apresenta a A CriaWeb e os tipos de sites que desenvolvemos. As informações têm caráter institucional e informativo.</p><h3>3. Demonstrações conceituais</h3><p>Os exemplos de sites exibidos aqui são demonstrações conceituais, criadas para ilustrar possibilidades de design. Não representam clientes ou projetos entregues, e as imagens são ilustrativas.</p><h3>4. Orçamentos</h3><p>Não há preços fixos. Valores e prazos são definidos conforme as características de cada projeto, e uma conversa ou solicitação de orçamento não gera obrigação de contratação para nenhuma das partes.</p><h3>5. Propriedade intelectual</h3><p>A marca, a logo, os textos, os layouts e as ilustrações deste site pertencem à A CriaWeb e não podem ser copiados ou reproduzidos sem autorização.</p><h3>6. Links externos</h3><p>O site contém links para plataformas de terceiros, como WhatsApp e Instagram. A A CriaWeb não se responsabiliza pelo conteúdo ou pelas práticas dessas plataformas.</p><h3>7. Responsabilidade</h3><p>Nos esforçamos para manter o site disponível e as informações corretas, mas não garantimos funcionamento ininterrupto nem ausência de erros.</p><h3>8. Privacidade</h3><p>O tratamento de dados pessoais segue a Política de Privacidade.</p><h3>9. Alterações e legislação</h3><p>Estes termos podem ser atualizados a qualquer momento. Aplica-se a legislação brasileira.</p>`
  ]
};
const dc = document.createElement("div");
dc.id = "doc";
dc.hidden = true;
dc.setAttribute("role", "dialog");
dc.setAttribute("aria-modal", "true");
dc.setAttribute("aria-labelledby", "dt");
dc.innerHTML = '<div class="dbox"><button class="x" aria-label="Fechar">×</button><h2 id="dt"></h2><div id="db"></div></div>';
document.body.appendChild(dc);
$$(".lkb").forEach(b => b.onclick = () => {
  const d = DC[b.dataset.doc];
  $("#dt").textContent = d[0];
  $("#db").innerHTML = d[1];
  dc.hidden = false;
  dc._b = b;
  dc.querySelector(".x").focus();
});
const cd = () => {
  dc.hidden = true;
  dc._b && dc._b.focus();
};
dc.onclick = e => {
  if (e.target == dc || e.target.classList.contains("x"))
    cd();
};
addEventListener("keydown", e => {
  if (e.key == "Escape" && !dc.hidden)
    cd();
});
lb.setAttribute("role", "dialog");
lb.setAttribute("aria-modal", "true");

/* avatar, portfólio e introdução dos exemplos */
const avatar = ([a, b, c]) => {
  const i = "av" + U++;
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="500" fill="url(#${i})"/><circle cx="300" cy="120" r="110" fill="${c}" opacity=".55"/><path d="M30 500C50 390 130 352 200 352S350 390 370 500Z" fill="#1d1a22"/><path d="M170 352l30 70 30-70" fill="#f3ece4"/><rect x="176" y="296" width="48" height="64" rx="20" fill="#d9a98c"/><ellipse cx="200" cy="245" rx="60" ry="72" fill="#e7b99d"/><path d="M136 250C122 160 172 134 206 138C262 142 280 196 266 252C256 212 232 192 196 194C168 196 146 214 136 250Z" fill="#2a1710"/><path d="M180 270q20 14 40 0" stroke="#9b5a45" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
};
Object.assign(SITES.port, { l: "pf", n: "Marina Lopes", nav: ["Trabalhos", "Sobre", "Skills", "Contato"], pl: ["#ffb59e", "#ff4d2e", "#ffe9d6"] });
const PF = c => nav(c) + `<div class="pf1"><div><p class="rl">Designer de marcas e interfaces</p><h1>Marina<br>Lopes</h1><p class="pp2">Crio identidades e experiências digitais que dão voz a negócios autorais. Mais de oito anos transformando briefings em marcas lembradas.</p><span class="bt2">Ver trabalhos</span><span class="bt2 o">Baixar currículo</span></div><div class="pfp">${avatar(c.pl)}<em class="dsp">Disponível para projetos</em></div></div><div class="sec"><h2>Trabalhos selecionados</h2><div class="g3">${[
  ["Café Alvorada", "Identidade visual", "abs"], ["Fluxo Bank", "Interface mobile", "prod"], ["Linha Terra", "Embalagem", "shop"]
].map(x => `<div>${AR(c, x[2], 230)}<h4 style="margin-top:12px">${x[0]}</h4><p style="opacity:.65;font-size:14px">${x[1]}</p></div>`).join("")}</div></div><div class="sec" style="padding-top:0"><h2>Especialidades</h2><div>${["Identidade visual", "UI design", "Direção de arte", "Design de embalagem", "Prototipagem", "Motion"].map(x => `<span class="chip">${x}</span>`).join("")}</div></div><div class="band"><h2>Vamos criar algo juntos?</h2><div><span class="bt2 inv">WhatsApp</span><span class="bt2 inv">Instagram</span><span class="bt2 inv">E-mail</span></div></div>` + ft(c);
R = (o => c => c.l == "pf" ? PF(c) : o(c))(R);
const IN = {
  law: ["Credibilidade antes da primeira conversa", ["Áreas de atuação", "Atendimento", "Autoridade"]], land: ["Cada clique pensado para converter", ["Benefício claro", "Chamada direta", "Resultado"]], cli: ["Confiança que começa antes da consulta", ["Especialidades", "Agendamento", "Acolhimento"]], port: ["Seu trabalho com a sua personalidade", ["Projetos", "Especialidades", "Contato"]], shop: ["Uma vitrine que vende o dia todo", ["Categorias", "Produtos", "Promoções"]]
};

function intro(k) {
  const c = SITES[k], [h, ch] = IN[k], e = $("#it");
  e.style.setProperty("--ac", c.ac);
  e.innerHTML = `<div class="itx"><h3>${c.tb}</h3><p>${h}</p><div>${ch.map(x => `<span>${x}</span>`).join("")}</div></div><div class="itv"><div class="itf">${k == "port" ? avatar(c.pl) : art(c.k, c.pl)}</div><em class="b1">${ch[0]}</em><em class="b2">${ch[1]}</em></div>`;
}
if (!rm && !touch) {
  const e = $("#it");
  e.onpointermove = ev => {
    const r = e.getBoundingClientRect();
    e.style.setProperty("--ix", ((ev.clientX - r.left) / r.width - .5) * 2);
    e.style.setProperty("--iy", ((ev.clientY - r.top) / r.height - .5) * 2);
  };
}

/* composição da seção de marca (sem logo) */
{
  const o = $(".orbit");
  o.querySelector("img").remove();
  o.insertAdjacentHTML("beforeend", '<svg class="inf" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="ig" x1="0" x2="1"><stop stop-color="#a855f7"/><stop offset="1" stop-color="#f5d0fe"/></linearGradient></defs><path d="M18 112C50 36 92 40 100 100S152 172 182 88"/><path d="M18 88C50 164 92 160 100 100S152 28 182 112"/></svg><b class="core"><b class="cb"><span></span><span></span><span></span><span></span><span></span><span></span></b></b><b class="orb2"></b><i class="st" style="left:16%;top:18%"></i><i class="st" style="right:12%;top:12%;animation-delay:-1s;scale:.7"></i><i class="st" style="left:10%;bottom:22%;animation-delay:-2s;scale:.55"></i><i class="st" style="right:22%;bottom:10%;animation-delay:-.5s"></i><i class="st" style="left:48%;top:4%;animation-delay:-1.500s;scale:.5"></i>');
}

/* cards resumidos de soluções e botão do WhatsApp */
const KM = { inst: "city", land: "prod", law: "law", cli: "clin", shop: "shop", cre: "abs" };

function CV(k) {
  const c = SITES[k];
  return `<div class="sci" style="--ac:${c.ac}">${k == "port" ? avatar(c.pl) : art(KM[k], c.pl)}<i class="sn"><b></b><u></u><u></u></i><em class="sb"></em></div>`;
}
$("#wab").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Olá! Conheci a A CriaWeb pelo site e gostaria de conversar sobre a criação de um projeto digital.\nEstou buscando desenvolver um site para meu negócio e gostaria de conhecer as possibilidades, entender como funciona o processo e solicitar um orçamento.\nTipo de projeto:\nSegmento do negócio:\nObjetivo do site:\nPodemos conversar?");

/* soluções */
$("#sg").innerHTML = ["inst", "land", "law", "cli", "port", "shop", "cre"].map(k => `<article class="sc rv">${CV(k)}<h3>${SITES[k].t}</h3><p>${SITES[k].d}</p></article>`).join("");
$$("#sg .sc").forEach(c => {
  io.observe(c);
  if (rm || touch)
    return;
  c.onpointermove = e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.transform = `rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg)`;
    c.style.setProperty("--mx", x * 100 + "%");
    c.style.setProperty("--my", y * 100 + "%");
  };
  c.onpointerleave = () => c.style.transform = "";
});

/* vitrine de exemplos */
const DK = ["law", "land", "cli", "port", "shop"];

function show(k, first) {
  const f = () => {
    mount($("#vd"), k);
    mount($("#vm"), k, 1);
    intro(k);
  };
  if (first)
    return f();
  const d = $("#dv"), t = $("#it");
  d.classList.add("sw");
  t.classList.add("sw");
  setTimeout(() => {
    f();
    d.classList.remove("sw");
    t.classList.remove("sw");
  }, 330);
}
$("#tb2").innerHTML = DK.map((k, i) => `<button role="tab" aria-selected="${i == 0}" data-k="${k}">${SITES[k].tb}</button>`).join("");
$("#tb2").onclick = e => {
  const b = e.target.closest("button");
  if (!b)
    return;
  $$("#tb2 button").forEach(x => x.setAttribute("aria-selected", x == b));
  show(b.dataset.k);
};
show("law", 1);

/* formulário -> WhatsApp */
const FM = $("#fm") || {};
FM.onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target), g = k => (f.get(k) || "").toString().trim(), er = $("#er");
  if (!g("n") || g("w").replace(/\D/g, "").length < 10 || !g("t")) {
    er.textContent = "Preencha nome, WhatsApp com DDD e o tipo de projeto.";
    return;
  }
  er.textContent = "";
  const m = `Olá, A CriaWeb! Gostaria de solicitar um orçamento.\n\nNome: ${g("n")}\nWhatsApp: ${g("w")}\nTipo de projeto: ${g("t")}\n` + (g("e") ? `Empresa/negócio: ${g("e")}\n` : "") + (g("d") ? `Sobre o projeto: ${g("d")}` : "");
  open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(m), "_blank", "noopener");
};
