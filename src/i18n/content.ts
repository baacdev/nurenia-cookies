export const languages = { en: "English", es: "Español" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

type Product = { id: string; name: string; description: string; price: number; image: string };
type Category = { id: string; name: string; items: number; color: "yellow" | "blue" | "orange" | "green"; emoji: string; tagline?: string; products?: Product[] };
type Testimonial = { id: string; quote: string; author: string; role: string };

type Content = {
  meta: { title: string; description: string };
  nav: { label: string; href: string }[];
  cart: string;
  hero: {
    main: { title: string; priceLabel: string; priceFrom: number; rating: number; since: number; caption: string };
    school: { title: string; subtitle: string; cta: string; join: string };
    everyday: { title: string; price: number; caption: string };
    editorial: {
      badge: string;
      titleLines: [string, string, string];
      emphasisIndex: number;
      lead: string;
      ctaPrimary: string;
      ctaSecondary: string;
      stickerLabel: string;
      stickerPrice: number;
      rating: number;
      reviews: string;
      marquee: string[];
    };
  };
  topPicks: { title: string; items: Product[]; each: string; addAria: (n: string) => string };
  categories: { title: string; titleEm: string; seeAll: string; browse: string; itemsLabel: (n: number) => string; items: Category[] };
  categoryPage: { backHome: string; productsIn: string; notFoundTitle: string; notFoundBody: string; add: string; each: string; sortLabel: string; filters: string[]; countLabel: (n: number) => string; quickView: string };
  bestsellers: { kicker: string; title: string; add: string; viewAll: string; soldLabel: string; tags: string[]; items: Product[] };
  story: { label: string; title: string; body: string; cta: string; stat: string; statLabel: string };
  testimonials: { title: string; titleEm: string; items: Testimonial[] };
  newsletter: { kicker: string; title: string; body: string; placeholder: string; cta: string; emailLabel: string };
  footer: { tagline: string; columns: { title: string; links: string[] }[]; social: string[]; rights: string };
  cartDrawer: {
    title: string; close: string; empty: string; emptyHint: string;
    subtotal: string; total: string; qty: string; remove: string;
    continue: string; whatsapp: string; pdf: string;
    whatsappIntro: string; whatsappOrder: string; whatsappTotal: string; whatsappFooter: string;
    receiptTitle: string; receiptOrder: string; receiptDate: string; receiptClient: string;
    receiptItem: string; receiptQty: string; receiptUnit: string; receiptSubtotal: string;
    receiptThanks: string;
  };
};

export const content: Record<Lang, Content> = {
  en: {
    meta: { title: "Nurenia Cookies — Freshly crafted treats", description: "Freshly crafted treats, made just for you" },
    nav: [
      { label: "Life & News", href: "#news" },
      { label: "About", href: "#about" },
      { label: "Store", href: "#store" },
      { label: "Recipes", href: "#recipes" },
    ],
    cart: "CART",
    hero: {
      main: { title: "SWEEEEET!", priceLabel: "FROM", priceFrom: 45, rating: 4.8, since: 1990, caption: "Freshly crafted treats, made just for you" },
      school: { title: "SCHOOL", subtitle: "Learn to bake deliciously", cta: "Explore", join: "JOIN NOW" },
      everyday: { title: "EVERYDAY", price: 35, caption: "Freshly baked, delivered daily right to your door!" },
      editorial: {
        badge: "Since 1990 · Lima, Peru",
        titleLines: ["Freshly", "baked,", "made with love"],
        emphasisIndex: 2,
        lead: "Wood-fired ovens, 48-hour ferments and hands that never stop kneading. We turn sunrise flour into your next favorite treat.",
        ctaPrimary: "Explore menu",
        ctaSecondary: "Our story",
        stickerLabel: "FROM",
        stickerPrice: 12,
        rating: 4.9,
        reviews: "1,240+ reviews",
        marquee: ["Hand-made daily", "Wood-fired ovens", "Since 1990", "Free delivery · Lima", "48h ferments", "Zero preservatives"],
      },
    },
    topPicks: {
      title: "TOP-5\nPICKS",
      each: "each",
      addAria: (n) => `Add ${n} to cart`,
      items: [
        { id: "honey-bun", name: "Honey Bun", description: "Fluffy bun with sweet honey glaze", price: 8.9, image: "/images/products/placeholder.svg" },
        { id: "melon-buns", name: "Melon Buns", description: "Light bun with smooth melon filling", price: 9.5, image: "/images/products/placeholder.svg" },
      ],
    },
    categories: {
      title: "Shop by", titleEm: "category", seeAll: "See all →", browse: "Browse",
      itemsLabel: (n) => `${n} items`,
      items: [
        { id: "cookies",  name: "Cookies",  items: 4, color: "yellow", emoji: "🍪",
          tagline: "Classic, chewy, stuffed — we bake cookies for every mood.",
          products: [
            { id: "choco-chip",  name: "Choco Chip",    description: "Classic double chocolate chunks",       price: 6.9,  image: "/images/products/placeholder.svg" },
            { id: "oat-raisin",  name: "Oat & Raisin",  description: "Hearty oats with plump raisins",        price: 5.9,  image: "/images/products/placeholder.svg" },
            { id: "peanut-butter",name: "Peanut Butter",description: "Salted peanut butter crumble",          price: 6.5,  image: "/images/products/placeholder.svg" },
            { id: "red-velvet",  name: "Red Velvet",    description: "Cocoa cookie with cream cheese chips",  price: 7.9,  image: "/images/products/placeholder.svg" },
          ] },
        { id: "macarons", name: "Macarons", items: 4, color: "blue", emoji: "🍬",
          tagline: "Delicate almond shells with silky ganache fillings.",
          products: [
            { id: "honey-macaron", name: "Honey Macaron",     description: "Almond shell with honey cream",    price: 5.5,  image: "/images/products/placeholder.svg" },
            { id: "pistachio",     name: "Pistachio",         description: "Bright pistachio ganache",          price: 6.5,  image: "/images/products/placeholder.svg" },
            { id: "raspberry",     name: "Raspberry",         description: "Tart raspberry jam center",         price: 6.0,  image: "/images/products/placeholder.svg" },
            { id: "vanilla-bean",  name: "Vanilla Bean",      description: "Madagascar vanilla buttercream",    price: 5.9,  image: "/images/products/placeholder.svg" },
          ] },
        { id: "tarts",    name: "Tarts",    items: 4, color: "orange", emoji: "🥧",
          tagline: "Buttery shells, fresh fruit, silky cream.",
          products: [
            { id: "berry-tart",   name: "Berry Tart",     description: "Fresh berries on vanilla cream",  price: 18.9, image: "/images/products/placeholder.svg" },
            { id: "lemon-tart",   name: "Lemon Tart",     description: "Tangy curd with torched meringue", price: 16.5, image: "/images/products/placeholder.svg" },
            { id: "apple-tart",   name: "Apple Tart",     description: "Caramelized apples, brown butter", price: 17.9, image: "/images/products/placeholder.svg" },
            { id: "choco-tart",   name: "Chocolate Tart", description: "Dark chocolate ganache, sea salt", price: 19.9, image: "/images/products/placeholder.svg" },
          ] },
        { id: "breads",   name: "Breads",   items: 4, color: "green",  emoji: "🥖",
          tagline: "Wood-fired breads kneaded by hand at dawn.",
          products: [
            { id: "honey-bun",   name: "Honey Bun",   description: "Fluffy bun with sweet honey glaze",   price: 8.9,  image: "/images/products/placeholder.svg" },
            { id: "melon-buns",  name: "Melon Buns",  description: "Light bun with smooth melon filling", price: 9.5,  image: "/images/products/placeholder.svg" },
            { id: "sourdough",   name: "Sourdough",   description: "Crusty country loaf, 48h ferment",    price: 15.0, image: "/images/products/placeholder.svg" },
            { id: "brioche",     name: "Brioche",     description: "Butter-rich golden brioche",          price: 12.0, image: "/images/products/placeholder.svg" },
          ] },
      ],
    },
    categoryPage: {
      backHome: "← Back to home",
      productsIn: "Products in this collection",
      notFoundTitle: "Category not found",
      notFoundBody: "We couldn't find that collection. Head back home to browse everything.",
      add: "Add +",
      each: "each",
      sortLabel: "Sort by",
      filters: ["All", "Popular", "New", "Under S/ 10"],
      countLabel: (n) => `${n} ${n === 1 ? "product" : "products"}`,
      quickView: "Quick view",
    },
    bestsellers: {
      kicker: "This week",
      title: "Bestsellers you'll love",
      add: "Add +",
      viewAll: "View all",
      soldLabel: "sold this week",
      tags: ["🔥 Popular", "✨ New", "⭐ Staff pick"],
      items: [
        { id: "choco-chip",   name: "Choco Chip",    description: "Classic double chocolate",        price: 6.9,  image: "/images/products/placeholder.svg" },
        { id: "matcha-dream", name: "Matcha Dream",  description: "Matcha swirl with white chocolate", price: 12.5, image: "/images/products/placeholder.svg" },
        { id: "berry-tart",   name: "Berry Tart",    description: "Fresh berries on vanilla cream",  price: 18.9, image: "/images/products/placeholder.svg" },
        { id: "honey-macaron",name: "Honey Macaron", description: "Delicate almond with honey",      price: 5.5,  image: "/images/products/placeholder.svg" },
      ],
    },
    story: {
      label: "OUR STORY",
      title: "Baked with love since 1990",
      body: "Three generations of bakers, one wood-fired oven and a simple idea — treats should feel like a hug. Every morning we knead, proof and bake by hand so your day starts a little sweeter.",
      cta: "Meet the bakers →",
      stat: "35+",
      statLabel: "years of baking",
    },
    testimonials: {
      title: "Sweet words from", titleEm: "sweet people",
      items: [
        { id: "t1", quote: "The honey bun is an absolute game-changer. I get one every single morning.", author: "Lucía M.", role: "Regular since 2022" },
        { id: "t2", quote: "My kids begged me to sign them up for the baking school. Best decision ever.", author: "Diego R.", role: "Parent & fan" },
        { id: "t3", quote: "Their macarons taste like a little trip to Paris.", author: "Aisha K.", role: "Food blogger" },
      ],
    },
    newsletter: {
      kicker: "📬 Sweet letters",
      title: "Get recipes, drops & 10% off",
      body: "Join 12,000+ treat lovers. One email, every Friday. No spam, just sugar.",
      placeholder: "you@sweettooth.com",
      cta: "Subscribe",
      emailLabel: "Email address",
    },
    footer: {
      tagline: "Freshly crafted treats, made just for you",
      columns: [
        { title: "Shop", links: ["Cookies", "Macarons", "Tarts", "Breads"] },
        { title: "Company", links: ["About", "Our bakers", "Careers", "Press"] },
        { title: "Support", links: ["Help center", "Shipping", "Returns", "Contact"] },
      ],
      social: ["Instagram", "TikTok", "Pinterest"],
      rights: "Baked with love.",
    },
    cartDrawer: {
      title: "Your cart", close: "Close", empty: "Your cart is empty",
      emptyHint: "Add some treats to get started.",
      subtotal: "Subtotal", total: "Total", qty: "Qty", remove: "Remove",
      continue: "Continue shopping", whatsapp: "Order on WhatsApp", pdf: "Download receipt (PDF)",
      whatsappIntro: "Hi Nurenia Cookies! I'd like to place the following order:",
      whatsappOrder: "Order", whatsappTotal: "Total", whatsappFooter: "Please confirm availability and delivery. Thanks!",
      receiptTitle: "SALES RECEIPT", receiptOrder: "Order", receiptDate: "Date", receiptClient: "Client",
      receiptItem: "Item", receiptQty: "Qty", receiptUnit: "Unit", receiptSubtotal: "Subtotal",
      receiptThanks: "Thanks for shopping with Nurenia Cookies!",
    },
  },
  es: {
    meta: { title: "Nurenia Cookies — Dulces recién horneados", description: "Dulces artesanales, hechos solo para ti" },
    nav: [
      { label: "Vida y Novedades", href: "#news" },
      { label: "Nosotros", href: "#about" },
      { label: "Tienda", href: "#store" },
      { label: "Recetas", href: "#recipes" },
    ],
    cart: "CARRITO",
    hero: {
      main: { title: "¡DULCE!", priceLabel: "DESDE", priceFrom: 45, rating: 4.8, since: 1990, caption: "Dulces artesanales, hechos solo para ti" },
      school: { title: "ESCUELA", subtitle: "Aprende a hornear delicioso", cta: "Explorar", join: "ÚNETE YA" },
      everyday: { title: "DIARIO", price: 35, caption: "¡Recién horneado y entregado cada día en tu puerta!" },
      editorial: {
        badge: "Desde 1990 · Lima, Perú",
        titleLines: ["Dulces", "recién", "horneados con amor"],
        emphasisIndex: 2,
        lead: "Horno a leña, fermentos de 48 horas y manos que no paran de amasar. Convertimos harina al amanecer en tu próximo antojo favorito.",
        ctaPrimary: "Ver menú",
        ctaSecondary: "Nuestra historia",
        stickerLabel: "DESDE",
        stickerPrice: 12,
        rating: 4.9,
        reviews: "1,240+ reseñas",
        marquee: ["Hecho a mano a diario", "Horno a leña", "Desde 1990", "Delivery gratis · Lima", "Fermentos 48h", "Sin conservantes"],
      },
    },
    topPicks: {
      title: "TOP-5\nFAVORITOS",
      each: "c/u",
      addAria: (n) => `Agregar ${n} al carrito`,
      items: [
        { id: "honey-bun", name: "Pan de Miel", description: "Pan esponjoso con glaseado de miel", price: 8.9, image: "/images/products/placeholder.svg" },
        { id: "melon-buns", name: "Pan de Melón", description: "Pan suave con relleno de melón", price: 9.5, image: "/images/products/placeholder.svg" },
      ],
    },
    categories: {
      title: "Compra por", titleEm: "categoría", seeAll: "Ver todo →", browse: "Explorar",
      itemsLabel: (n) => `${n} productos`,
      items: [
        { id: "cookies",  name: "Galletas", items: 4, color: "yellow", emoji: "🍪",
          tagline: "Clásicas, suaves, rellenas — horneamos galletas para cada antojo.",
          products: [
            { id: "choco-chip",  name: "Chispas de Chocolate", description: "Clásica con trozos de chocolate doble", price: 6.9, image: "/images/products/placeholder.svg" },
            { id: "oat-raisin",  name: "Avena y Pasas",       description: "Avena con pasas jugosas",               price: 5.9, image: "/images/products/placeholder.svg" },
            { id: "peanut-butter",name: "Mantequilla de Maní", description: "Crumble de maní con sal",                price: 6.5, image: "/images/products/placeholder.svg" },
            { id: "red-velvet",  name: "Red Velvet",          description: "Galleta de cacao con queso crema",       price: 7.9, image: "/images/products/placeholder.svg" },
          ] },
        { id: "macarons", name: "Macarons", items: 4, color: "blue", emoji: "🍬",
          tagline: "Delicadas tapas de almendra con rellenos de ganache sedoso.",
          products: [
            { id: "honey-macaron", name: "Macaron de Miel",  description: "Almendra con crema de miel",   price: 5.5, image: "/images/products/placeholder.svg" },
            { id: "pistachio",     name: "Pistacho",         description: "Ganache intenso de pistacho",  price: 6.5, image: "/images/products/placeholder.svg" },
            { id: "raspberry",     name: "Frambuesa",        description: "Relleno ácido de frambuesa",   price: 6.0, image: "/images/products/placeholder.svg" },
            { id: "vanilla-bean",  name: "Vainilla",         description: "Buttercream de vainilla bourbon", price: 5.9, image: "/images/products/placeholder.svg" },
          ] },
        { id: "tarts",    name: "Tartas",   items: 4, color: "orange", emoji: "🥧",
          tagline: "Masa mantecosa, fruta fresca y crema sedosa.",
          products: [
            { id: "berry-tart",   name: "Tarta de Frutos Rojos", description: "Bayas frescas sobre crema de vainilla", price: 18.9, image: "/images/products/placeholder.svg" },
            { id: "lemon-tart",   name: "Tarta de Limón",        description: "Curd ácido con merengue tostado",       price: 16.5, image: "/images/products/placeholder.svg" },
            { id: "apple-tart",   name: "Tarta de Manzana",      description: "Manzanas caramelizadas con mantequilla tostada", price: 17.9, image: "/images/products/placeholder.svg" },
            { id: "choco-tart",   name: "Tarta de Chocolate",    description: "Ganache oscuro con sal marina",          price: 19.9, image: "/images/products/placeholder.svg" },
          ] },
        { id: "breads",   name: "Panes",    items: 4, color: "green",  emoji: "🥖",
          tagline: "Panes al horno de leña, amasados a mano al amanecer.",
          products: [
            { id: "honey-bun",   name: "Pan de Miel",   description: "Pan esponjoso con glaseado de miel", price: 8.9,  image: "/images/products/placeholder.svg" },
            { id: "melon-buns",  name: "Pan de Melón",  description: "Pan suave con relleno de melón",     price: 9.5,  image: "/images/products/placeholder.svg" },
            { id: "sourdough",   name: "Masa Madre",    description: "Hogaza con 48h de fermentación",     price: 15.0, image: "/images/products/placeholder.svg" },
            { id: "brioche",     name: "Brioche",       description: "Brioche dorado con mantequilla",     price: 12.0, image: "/images/products/placeholder.svg" },
          ] },
      ],
    },
    categoryPage: {
      backHome: "← Volver al inicio",
      productsIn: "Productos de esta colección",
      notFoundTitle: "Categoría no encontrada",
      notFoundBody: "No encontramos esa colección. Vuelve al inicio para ver todo.",
      add: "Agregar +",
      each: "c/u",
      sortLabel: "Ordenar por",
      filters: ["Todos", "Populares", "Nuevos", "Menos de S/ 10"],
      countLabel: (n) => `${n} ${n === 1 ? "producto" : "productos"}`,
      quickView: "Vista rápida",
    },
    bestsellers: {
      kicker: "Esta semana",
      title: "Los más vendidos que te encantarán",
      add: "Agregar +",
      viewAll: "Ver todo",
      soldLabel: "vendidos esta semana",
      tags: ["🔥 Popular", "✨ Nuevo", "⭐ Elección"],
      items: [
        { id: "choco-chip",   name: "Chispas de Chocolate", description: "Clásica doble chocolate",              price: 6.9,  image: "/images/products/placeholder.svg" },
        { id: "matcha-dream", name: "Sueño de Matcha",      description: "Remolino de matcha con chocolate blanco", price: 12.5, image: "/images/products/placeholder.svg" },
        { id: "berry-tart",   name: "Tarta de Frutos Rojos", description: "Bayas frescas sobre crema de vainilla", price: 18.9, image: "/images/products/placeholder.svg" },
        { id: "honey-macaron",name: "Macaron de Miel",      description: "Delicada almendra con miel",           price: 5.5,  image: "/images/products/placeholder.svg" },
      ],
    },
    story: {
      label: "NUESTRA HISTORIA",
      title: "Horneado con amor desde 1990",
      body: "Tres generaciones de panaderos, un horno de leña y una idea simple: los dulces deben sentirse como un abrazo. Cada mañana amasamos, fermentamos y horneamos a mano para que tu día empiece un poco más dulce.",
      cta: "Conoce a los panaderos →",
      stat: "35+",
      statLabel: "años horneando",
    },
    testimonials: {
      title: "Palabras dulces de", titleEm: "gente dulce",
      items: [
        { id: "t1", quote: "El pan de miel es increíble. Me llevo uno cada mañana sin falta.", author: "Lucía M.", role: "Clienta desde 2022" },
        { id: "t2", quote: "Mis hijos me rogaron que los inscribiera en la escuela de horneado. Fue la mejor decisión.", author: "Diego R.", role: "Padre y fan" },
        { id: "t3", quote: "Sus macarons saben a un viaje corto a París.", author: "Aisha K.", role: "Bloguera gastronómica" },
      ],
    },
    newsletter: {
      kicker: "📬 Cartas dulces",
      title: "Recetas, novedades y 10% de descuento",
      body: "Únete a más de 12,000 amantes de los dulces. Un correo cada viernes. Sin spam, solo azúcar.",
      placeholder: "tu@dulzura.com",
      cta: "Suscribirme",
      emailLabel: "Correo electrónico",
    },
    footer: {
      tagline: "Dulces artesanales, hechos solo para ti",
      columns: [
        { title: "Tienda", links: ["Galletas", "Macarons", "Tartas", "Panes"] },
        { title: "Empresa", links: ["Nosotros", "Panaderos", "Empleo", "Prensa"] },
        { title: "Ayuda", links: ["Centro de ayuda", "Envíos", "Devoluciones", "Contacto"] },
      ],
      social: ["Instagram", "TikTok", "Pinterest"],
      rights: "Horneado con amor.",
    },
    cartDrawer: {
      title: "Tu carrito", close: "Cerrar", empty: "Tu carrito está vacío",
      emptyHint: "Agrega algunos dulces para empezar.",
      subtotal: "Subtotal", total: "Total", qty: "Cant.", remove: "Eliminar",
      continue: "Seguir comprando", whatsapp: "Pedir por WhatsApp", pdf: "Descargar boleta (PDF)",
      whatsappIntro: "¡Hola Nurenia Cookies! Quisiera realizar el siguiente pedido:",
      whatsappOrder: "Pedido", whatsappTotal: "Total", whatsappFooter: "Por favor confirmar disponibilidad y entrega. ¡Gracias!",
      receiptTitle: "BOLETA DE VENTA", receiptOrder: "Pedido", receiptDate: "Fecha", receiptClient: "Cliente",
      receiptItem: "Producto", receiptQty: "Cant.", receiptUnit: "P. Unit.", receiptSubtotal: "Subtotal",
      receiptThanks: "¡Gracias por comprar en Nurenia Cookies!",
    },
  },
};

export function getContent(lang: string | undefined): Content {
  const l = (lang as Lang) in content ? (lang as Lang) : defaultLang;
  return content[l];
}

export function getLang(lang: string | undefined): Lang {
  return (lang as Lang) in content ? (lang as Lang) : defaultLang;
}

export const currency = "S/";
export function formatPrice(amount: number, withDecimals = true): string {
  return `${currency} ${withDecimals ? amount.toFixed(2) : amount}`;
}

export function getCategory(id: string, lang: Lang) {
  return content[lang].categories.items.find((c) => c.id === id);
}

export function getCategoryIds(): string[] {
  return content.es.categories.items.map((c) => c.id);
}

export function categoryHref(id: string, lang: Lang): string {
  return lang === "es" ? `/categoria/${id}/` : `/en/categoria/${id}/`;
}
