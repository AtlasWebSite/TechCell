/* ═══════════════════════════════════════════════
   TECHCELL — script.js
   Regras: early return, nunca else
═══════════════════════════════════════════════ */

// ── BASE DE DADOS ─────────────────────────────
const celulares = [
  {
    id: 1,
    nome: "Samsung Galaxy S24 Ultra",
    categoria: "premium",
    preco: 7499,
    precoAntigo: 8999,
    parcelas: 12,
    descricao: "Câmera 200MP, S Pen integrada, chip Snapdragon 8 Gen 3.",
    imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80&auto=format&fit=crop",
    destaque: true,
  },
  {
    id: 2,
    nome: "iPhone 15 Pro Max",
    categoria: "premium",
    preco: 9299,
    precoAntigo: 10499,
    parcelas: 12,
    descricao: "Chip A17 Pro, câmera 48MP, titanium design premium.",
    imagem: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80&auto=format&fit=crop",
    destaque: true,
  },
  {
    id: 3,
    nome: "Motorola Edge 40 Pro",
    categoria: "intermediario",
    preco: 3199,
    precoAntigo: 3799,
    parcelas: 10,
    descricao: "Tela pOLED 165Hz, carregamento 125W, 5G avançado.",
    imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80&auto=format&fit=crop",
    destaque: false,
  },
  {
    id: 4,
    nome: "Xiaomi 14",
    categoria: "premium",
    preco: 5499,
    precoAntigo: 6299,
    parcelas: 12,
    descricao: "Leica óptica, Snapdragon 8 Gen 3, 90W HyperCharge.",
    imagem: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80&auto=format&fit=crop",
    destaque: false,
  },
  {
    id: 5,
    nome: "Motorola Moto G84",
    categoria: "intermediario",
    preco: 1499,
    precoAntigo: 1899,
    parcelas: 8,
    descricao: "Tela pOLED 6.55\", câmera 50MP OIS, bateria 5000mAh.",
    imagem: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80&auto=format&fit=crop",
    destaque: false,
  },
  {
    id: 6,
    nome: "Samsung Galaxy A15",
    categoria: "entrada",
    preco: 899,
    precoAntigo: 1199,
    parcelas: 6,
    descricao: "Tela Super AMOLED, câmera tripla, bateria 5000mAh.",
    imagem: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&q=80&auto=format&fit=crop",
    destaque: false,
  },
  {
    id: 7,
    nome: "Xiaomi Redmi 13C",
    categoria: "entrada",
    preco: 799,
    precoAntigo: 999,
    parcelas: 6,
    descricao: "Câmera 50MP, bateria 5000mAh, MediaTek Helio G85.",
    imagem: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&q=80&auto=format&fit=crop",
    destaque: false,
  },
  {
    id: 8,
    nome: "POCO X6 Pro",
    categoria: "intermediario",
    preco: 2299,
    precoAntigo: 2799,
    parcelas: 10,
    descricao: "Dimensity 8300-Ultra, tela 144Hz, carregamento 67W.",
    imagem: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80&auto=format&fit=crop",
    destaque: false,
  },
];

// ── ESTADO ────────────────────────────────────
let filtroAtivo = "todos";

// ── UTILITÁRIOS ───────────────────────────────
const formatarPreco = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const calcularParcela = (preco, parcelas) =>
  formatarPreco(preco / parcelas);

const obterLabelCategoria = (cat) => {
  const mapa = {
    premium: "Premium",
    intermediario: "Intermediário",
    entrada: "Entrada",
  };
  return mapa[cat] ?? cat;
};

const gerarMensagemWhatsApp = (nome, preco) => {
  const msg = `Olá! Gostaria de saber mais sobre este celular: *${nome}* (${formatarPreco(preco)}). Pode me ajudar?`;
  return encodeURIComponent(msg);
};

// ── RENDER CARD ───────────────────────────────
const criarCardHTML = (celular, delay) => {
  const { nome, categoria, preco, precoAntigo, parcelas, descricao, imagem, destaque } = celular;

  const msg      = gerarMensagemWhatsApp(nome, preco);
  const whatsapp = `https://wa.me/5531999999999?text=${msg}`;
  const label    = obterLabelCategoria(categoria);
  const parcela  = calcularParcela(preco, parcelas);
  const destaqueTag = destaque ? `<span class="card__badge card__badge--premium">🔥 Destaque</span>` : "";

  return `
    <article class="card" style="animation-delay:${delay}ms" data-categoria="${categoria}">
      ${destaqueTag}
      <div class="card__img-wrap">
        <img
          src="${imagem}"
          alt="${nome}"
          class="card__img"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80'"
        />
        <div class="card__overlay"></div>
      </div>
      <div class="card__body">
        <p class="card__category">${label}</p>
        <h3 class="card__name">${nome}</h3>
        <p class="card__desc">${descricao}</p>
        <div class="card__price-row">
          <div>
            <span class="card__price-old">${formatarPreco(precoAntigo)}</span>
            <span class="card__price">${formatarPreco(preco)}</span>
          </div>
          <span class="card__parcel">${parcelas}x de ${parcela}</span>
        </div>
        <a href="${whatsapp}" target="_blank" class="card__btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Comprar no WhatsApp
        </a>
      </div>
    </article>
  `;
};

// ── CARREGAR PRODUTOS ─────────────────────────
const carregarCelulares = (filtro = "todos") => {
  const grid = document.getElementById("produtosGrid");
  if (!grid) return;

  const lista = filtro === "todos"
    ? celulares
    : celulares.filter((c) => c.categoria === filtro);

  if (!lista.length) {
    grid.innerHTML = `<p style="color:var(--gray);grid-column:1/-1;text-align:center;padding:40px 0">Nenhum produto encontrado.</p>`;
    return;
  }

  grid.innerHTML = lista
    .map((celular, i) => criarCardHTML(celular, i * 60))
    .join("");
};

// ── FILTROS ───────────────────────────────────
const iniciarFiltros = () => {
  const filterBar = document.getElementById("filterBar");
  if (!filterBar) return;

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    document.querySelectorAll(".filter-btn").forEach((b) =>
      b.classList.remove("active")
    );
    btn.classList.add("active");

    filtroAtivo = btn.dataset.filter;
    carregarCelulares(filtroAtivo);
  });
};

// ── NAV SCROLL ────────────────────────────────
const iniciarNav = () => {
  const nav = document.getElementById("nav");
  if (!nav) return;

  const handler = () => {
    if (window.scrollY > 60) {
      nav.classList.add("scrolled");
      return;
    }
    nav.classList.remove("scrolled");
  };

  window.addEventListener("scroll", handler, { passive: true });
};

// ── HAMBURGER ─────────────────────────────────
const iniciarHamburger = () => {
  const btn   = document.getElementById("hamburger");
  const links = document.querySelector(".nav__links");
  if (!btn || !links) return;

  btn.addEventListener("click", () => {
    const aberto = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", aberto);
  });

  links.addEventListener("click", (e) => {
    if (!e.target.closest("a")) return;
    links.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });
};

// ── SCROLL REVEAL ─────────────────────────────
const iniciarScrollReveal = () => {
  if (!window.IntersectionObserver) return;

  const targets = document.querySelectorAll(
    ".contato__card, .sobre__item, .section-header"
  );

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.animation = "fadeUp .6s ease both";
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => {
    el.style.opacity = "0";
    obs.observe(el);
  });
};

// ── SMOOTH SCROLL ─────────────────────────────
const iniciarSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#") return;

      const alvo = document.querySelector(href);
      if (!alvo) return;

      e.preventDefault();
      alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
};

// ── INIT ──────────────────────────────────────
const init = () => {
  carregarCelulares();
  iniciarFiltros();
  iniciarNav();
  iniciarHamburger();
  iniciarScrollReveal();
  iniciarSmoothScroll();
};

document.addEventListener("DOMContentLoaded", init);
