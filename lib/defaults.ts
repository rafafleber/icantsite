import type { Product, SiteConfig } from "@/lib/types";

export const defaultSiteConfig: SiteConfig = {
  id: "main",
  brandName: "ICANT",
  slogan: "CANT? MAKE IT CAN.",
  description: "Streetwear, drops e encomendas selecionadas.",
  theme: {
    background: "#050505",
    foreground: "#f5f5f5",
    muted: "#9b9b9b",
    surface: "#111111",
    accent: "#ffffff",
    radius: 0,
    fontHeading: "Arial Black, Arial, sans-serif",
    fontBody: "Arial, Helvetica, sans-serif"
  },
  header: {
    promoEnabled: true,
    promoText: "EX: FRETE GRÁTIS • CUPOM DE PRIMEIRA COMPRA • PAGAMENTO SEGURO",
    background: "#ffffff",
    textColor: "#050505",
    height: 108,
    sticky: true,
    menuItems: [
      { label: "Início", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: "Drops", href: "/drops" },
      { label: "Outfits", href: "/outfits" },
      { label: "Encomendas", href: "/encomendas" },
      { label: "Conta", href: "/conta" }
    ],
    logo: {
      src: "/brand/logo-symbol.png",
      alt: "Símbolo ICANT",
      width: 74,
      height: 74,
      animationEnabled: true,
      animation: "flipY",
      duration: 2.4
    }
  },
  footer: {
    statement: "EX: O QUE EU TENHO QUE PÔR",
    logoSrc: "/brand/logo-symbol-white.png",
    giantWord: "ICANT",
    email: "ex: contato@sualoja.com",
    vipTitle: "EX: CLUBE EXCLUSIVO",
    vipBody: "EX: receba avisos de drops, reposições e cupons antes de todo mundo.",
    vipHref: "/cadastro",
    columns: [
      {
        title: "SOBRE",
        links: [
          { label: "EX: Quem somos", href: "/politicas/quem-somos" },
          { label: "EX: Perguntas frequentes", href: "/politicas/faq" }
        ]
      },
      {
        title: "POLÍTICAS",
        links: [
          { label: "Privacidade", href: "/politicas/privacidade" },
          { label: "Termos de uso", href: "/politicas/termos" },
          { label: "Trocas e devoluções", href: "/politicas/trocas" },
          { label: "Entrega e frete", href: "/politicas/frete" }
        ]
      },
      {
        title: "ÁREA DO CLIENTE",
        links: [
          { label: "Minha conta", href: "/conta" },
          { label: "Meus pedidos", href: "/conta#pedidos" },
          { label: "Minhas encomendas", href: "/conta#encomendas" }
        ]
      }
    ],
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "TikTok", href: "https://tiktok.com" },
      { label: "WhatsApp", href: "https://wa.me/5500000000000" }
    ]
  },
  contacts: {
    whatsapp: "5500000000000",
    email: "contato@sualoja.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    supportText: "EX: atendimento de segunda a sexta, das 9h às 18h."
  },
  policies: [
    {
      slug: "privacidade",
      title: "Política de Privacidade",
      content: "EX: descreva quais dados são coletados, por que são usados e como o cliente pode solicitar correção ou exclusão."
    },
    {
      slug: "termos",
      title: "Termos de Uso",
      content: "EX: informe regras de compra, cadastro, disponibilidade, pagamentos e responsabilidades."
    },
    {
      slug: "trocas",
      title: "Trocas e Devoluções",
      content: "EX: informe prazos, condições das peças, processo de solicitação e custos de envio."
    },
    {
      slug: "frete",
      title: "Entrega e Frete",
      content: "EX: informe prazos estimados, transportadoras, rastreio e possíveis atrasos."
    }
  ],
  sections: [
    {
      id: "hero-main",
      type: "hero",
      name: "Hero principal",
      enabled: true,
      order: 0,
      title: "CANT? MAKE IT CAN.",
      subtitle: "DROP 001 — EX: NOME DA COLEÇÃO",
      body: "EX: descreva a proposta da coleção em uma frase curta.",
      image: "/demo/hero-icant.png",
      buttonLabel: "VER PEÇAS",
      buttonHref: "/shop",
      minHeight: 720,
      background: "#050505",
      textColor: "#ffffff"
    },
    {
      id: "categories",
      type: "categoryGrid",
      name: "Categorias",
      enabled: true,
      order: 1,
      title: "CATEGORIAS",
      subtitle: "EX: organize como seus clientes vão encontrar os produtos.",
      background: "#090909",
      textColor: "#ffffff"
    },
    {
      id: "launches",
      type: "productGrid",
      name: "Lançamentos",
      enabled: true,
      order: 2,
      title: "LANÇAMENTOS DA SEMANA",
      subtitle: "EX: peças novas e reposições.",
      productLimit: 8,
      background: "#050505",
      textColor: "#ffffff"
    },
    {
      id: "preorder",
      type: "preorderPromo",
      name: "Faça sua encomenda",
      enabled: true,
      order: 3,
      title: "FAÇA A SUA ENCOMENDA",
      subtitle: "Peças selecionadas sem precisar esperar entrar no estoque.",
      body: "Cadastre-se, confirme o código enviado por e-mail e solicite o item. Clientes que fazem encomendas podem receber cupons exclusivos conforme as regras configuradas no painel.",
      image: "/demo/preorder-room.png",
      buttonLabel: "VER ITENS PARA ENCOMENDA",
      buttonHref: "/encomendas",
      background: "#101010",
      textColor: "#ffffff"
    },
    {
      id: "statement",
      type: "marquee",
      name: "Manifesto",
      enabled: true,
      order: 4,
      title: "EX: O QUE EU TENHO QUE PÔR",
      background: "#050505",
      textColor: "#ffffff"
    },
    {
      id: "newsletter",
      type: "newsletter",
      name: "Newsletter",
      enabled: true,
      order: 5,
      title: "FIQUE POR DENTRO",
      subtitle: "EX: receba conteúdo, reposições e condições exclusivas.",
      background: "#ffffff",
      textColor: "#050505"
    }
  ],
  loader: {
    enabled: true,
    logoSrc: "/brand/logo-symbol-white.png",
    duration: 1700,
    effect: "mask",
    onlyFirstVisit: true
  },
  features: {
    preorders: true,
    coupons: true,
    reviews: true,
    wishlist: true,
    search: true
  }
};

export const demoProducts: Product[] = [
  {
    id: "tee-oversized",
    slug: "camiseta-oversized-icant",
    name: "Camiseta Oversized ICANT",
    description: "EX: camiseta de modelagem ampla, tecido encorpado e acabamento reforçado.",
    category: "Camisetas",
    brand: "ICANT",
    price: 149.9,
    compareAtPrice: 179.9,
    images: ["/demo/product-tee.svg"],
    colors: ["Preto", "Off-white"],
    sizes: ["P", "M", "G", "GG"],
    variants: [
      { id: "tee-preto-p", color: "Preto", colorHex: "#111111", size: "P", sku: "ICA-TEE-PT-P", stock: 4 },
      { id: "tee-preto-m", color: "Preto", colorHex: "#111111", size: "M", sku: "ICA-TEE-PT-M", stock: 8 },
      { id: "tee-preto-g", color: "Preto", colorHex: "#111111", size: "G", sku: "ICA-TEE-PT-G", stock: 6 }
    ],
    stock: 18,
    sold: 22,
    rating: 4.8,
    badge: "NOVO",
    active: true,
    featured: true,
    isPreorder: false
  },
  {
    id: "cargo-black",
    slug: "calca-cargo-preta",
    name: "Calça Cargo Preta",
    description: "EX: calça cargo de corte urbano com bolsos funcionais.",
    category: "Calças",
    brand: "ICANT",
    price: 259.9,
    images: ["/demo/product-cargo.svg"],
    colors: ["Preto"],
    sizes: ["38", "40", "42", "44"],
    variants: [],
    stock: 8,
    sold: 13,
    rating: 4.7,
    active: true,
    featured: true,
    isPreorder: false
  },
  {
    id: "sneaker-order",
    slug: "tenis-selecionado-encomenda",
    name: "Tênis Selecionado — Encomenda",
    description: "EX: produto adicionado pelo painel para ser solicitado sob encomenda.",
    category: "Calçados",
    brand: "EX: marca",
    price: 399.9,
    images: ["/demo/product-sneaker.svg"],
    colors: ["Preto", "Cinza"],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    variants: [],
    stock: 0,
    sold: 0,
    rating: 0,
    badge: "ENCOMENDA",
    active: true,
    featured: true,
    isPreorder: true,
    preorderMessage: "Prazo e valor final confirmados após análise do fornecedor.",
    preorderEta: "EX: 12 a 25 dias úteis"
  }
];
