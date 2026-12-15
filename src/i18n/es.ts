import type { Dictionary } from "./en";

/** Spanish dictionary (neutral Mexican Spanish). Same shape as en.ts. */
export const es: Dictionary = {
  meta: {
    siteTitle: "Lalo Stylings | Alta joyería hecha a mano en Los Ángeles",
    siteDescription: "Alta joyería y anillos de compromiso a la medida, hechos a mano por maestros joyeros en Los Ángeles.",
    home: {
      title: "Lalo Stylings | Alta joyería hecha a mano en Los Ángeles",
      description:
        "Anillos de compromiso, argollas de matrimonio y alta joyería única, hechos a mano por maestros joyeros en Los Ángeles. Descubre las novedades o diseña tu propia pieza.",
    },
    giftGuides: {
      title: "Guías de regalo",
      description: "Guías de regalo de Lalo Stylings: alta joyería hecha a mano en Los Ángeles, elegida para cada temporada.",
    },
    giftGuide: {
      description: "{title}: regalos de alta joyería de Lalo Stylings, hechos a mano en Los Ángeles.",
    },
    collections: {
      title: "Toda la alta joyería",
      description: "Descubre todas las piezas de Lalo Stylings: anillos con diamantes y gemas de color, hechos a mano uno a uno en Los Ángeles.",
    },
    collection: {
      title: "{title} | Alta joyería",
      description: "Descubre {title} de Lalo Stylings: {count} {pieces} de alta joyería hechas a mano en Los Ángeles.",
    },
    product: {
      fallbackKind: "Alta Joyería",
      title: "{title} | {kind}",
      titleWithMetal: "{title} | {kind} en {metal}",
      fallbackDescription: "{title}, {kind} hecho a mano en Los Ángeles por Lalo Stylings.",
    },
    about: {
      title: "Nosotros y preguntas frecuentes",
      description:
        "Lalo Stylings crea alta joyería única, con intención, en Los Ángeles. Conoce nuestra historia y las respuestas sobre pagos, tiempos de elaboración, diamantes, empaque y privacidad.",
    },
    contact: {
      title: "Contacto",
      description:
        "Contacta a Lalo Stylings, alta joyería hecha a mano en Los Ángeles. Llama al (213) 431-3250, escribe a hello@lalostylings.com o visita nuestro estudio en el centro de Los Ángeles.",
    },
    legals: {
      title: "Aviso legal y políticas: envíos, devoluciones, reparaciones y privacidad",
      description: "Términos de uso, privacidad, envíos y tarifas, reparaciones, y políticas de devoluciones y cambios de Lalo Stylings.",
    },
    customJewelry: {
      title: "Alta joyería a la medida hecha a mano en Los Ángeles | Lalo Stylings",
      description:
        "Anillos de compromiso a la medida, diseños personalizados y rediseño de joyas familiares, hechos a mano por maestros joyeros en nuestro estudio de Los Ángeles. Consulta gratuita, sin compromiso. 31 años de oficio.",
    },
    cart: { title: "Tu carrito" },
    search: { title: "Buscar", titleWithQuery: "Resultados de búsqueda para “{query}”" },
    social: { title: "Piezas más recientes", description: "Las piezas de alta joyería más recientes de Lalo Stylings, hechas a mano en Los Ángeles." },
    thankYou: {
      title: "Gracias",
      description: "Recibimos tu solicitud. Uno de nuestros maestros joyeros te contactará en menos de 24 horas.",
    },
    notFound: { title: "Página no encontrada" },
    wishlist: { title: "Tu lista de deseos" },
  },

  common: {
    skipToContent: "Saltar al contenido",
    home: "Inicio",
    shop: "Tienda",
    shopAll: "Ver todo",
    shopAllJewelry: "Ver toda la joyería",
    bookConsultation: "Agenda una consulta",
    designYourOwn: "Diseña la tuya",
    shopNewArrivals: "Ver novedades",
    goHome: "Ir a la página de inicio",
    close: "Cerrar",
    previousSlide: "Diapositiva anterior",
    nextSlide: "Diapositiva siguiente",
    slideOf: "{n} de {total}",
    piece: "pieza",
    pieces: "piezas",
    priceFrom: "Desde {price}",
    soldOut: "Agotado",
    logoAlt: "Lalo Stylings",
    designedBy: "Designed by SCNDAL",
    productAlt: "{title}, {kind} de Lalo Stylings",
    productAltDetail: "{title}, {kind} de Lalo Stylings, {detail}",
    productView: "vista {n}",
    fineJewelry: "alta joyería",
  },

  nav: {
    main: "Principal",
    newArrivals: "Novedades",
    fineJewelry: "Joyería fina",
    giftGuides: "Guías de regalo",
    everyday: "Joyería para diario",
    engagement: "Compromiso",
    ourBrand: "Nuestra marca",
    clientCare: "Atención a clientes",
    statementRings: "Anillos Statement",
    weddingBands: "Argollas de matrimonio",
    traditional: "Tradicionales",
    customJewelry: "Joyería a la medida",
    about: "Nosotros",
    contact: "Contacto",
    shopByStyle: "Comprar por estilo",
    collections: "Colecciones",
  },

  header: {
    announcement: "Consulta de diseño sin costo",
    announcementMore: "Hecho a mano en Los Ángeles",
    dismissAnnouncement: "Cerrar aviso",
    homeLink: "Lalo Stylings, inicio",
    search: "Buscar",
    studio: "Visita nuestro estudio en Los Ángeles",
    studioTooltip: "Nuestro estudio",
    call: "Llámanos al {phone}",
    bag: "Bolsa",
    openMenu: "Abrir menú",
    menu: "Menú",
    justArrived: "Recién llegado",
    language: "Idioma",
    languageCurrent: "Idioma: {language}",
    currency: "Moneda",
    currencyCurrent: "Moneda: {currency}",
    languages: { en: "English", es: "Español" },
    preferences: "Idioma y moneda",
    preferencesCurrent: "Idioma y moneda: {language}, {currency}",
  },

  card: {
    metals: "{count} metales",
    metal: "Metal",
    moreMetals: "Más metales: {count}",
    viewAll: "Ver todo",
    metalNames: { yellow: "Oro amarillo", white: "Oro blanco", rose: "Oro rosa", platinum: "Platino" },
  },

  menu: {
    open: "Menú",
    label: "Menú",
    close: "Cerrar",
    back: "Atrás",
    pieces: "Piezas",
    wishlist: "Lista de deseos",
    blocks: { shop: "Tienda", giftGuides: "Guías de regalo", customJewelry: "Joyería a la medida" },
    fineJewelry: { collections: "Colecciones", shopBy: "Comprar por", christmasGifts: "Regalos de Navidad", discover: "Descubrir" },
  },

  wishlist: {
    title: "Tu lista de deseos",
    headerLabel: "Lista de deseos, {count} piezas",
    headerLabelOne: "Lista de deseos, 1 pieza",
    add: "Agregar a tu lista de deseos",
    remove: "Quitar de tu lista de deseos",
    saved: "Guardada en tu lista de deseos",
    view: "Ver",
    loading: "Cargando tu lista de deseos…",
    empty: "Tu lista de deseos está vacía",
    emptyText: "Guarda con el corazón las piezas que te enamoren y encuéntralas aquí cuando quieras.",
    share: "Compartir lista",
    shareCopied: "Enlace copiado",
    sharedTitle: "Una lista de deseos compartida",
    sharedText: "Alguien compartió estas piezas contigo.",
    saveShared: "Guardar en mi lista",
    savedShared: "Guardada en tu lista de deseos",
    addToCart: "Agregar al carrito",
    adding: "Agregando…",
    chooseOptions: "Elegir opciones",
    error: "No pudimos cargar tu lista de deseos en este momento. Inténtalo de nuevo.",
  },

  search: {
    open: "Buscar",
    dialogLabel: "Buscar en la tienda",
    inputLabel: "Buscar piezas",
    placeholder: "Busca anillos, gemas, colecciones…",
    clear: "Borrar búsqueda",
    popular: "Búsquedas populares",
    popularTerms: ["Engagement Rings", "Emerald", "Sapphire", "Diamond", "Yellow Gold", "Statement Rings"],
    featured: "Piezas destacadas",
    suggestions: "Sugerencias",
    products: "Piezas",
    collections: "Colecciones",
    viewAll: "Ver todos los resultados",
    loading: "Buscando…",
    resultsCount: "{count} resultados para “{query}”",
    resultsCountOne: "1 resultado para “{query}”",
    noResults: "No encontramos piezas para “{query}”.",
    noResultsHint: "Prueba con otra palabra o explora una de nuestras búsquedas populares.",
    designIt: "¿No lo encuentras? Podemos diseñarlo para ti.",
    shortcut: "Presiona / para buscar",
    error: "La búsqueda no está disponible en este momento. Inténtalo de nuevo.",
    pageTitle: "Buscar",
    pageIntro: "Busca anillos, gemas y colecciones.",
    submit: "Buscar",
  },

  cart: {
    title: "Tu carrito",
    label: "Carrito",
    buttonLabel: "Carrito, {count} artículos",
    buttonLabelOne: "Carrito, 1 artículo",
    loading: "Cargando tu carrito…",
    empty: "Tu carrito está vacío",
    emptyText: "Descubre piezas hechas a mano, una a una, en nuestro estudio de Los Ángeles.",
    quantityOf: "Cantidad de {title}",
    decrease: "Disminuir cantidad",
    increase: "Aumentar cantidad",
    remove: "Eliminar",
    subtotal: "Subtotal",
    taxesNote: "El envío y los impuestos se calculan al pagar.",
    checkout: "Finalizar compra",
    errors: {
      unavailable: "El carrito no está disponible en este momento.",
      generic: "Algo salió mal. Inténtalo de nuevo.",
      chooseOption: "Elige una opción.",
      expired: "Tu carrito expiró. Agrega la pieza de nuevo.",
    },
  },

  listing: {
    shopAllTitle: "Toda la joyería",
    comingSoon: "Muy pronto encontrarás nuestras piezas aquí.",
    filters: "Filtros",
    filterCount: "Filtros ({count})",
    filterBy: "Filtrar por",
    facetCount: "{facet} ({count})",
    resultCount: "{count} {pieces}",
    clearFilters: "Borrar filtros",
    sortBy: "Ordenar por",
    sort: {
      featured: "Destacados",
      relevance: "Relevancia",
      newest: "Más recientes", "price-asc": "Precio: de menor a mayor", "price-desc": "Precio: de mayor a menor" },
    facets: { type: "Tipo de pieza", metal: "Metal", gem: "Piedra", shape: "Forma", price: "Precio" },
    priceMin: "Mínimo ({currency})",
    priceMax: "Máximo ({currency})",
    priceApply: "Aplicar",
    priceRange: "{min} a {max}",
    priceFrom: "desde {min}",
    priceUpTo: "hasta {max}",
    noMatches: "Ninguna pieza coincide con estos filtros.",
    showing: "Mostrando {shown} de {total}",
    loadMore: "Cargar más",
    showResults: "Ver {count} {pieces}",
    breadcrumb: "Ruta de navegación",
    activeFilters: "Filtros activos",
    removeFilter: "Quitar filtro: {value}",
    clearAll: "Quitar todos",
    discover: "Descubrir",
    familyTitle: "Colección {name}",
  },

  giftGuides: {
    title: "Guías de regalo",
    intro: "Piezas elegidas para cada temporada, hechas a mano en nuestro estudio de Los Ángeles.",
  },

  concierge: {
    title: "Atención a clientes",
    consultation: { title: "Agenda una consulta", text: "Reúnete con nuestros diseñadores para crear tu pieza.", link: "Agenda una consulta" },
    contact: {
      title: "Contáctanos",
      text: "Nuestro equipo te ayuda con dudas, pedidos y diseños a la medida.",
      hours: "Lunes a viernes, {opens} a {closes} (hora del Pacífico)",
      message: "Envíanos un mensaje",
    },
    studio: { title: "Visita el estudio", appointment: "Visitas solo con cita.", newTab: "(se abre en una pestaña nueva)" },
    orders: { title: "Pedidos y devoluciones", shipping: "Envíos", returns: "Devoluciones y cambios", repairs: "Reparaciones" },
  },

  product: {
    stoneDetails: "Detalles de la piedra",
    description: "Descripción",
    promise: "Nuestra promesa",
    trust: {
      usa: "Hecho con orgullo en EE. UU.",
      certificate: "Certificado de autenticidad",
      handcrafted: "Hecho a mano por artesanos en Los Ángeles",
    },
    moreFrom: "Más de {collection}",
    youMayAlsoLike: "También te puede gustar",
    installments: "o {count} pagos sin intereses de {price} con Shop Pay",
    chooseOption: "Elige una opción de {option}.",
    soldOutOption: "Esta pieza está agotada en esta opción.",
    adding: "Agregando…",
    soldOutButton: "Agotado",
    addToCart: "Agregar al carrito",
    optionSoldOut: "(agotado)",
    ringSizeLabel: "Talla",
    readyToShip: "Entrega inmediata",
    otherSizesMadeToOrder: "Las demás tallas se hacen a pedido.",
    chooseRingSize: "Elige tu talla de anillo.",
    photos: "Fotos del producto",
    zoom: "Ampliar foto",
    zoomed: "Foto ampliada del producto",
    previousPhoto: "Foto anterior",
    nextPhoto: "Foto siguiente",
    ringSize: {
      link: "¿No encuentras tu talla de anillo? Contacta a nuestro equipo; podemos hacerla a la medida especialmente para ti.",
      title: "Encontremos tu talla perfecta",
      text: "¡Nos encanta crear piezas a la medida! Como las tallas especiales requieren una cotización personalizada, cuéntanos qué buscas y un miembro de nuestro equipo se pondrá en contacto contigo con el precio y los tiempos.",
      success: "Gracias. Un miembro de nuestro equipo se pondrá en contacto contigo pronto.",
      name: "Tu nombre",
      size: "Tu talla de anillo",
      other: "Otra...",
      customSize: "Escribe tu talla de anillo",
    },
  },

  forms: {
    name: "Nombre",
    nameRequired: "Nombre *",
    email: "Correo electrónico",
    emailRequired: "Correo electrónico *",
    phone: "Teléfono",
    phoneOptional: "Teléfono (opcional)",
    message: "Mensaje",
    sending: "Enviando…",
    send: "Enviar",
    honeypot: "Sitio web",
    errors: {
      email: "Escribe un correo electrónico válido.",
      name: "Escribe tu nombre.",
      phone: "Escribe un número de teléfono válido.",
      piece: "Elige una opción.",
      message: "Escribe tu mensaje.",
      generic: "Algo salió mal al enviar tu solicitud. Inténtalo de nuevo.",
    },
    subscribe: {
      placeholder: "Escribe tu correo electrónico",
      submit: "Suscribirme",
      submitting: "Suscribiendo…",
      success: "Gracias por suscribirte.",
    },
    contact: {
      submit: "Enviar mensaje",
      success: "Gracias por escribirnos. Un miembro de nuestro equipo te responderá pronto.",
    },
    consultation: {
      open: "Agenda una consulta",
      title: "DISEÑA TU PROPIA JOYA EN LOS ÁNGELES",
      text: "Desde anillos de compromiso hasta diseños únicos, nuestros maestros joyeros hacen realidad tu visión. Cuéntanos tu idea y nuestros expertos te guiarán en cada detalle, del primer boceto a la obra maestra final. Ya sea un anillo de compromiso a la medida o un regalo único, creamos piezas atemporales que cuentan tu historia.",
      success: "Gracias. Uno de nuestros joyeros te contactará en menos de 24 horas.",
      piece: "¿Qué pieza te interesa?",
      pieces: {
        "Engagement Ring": "Anillo de compromiso",
        "Wedding Band": "Argolla de matrimonio",
        Bracelets: "Pulseras",
        Necklace: "Collar",
        Other: "Otra",
      },
      submit: "Contáctanos",
    },
  },

  footer: {
    services: {
      consultation: { title: "Consulta sin costo", text: "Reúnete con nuestros diseñadores para dar vida a tu idea." },
      handcrafted: { title: "Hecho a mano en Los Ángeles", text: "Cada pieza se hace a mano en nuestro estudio del centro." },
      visitStudio: { title: "Visita el estudio" },
      clientCare: { title: "Atención a clientes", text: "Nuestro equipo está listo para resolver cualquier duda que tengas." },
    },
    servicesLabel: "Nuestros servicios",
    newsletter: "Newsletter",
    newsletterText: "Suscríbete para recibir nuevas colecciones y noticias del estudio.",
    discover: "Descubre",
    clientCare: "Atención a clientes",
    shopByCollection: "Comprar por colección",
    shopByCategory: "Comprar por categoría",
    faqs: "Preguntas frecuentes",
    shipping: "Envíos",
    returns: "Devoluciones y cambios",
    repairs: "Reparaciones",
    wishlist: "Lista de deseos",
    social: "Redes sociales",
    socialLink: "Lalo Stylings en {network}",
    newTab: "(se abre en una pestaña nueva)",
    legal: "Legal",
    privacyPolicy: "Política de privacidad",
    terms: "Términos de uso",
    rights: "Lalo Stylings. Todos los derechos reservados.",
  },

  home: {
    hero: {
      title: "Una historia. Una joya. Solo tuya.",
      scroll: "Desliza",
      holiday: {
        title: "Selección de temporada",
        line: "Regalos con historia propia. Esta temporada, regala una pieza para toda la vida.",
        cta: "Ver regalos de Navidad",
      },
    },
    newArrivals: "Novedades",
    storiesTitle: "Convertimos historias en símbolos eternos",
    tiles: {
      weddingBandsAlt: "Argollas de matrimonio con diamantes apiladas sobre una rosa blanca",
      statementRingsAlt: "Manos que lucen varios anillos statement con gemas de color",
      fallbackAlt: "Anillo con diamante talla Asscher y halo, sobre tela color marfil",
      collectionAlt: "Colección {title} de Lalo Stylings",
    },
    discoverTitle: "Descubre nuestro mundo",
    stories: {
      heartsCrossing: {
        text: "Toda historia de amor comienza donde dos caminos se cruzan. Hearts Crossing celebra ese punto de encuentro, donde dos trayectos se convierten en un mismo destino.",
      },
      explore: "Explora la colección",
    },
    experience: {
      title: "La experiencia",
      subtitle: "Porque cada detalle importa cuando está hecho para ti.",
      benefits: {
        shipping: { title: "Envío asegurado", text: "Enviamos cada pieza asegurada a todo Estados Unidos." },
        returns: { title: "Devoluciones sin complicaciones", text: "Ofrecemos garantía y devoluciones sencillas para tu tranquilidad." },
        certificate: { title: "Autenticidad certificada", text: "Cada pieza está verificada e incluye su certificado de autenticidad." },
        handcrafted: { title: "Hecho a mano en EE. UU.", text: "Cada joya se elabora una a una, por artesanos expertos en Estados Unidos." },
      },
    },
    crafted: {
      title: "Un camino hecho a mano",
      text: "Cuando descubres una nueva historia de amor, ahí comienza la magia. Al escuchar sus detalles encantadores, desde cómo se conocieron hasta sus abrazos llenos de cariño, cada momento valioso se vuelve parte de su camino único. Buscamos crear una pieza, su anillo de bodas, verdaderamente única e irreemplazable. Debe reflejar su pasado y su futuro, y ser un recordatorio constante de su promesa eterna de amarse en las buenas y en las malas.",
      imageAlt: "Una mano que luce anillos de Lalo Stylings con un zafiro azul",
      cta: "Nosotros",
    },
    customCta: {
      title: "DE NUESTRAS COLECCIONES A TUS PROPIAS CREACIONES.",
      text: "Descubre diseños exclusivos o da vida a tu visión con joyería a la medida.",
      explore: "Explorar",
    },
  },

  about: {
    bannerAlt: "Un joyero engastando una piedra preciosa",
    heading: "Sobre Lalo Stylings",
    statement:
      "Creamos piezas únicas con intención. Cada una nace para contar historias, marcar momentos significativos y reflejar el alma de quien la lleva. Nuestra joyería es una forma de arte en la que la emoción, el diseño y los materiales finos se unen en perfecta armonía. Recientemente lanzamos “Ristic”, una colección inspirada en la belleza pura de la naturaleza: un homenaje a todo lo orgánico, majestuoso y eterno. En Lalo Stylings es más que joyería: creamos símbolos atemporales que hablan desde el corazón.",
    imageBannerAlt: "Dos anillos Ristic con gemas sobre una superficie de madera",
    faqTitle: "PREGUNTAS FRECUENTES",
    // Each answer is a list of paragraphs; each paragraph is a list of lines.
    faq: [
      {
        title: "PEDIDOS Y PAGOS",
        items: [
          {
            question: "¿Qué formas de pago aceptan?",
            answer: [
              [
                "LALO Stylings acepta una amplia variedad de tarjetas de crédito, entre ellas Visa, MasterCard, American Express y Discover. Para mayor comodidad, también puedes pagar con plataformas alternativas como Shop Pay o PayPal.",
              ],
            ],
          },
          {
            question: "¿Por qué se canceló mi pedido sin previo aviso?",
            answer: [
              [
                "La plataforma de LALO Stylings está preparada para identificar pedidos que podrían parecer fraudulentos. Si un pedido se cancela dentro de las primeras 48 horas sin notificación previa, normalmente se debe a una posible actividad fraudulenta. Además, LALO Stylings se reserva el derecho de cancelar un pedido en caso de errores de precio o de publicación, y te notificaremos dichas cancelaciones por correo electrónico.",
              ],
            ],
          },
        ],
      },
      {
        title: "PRODUCTO Y EMPAQUE",
        items: [
          {
            question: "¿Cuánto tiempo tarda en elaborarse su joyería? ¿Cuándo recibiré mi pedido?",
            answer: [
              [
                "Todas las piezas de LALO Stylings se elaboran a mano con meticulosidad en su estudio de Los Ángeles, California. La creación de una joya puede tardar hasta 1 semana, más un tiempo de tránsito de hasta 1 semana. Algunos estilos seleccionados pueden requerir hasta 2 semanas de elaboración, lo cual se indicará claramente en la página del producto correspondiente. [PENDIENTE CONFIRMAR CON LALO] Si necesitas tu pedido para una fecha específica, te invitamos a indicarla en la sección de comentarios al pagar, o a escribir a hello@lalostylings.com o llamar al (213) 431-3250 para preguntar por opciones de envío urgente. LALO Stylings hará todo lo posible por atender estas solicitudes.",
              ],
            ],
          },
          {
            question: "¿Puedo pedir una talla especial si no aparece como opción?",
            answer: [
              [
                "Si una talla de anillo o un largo de collar específico no está disponible como opción en lalostylings.com, te invitamos a contactarnos y enviar tu solicitud. El equipo de LALO Stylings hará su mejor esfuerzo por atenderla y te confirmará si la personalización es posible. Ten en cuenta que los servicios de talla especial o de ajuste de talla pueden tener un costo. Las piezas de la colección en oferta se venden tal como están y no pueden modificarse ni ajustarse de talla.",
              ],
            ],
          },
          {
            question: "¿Qué significa “hecho por pedido”?",
            answer: [
              [
                "El término “hecho por pedido” significa que cada joya se elabora específicamente para cada cliente. Como toda la joyería se hace a mano, estas piezas pueden requerir de 2 a 3 semanas para completarse. [PENDIENTE CONFIRMAR CON LALO] Es importante aclarar que “hecho por pedido” no implica que estas piezas sean venta final; conservas el derecho de enviar una solicitud de devolución si no estás satisfecho con tu compra. Sin embargo, aplican ciertas exclusiones: las piezas con tallas especiales, los artículos en oferta, los grabados personalizados y las piezas con letras personalizadas se consideran venta final.",
              ],
            ],
          },
          {
            question: "¿Las fotos en línea están a escala?",
            answer: [
              [
                "Las fotos que se muestran en lalostylings.com no necesariamente están a escala, aunque LALO Stylings procura representarlas lo más cerca posible de su tamaño real. Para mayor precisión, las medidas detalladas de cada pieza se incluyen en la descripción de la página del producto correspondiente. Además, la marca procura incluir fotos de estilo de vida de las piezas, para que puedas verlas puestas en una modelo. Si tienes alguna pregunta específica sobre el tamaño de una pieza, te invitamos a contactar a LALO Stylings por correo electrónico a hello@lalostylings.com o llamando al (213) 431-3250.",
              ],
            ],
          },
          {
            question: "¿Qué calidad tienen los diamantes que usan en sus piezas?",
            answer: [
              [
                "En general, los diamantes de las piezas de LALO Stylings van de G-H en color y de VS-SI1 en pureza. Esta especificación no incluye los estilos de la colección “One of a Kind”, que llevan diamantes únicos. Para conocer los detalles precisos de una pieza en particular, consulta la información de la página de cada producto.",
              ],
            ],
          },
          {
            question: "Perdí uno de mis aretes. ¿Qué puedo hacer?",
            answer: [
              [
                "Si pierdes uno de tus aretes, puedes escribir a hello@lalostylings.com o llamar al (213) 431-3250 para preguntar por un reemplazo. Si es posible elaborar el arete de reemplazo, el equipo de LALO Stylings te indicará los siguientes pasos y el costo total del reemplazo. Como las piezas se hacen a mano, algunos estilos pueden presentar ligeras variaciones de tamaño. En algunos casos, LALO Stylings podría pedirte que envíes el arete restante para asegurar que el nuevo par coincida correctamente. Ten en cuenta que LALO Stylings no cubre los gastos de envío relacionados con el servicio de reemplazo.",
              ],
            ],
          },
          {
            question: "¿Puedo intercambiar o personalizar mis joyas antiguas de LALO Stylings?",
            answer: [
              [
                "Por el momento, LALO Stylings no cuenta con un programa de intercambio y no puede rehacer ni personalizar piezas existentes de LALO Stylings.",
              ],
            ],
          },
          {
            question: "¿Pueden usar mis propias gemas en un diseño de LALO Stylings?",
            answer: [
              [
                "No, LALO Stylings no puede incorporar diamantes personales ni ninguna otra gema proporcionada por clientes en sus diseños existentes.",
              ],
            ],
          },
          {
            question: "¿Cómo empacan su joyería?",
            answer: [
              [
                "LALO Stylings te ofrece dos opciones de empaque al pagar: Empaque Premium de Marca o Empaque Básico Ecológico. El Empaque Premium de Marca incluye una bolsa de gamuza para joyería de LALO Stylings dentro de una caja con la marca LALO Stylings, envuelta en papel de seda. Si un pedido contiene varios artículos y no especificas que cada uno necesita su propia caja, LALO Stylings podrá colocar más de una pieza en una sola caja a su criterio, según el tamaño de los artículos. Para indicar cómo deben enviarse tus artículos, escribe tus instrucciones en la sección de comentarios al pagar, o comunícalas por correo electrónico a hello@lalostylings.com o llamando al (213) 431-3250. El Empaque Básico Ecológico, una alternativa minimalista, garantiza que tu joya llegue de forma segura dentro de una bolsa de LALO Stylings con papel de seda para protegerla. Esta opción está pensada para ayudar a reducir residuos, y todos sus componentes de papel son totalmente reciclables.",
              ],
            ],
          },
        ],
      },
      {
        title: "PRIVACIDAD",
        items: [
          {
            question: "¿Cuál es su política de privacidad?",
            answer: [
              [
                "LALO Stylings se compromete a no vender, compartir ni intercambiar con terceros la información que proporcionan sus clientes. Toda la información recopilada se utiliza únicamente para mejorar la experiencia de compra y para informarte por correo electrónico sobre promociones y próximas ofertas. Si prefieres no recibir estos correos, puedes darte de baja cambiando el estado de tus Notificaciones por correo electrónico. Para hacerlo, inicia sesión en tu cuenta en lalostylings.com, ve a “MY ACCOUNT”, haz clic en “Subscribe or unsubscribe from newsletters” (en Notificaciones por correo electrónico), desmarca la casilla correspondiente y luego haz clic en “UPDATE”. [PENDIENTE CONFIRMAR CON LALO]",
              ],
            ],
          },
          {
            question: "¿Mi transacción es segura?",
            answer: [
              [
                "Toda la información de los pedidos que se transmite a lalostylings.com está cifrada. LALO Stylings protege las transacciones en línea mediante tecnología Secure Sockets Layer (SSL).",
              ],
            ],
          },
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Atención a clientes",
    title: "Contáctanos",
    intro: "¿Tienes preguntas sobre una pieza, un pedido o un diseño a la medida? Escríbenos y un miembro de nuestro equipo te responderá.",
  },

  legals: {
    title: "Aviso legal y políticas",
    // Tab ids are used in links (/legals#shipping) and must not change. Each paragraph is a list of lines; **text** is bold.
    tabs: [
      {
        id: "terms",
        title: "TÉRMINOS Y CONDICIONES DE USO",
        paragraphs: [
          ["**LALO STYLINGS – TÉRMINOS Y CONDICIONES DE USO**"],
          [
            "Estos Términos y Condiciones Generales de Uso (los “Términos”) se celebran entre tú y Lalo Stylings, una sociedad constituida en California (la “Compañía”). En contraprestación por el uso y el acceso a este sitio de Internet y a los servicios de la Compañía, así como por las promesas y obligaciones aquí contenidas, y con la intención de quedar legalmente obligados, tú y la Compañía acuerdan lo siguiente:",
          ],
          [
            "Tu acceso a los Servicios de la Compañía y su uso están sujetos a estos Términos, así como a cualquier modificación que realice la Compañía y a todas las leyes y regulaciones aplicables. AL USAR LOS SERVICIOS DE LA COMPAÑÍA, ACEPTAS ESTOS TÉRMINOS Y LAS DEMÁS POLÍTICAS APLICABLES Y SE CONSIDERARÁ QUE QUEDAS OBLIGADO POR ELLOS. Si no estás de acuerdo, no uses los Servicios de la Compañía.",
          ],
          [
            "Los Servicios de la Compañía pueden ofrecer información sobre nuestras colecciones y servicios de joyería de lujo, así como la oportunidad de comprar o solicitar más información. Estos Términos no sustituyen los términos y condiciones específicos de la compra de un producto o servicio, salvo que se indique expresamente. En caso de conflicto entre estos Términos y los términos específicos de un servicio o producto, prevalecerán los términos específicos.",
          ],
          [
            "1. Cambios en los Términos",
            "Lalo Stylings se reserva el derecho de modificar estos Términos o de imponer nuevos términos y condiciones en cualquier momento y sin previo aviso. Los cambios podrán comunicarse por cualquier medio, incluida su publicación en nuestro sitio web. El uso continuo de los Servicios de la Compañía después de dicho aviso constituirá tu aceptación de los Términos modificados.",
          ],
          [
            "2. Terminación",
            "Estos Términos permanecerán vigentes hasta que la Compañía los dé por terminados. Lalo Stylings podrá cancelar el acceso en cualquier momento y sin previo aviso. Tras la terminación, ya no estarás autorizado para usar los Servicios de la Compañía, y las disposiciones relativas a propiedad intelectual, responsabilidad e indemnización seguirán vigentes.",
          ],
          [
            "3. Cumplimiento de las leyes",
            "Aceptas cumplir con todas las leyes y regulaciones aplicables. El uso de los Servicios de la Compañía solo está permitido a personas mayores de 18 años.",
          ],
          [
            "4. Contenido",
            "Todo el contenido, incluidas imágenes, textos, gráficos y otros materiales de los Servicios de la Compañía (el “Contenido”), es propiedad de Lalo Stylings o se encuentra licenciado a la Compañía. El Contenido solo puede usarse con fines personales y no comerciales. Queda estrictamente prohibida la reproducción, modificación o distribución de cualquier Contenido sin autorización por escrito.",
          ],
          [
            "AVISO Y PROCEDIMIENTO PARA PRESENTAR RECLAMACIONES POR INFRACCIÓN DE PROPIEDAD INTELECTUAL:",
            "Si consideras que se ha infringido tu propiedad intelectual, envía lo siguiente a nuestro Agente de Derechos de Autor:",
            "– Firma física o electrónica del titular de los derechos o de su representante",
            "– Descripción del material presuntamente infractor",
            "– Datos de contacto (dirección, teléfono, correo electrónico)",
            "– Declaración de que actúas de buena fe",
            "– Declaración, bajo pena de perjurio, que confirme la exactitud de la información",
          ],
          ["Correo electrónico: legal@lalostylings.com", "Dirección: 610 S. Broadway, Suite 320, Los Angeles, CA 90014", "Atención: Agente de Derechos de Autor"],
          [
            "5. Sitios de terceros vinculados",
            "Los enlaces a sitios externos se ofrecen por conveniencia. Lalo Stylings no respalda ni controla los sitios web vinculados y no es responsable de su contenido, políticas o disponibilidad.",
          ],
          [
            "6. Precios; pedidos",
            "Todos los precios se expresan en dólares estadounidenses. Aplican cargos de envío, impuestos y manejo. Los pedidos están sujetos a verificación y aceptación. La Compañía podrá rechazar o cancelar pedidos a su discreción y podrá limitar las cantidades por pedido.",
          ],
          [
            "7. Exención y limitación de responsabilidad – Sitio web y Contenido",
            "LOS SERVICIOS DE LA COMPAÑÍA Y TODO EL CONTENIDO SE PROPORCIONAN “TAL CUAL”. NO OTORGAMOS GARANTÍAS DE NINGÚN TIPO, EXPRESAS O IMPLÍCITAS, INCLUIDAS LAS DE COMERCIABILIDAD O IDONEIDAD PARA UN FIN PARTICULAR. LALO STYLINGS NO SERÁ RESPONSABLE DE NINGÚN DAÑO DERIVADO DEL USO O DE LA IMPOSIBILIDAD DE USAR LOS SERVICIOS DE LA COMPAÑÍA.",
          ],
          [
            "8. Devoluciones y exención de responsabilidad sobre productos",
            "Queremos que ames tu joya. Si no estás completamente satisfecho, puedes devolver o cambiar tu artículo dentro de los 10 días hábiles posteriores a la entrega, en su estado original. Las devoluciones después de 10 días podrán ser elegibles únicamente para crédito en tienda. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "Para devolver: escríbenos a hello@lalostylings.com para solicitar autorización. No se aceptarán devoluciones sin aprobación previa. Empaca el artículo de forma segura en su empaque original y envíalo por mensajería asegurada. El envío de la devolución corre por cuenta del cliente.",
          ],
          ["Excepciones: los artículos personalizados y los pedidos especiales no admiten devolución."],
          [
            "LALO STYLINGS RECHAZA TODA GARANTÍA, EXPRESA O IMPLÍCITA, RESPECTO DE SUS PRODUCTOS O SERVICIOS, INCLUIDAS LAS DE COMERCIABILIDAD O IDONEIDAD PARA UN FIN PARTICULAR. NUESTRA RESPONSABILIDAD NO EXCEDERÁ EL PRECIO PAGADO POR EL PRODUCTO O SERVICIO.",
          ],
          [
            "9. Indemnización",
            "Aceptas indemnizar y eximir de responsabilidad a Lalo Stylings y a sus afiliados, empleados y agentes frente a cualquier reclamación, pérdida o responsabilidad derivada de tu uso de los Servicios de la Compañía o del incumplimiento de estos Términos.",
          ],
          [
            "10. Envíos de material",
            "Salvo que se indique lo contrario, cualquier comunicación o material enviado a la Compañía se considerará no confidencial. Lalo Stylings podrá usar dichos envíos con fines de marketing o promocionales sin compensarte por ello.",
          ],
          [
            "11. Disposiciones varias",
            "Estos Términos constituyen el acuerdo íntegro entre tú y la Compañía. Si alguna disposición se considera inaplicable, se separará del resto, y las demás disposiciones seguirán vigentes.",
          ],
          [
            "La Compañía no será responsable de retrasos o incumplimientos debidos a causas fuera de su control, incluidos casos fortuitos o de fuerza mayor, guerras o interrupciones de Internet.",
          ],
          [
            "Estos Términos se rigen por las leyes del Estado de California. La jurisdicción exclusiva para cualquier controversia corresponderá a los tribunales ubicados en el Condado de Los Ángeles, California.",
          ],
          ["Gracias por elegir Lalo Stylings."],
          ["Contáctanos:", "Correo electrónico: hello@lalostylings.com", "Teléfono: (213) 431-3250"],
        ],
      },
      {
        id: "privacy",
        title: "POLÍTICA DE PRIVACIDAD",
        paragraphs: [
          [
            "LALO Stylings se compromete a no vender, compartir ni intercambiar con terceros la información que proporcionan sus clientes. Toda la información recopilada se utiliza únicamente para mejorar la experiencia de compra y para informar a los clientes por correo electrónico sobre promociones y próximas ofertas. Si prefieres no recibir estos correos, puedes darte de baja cambiando el estado de tus Notificaciones por correo electrónico.",
          ],
          [
            "Toda la información de los pedidos que se transmite a lalostylings.com está cifrada. LALO Stylings protege las transacciones en línea mediante tecnología Secure Sockets Layer (SSL).",
          ],
          ["Contáctanos:", "Correo electrónico: hello@lalostylings.com", "Teléfono: (213) 431-3250"],
          ["Esta página resume nuestros compromisos de privacidad. Estamos preparando una política de privacidad completa. [PENDIENTE CONFIRMAR CON LALO]"],
        ],
      },
      {
        id: "shipping",
        title: "ENVÍOS Y TARIFAS",
        paragraphs: [
          ["ENVÍOS Y TARIFAS"],
          [
            "Todas las piezas de Lalo Stylings se elaboran a mano con cuidado en nuestro estudio de Los Ángeles. Todos los productos se hacen por pedido y pueden tardar hasta 2 semanas en enviarse. Algunos estilos seleccionados pueden tardar hasta 3 semanas, lo cual se indicará en la página del producto. Si tu pedido incluye varios artículos, se enviarán juntos cuando todas las piezas estén listas. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "Puedes consultar el tiempo estimado de envío de cada artículo en su página de producto y de nuevo al pagar. Si necesitas tu pedido con urgencia y quieres solicitar envío express, contáctanos en hello@lalostylings.com antes de realizar tu pedido.",
          ],
          ["Ten en cuenta: ningún plazo incluye los siguientes días de cierre de Lalo Stylings por días festivos en 2025: [PENDIENTE CONFIRMAR CON LALO]"],
          [
            "– 26 de mayo (Memorial Day)",
            "– 19 de junio (Juneteenth)",
            "– 4 de julio (Día de la Independencia)",
            "– 1 de septiembre (Día del Trabajo, Labor Day)",
            "– 27 y 28 de noviembre (Día de Acción de Gracias, Thanksgiving)",
            "– 24 y 25 de diciembre (Navidad)",
          ],
          ["ENVÍOS NACIONALES"],
          [
            "Los pedidos nacionales (excepto Puerto Rico, Guam y otros territorios de EE. UU.*) se envían por FedEx o UPS Express. Los pedidos menores de $300 tienen una tarifa fija de envío de $10. Los pedidos con valor mayor a $300 (antes de impuestos y después de descuentos) califican para envío gratis. Recibirás un correo de confirmación con la información de rastreo cuando la paquetería haya recibido tu paquete. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "*Para pedidos a Puerto Rico, Guam y otros territorios de EE. UU., aplica una tarifa de envío de $45 en pedidos menores de $500. Los pedidos de $500 o más se envían gratis por DHL Express o UPS.",
          ],
          ["**Para direcciones de envío dentro de Los Ángeles, podemos usar un servicio terrestre para garantizar un tiempo de tránsito de 1 día."],
          ["POLÍTICA DE FIRMA"],
          [
            "Te recomendamos solicitar firma al momento de la entrega. Los pedidos mayores de $300 requerirán firma automáticamente. En pedidos menores de $300, puedes elegir solicitar firma sin costo adicional. Si renuncias al requisito de firma, Lalo Stylings no se hace responsable de paquetes perdidos o robados una vez que salen de nuestro estudio. Si un paquete se pierde, iniciaremos una reclamación con la paquetería. Ten en cuenta: las reclamaciones pueden tardar hasta 8 semanas en resolverse y deben iniciarse dentro de los 45 días posteriores a recibir la información de rastreo.",
          ],
          ["APARTADOS POSTALES (P.O. BOXES)"],
          ["Por el momento no podemos hacer entregas a apartados postales (P.O. Boxes)."],
          ["DIRECCIONES APO/FPO/DPO"],
          ["Lamentablemente, no podemos enviar a direcciones APO/FPO/DPO debido a restricciones de las paqueterías."],
          ["CAMBIO DE RUTA DE UN PAQUETE"],
          [
            "Si necesitas cambiar la dirección de entrega después de que se envió el pedido, contáctanos de inmediato. Los cargos por cambio de ruta que cobren FedEx o UPS correrán por cuenta del cliente.",
          ],
          ["PAQUETES DEVUELTOS"],
          [
            "Si un paquete regresa a Lalo Stylings porque no pudo entregarse, el cliente es responsable de los gastos de reenvío. Si ya no desea el artículo y no es de venta final, se emitirá un reembolso descontando el costo de envío original y un cargo de $17 de la paquetería por “devolución al remitente”.",
          ],
          ["ENVÍO AL DÍA SIGUIENTE"],
          [
            "No compres envío al día siguiente sin confirmación previa de nuestro equipo. Para solicitar este servicio, contáctanos en hello@lalostylings.com para confirmar la disponibilidad.",
          ],
        ],
      },
      {
        id: "repairs",
        title: "REPARACIONES",
        paragraphs: [
          [
            "Cada una de nuestras joyas está hecha a mano y pasa por un riguroso proceso de control de calidad antes de enviártela. Si consideras que tu pieza llegó dañada o defectuosa, envía tu solicitud de reparación a hello@lalostylings.com Un miembro del equipo de Lalo Stylings te contactará en un plazo de 1 a 2 días hábiles con un número de autorización de reparación.",
          ],
          [
            "Revisa tu pedido en cuanto lo recibas. Cualquier problema con joyería dañada o defectuosa debe reportarse dentro de los 5 días hábiles posteriores a la recepción. Una vez aprobado, con gusto corregiremos cualquier problema y te devolveremos el o los artículos.",
          ],
        ],
      },
      {
        id: "returns",
        title: "DEVOLUCIONES Y CAMBIOS",
        paragraphs: [
          ["**DEVOLUCIONES Y CAMBIOS**"],
          [
            "Envía tu solicitud de devolución o cambio por correo electrónico a hello@lalostylings.com Un miembro del equipo de Lalo Stylings te responderá en un plazo de 1 a 2 días hábiles. Incluye tu número de pedido original y tus datos de contacto (nombre, correo electrónico, número de teléfono).",
          ],
          ["**INFORMACIÓN IMPORTANTE**"],
          [
            "No se aceptarán devoluciones ni cambios sin una autorización de devolución previa. Lalo Stylings NO cubre el envío de devoluciones ni de cambios.",
          ],
          [
            "Para estilos de Lalo Stylings comprados en otro distribuidor, contacta directamente a ese distribuidor. Estas piezas no son elegibles para devolución ni cambio a través de nuestro sitio web.",
          ],
          [
            "ARTÍCULOS DE VENTA FINAL – Los estilos a la medida y personalizados, los artículos marcados en oferta y los pedidos especiales no admiten devolución ni cambio. Esto incluye tallas especiales, grabados personalizados y piezas con letras personalizadas, así como colecciones especiales. Si algún otro producto no admite devolución, se indicará en la descripción de la página del artículo.",
          ],
          ["**POLÍTICA DE DEVOLUCIONES**"],
          [
            "No somos responsables de artículos perdidos o robados ni de daños por uso y desgaste. Si crees que tu artículo puede estar defectuoso, consulta nuestra política aquí. La solicitud de devolución debe enviarse dentro de los 10 días hábiles posteriores a la fecha de entrega de tu pedido, y la pieza debe devolverse nueva, sin usar y en condiciones de venta. Las solicitudes de devolución recibidas después de este plazo de 10 días son elegibles únicamente para crédito en tienda, hasta 30 días después de la fecha de entrega. Tu devolución debe ser aprobada por un miembro del equipo antes de enviarla. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "Lalo Stylings no cubre el envío de devoluciones. Si lo solicitas, podemos proporcionarte una guía de devolución, y los gastos de envío se descontarán del monto a reembolsar. Ya sea que te proporcionemos la guía o uses la tuya, la devolución debe estar en camino dentro de los 7 días posteriores a la aprobación. Cualquier devolución enviada fuera de este plazo estará sujeta a un cargo de reposición del 15%. Una vez que tu devolución llegue a nuestro estudio, espera hasta 3 días hábiles para que se reciba y se procese. Una vez procesada, se acreditará a tu forma de pago original únicamente el importe de la mercancía. Los gastos de envío originales no son reembolsables. Los fondos pueden tardar hasta 10 días hábiles en reflejarse en tu cuenta.",
          ],
          [
            "Lalo Stylings se reserva el derecho de limitar devoluciones y cambios si un cliente muestra cualquier actividad considerada fraudulenta o abusiva respecto de nuestra política de devoluciones.",
          ],
          ["**POLÍTICA DE CAMBIOS**"],
          [
            "Lalo Stylings acepta artículos para cambio hasta 30 días después de la fecha de entrega. El artículo original debe devolverse nuevo, sin usar y en condiciones de venta para poder procesar el cambio. Lalo Stylings no cubre el envío de devoluciones. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "Una vez procesada la devolución de tu pedido original, te enviaremos por correo electrónico una tarjeta de regalo digital por el monto del precio de compra original de la o las piezas. La tarjeta de regalo no caduca y puede usarse en cualquier artículo de lalostylings.com hasta agotar el saldo.",
          ],
          ["**POLÍTICA DE DEVOLUCIÓN DE REGALOS**"],
          [
            "Los artículos elegibles recibidos como regalo y comprados originalmente en lalostylings.com pueden devolverse y se procesan como cambios. Esto excluye todos los artículos señalados en la sección de venta final anterior. Una vez procesada la devolución de tu regalo, te enviaremos por correo electrónico una tarjeta de regalo digital por el monto del precio de compra original de la o las piezas. La tarjeta de regalo no caduca y puede usarse en cualquier artículo de lalostylings.com hasta agotar el saldo. Lalo Stylings no cubre el envío de devoluciones.",
          ],
          ["**POLÍTICA DE CANCELACIÓN**"],
          [
            "Lalo Stylings solo acepta cancelaciones de pedidos dentro de las 48 horas posteriores a su realización. Si necesitas cancelar un pedido, escríbenos lo antes posible a hello@lalostylings.com para procesar tu cancelación. Las cancelaciones solicitadas después de 48 horas pueden estar sujetas a un cargo de reposición del 15% si ya comenzamos a trabajar en la o las piezas.",
          ],
        ],
      },
    ],
  },

  customJewelry: {
    nav: {
      label: "Secciones",
      whatWeCreate: "Qué creamos",
      process: "El proceso",
      whyUs: "Por qué nosotros",
      ourWork: "Nuestro trabajo",
      shop: "Tienda",
    },
    startMyDesign: "Comenzar mi diseño",
    hero: {
      eyebrow: "Desde 1995 · Consulta gratuita",
      title: "ALTA JOYERÍA A LA MEDIDA HECHA A MANO EN LOS ÁNGELES",
      text: "Tu visión es el comienzo de una obra maestra. Guiados por nuestros maestros artesanos, transformaremos tu idea, de un simple boceto a una pieza atemporal que solo será tuya. Creemos juntos la joya que cuente tu historia.",
      cta: "Comenzar mi diseño · Consulta gratuita",
    },
    trust: {
      label: "Por qué confían en nosotros",
      items: [
        { value: "31", label: "Años de oficio" },
        { value: "GIA", label: "Diamantes certificados" },
        { value: "2 a 4 semanas", label: "Entrega promedio [PENDIENTE CONFIRMAR CON LALO]" },
        { value: "Consulta gratuita", label: "" },
      ],
    },
    create: {
      eyebrow: "Qué creamos",
      title: "¿QUÉ PODEMOS CREAR JUNTOS?",
      intro: "Anillos de compromiso a la medida, diseños personalizados, regalos finos y renovación de joyas familiares, todo hecho a mano en nuestro estudio de Los Ángeles.",
      items: [
        {
          title: "Diseño de joyería personalizada",
          text: "Empieza desde cero. Te guiamos en el modelado 3D y la selección de piedras hasta que el diseño en pantalla sea el que tienes en mente.",
          alt: "Una pulsera de eslabones personalizada que combina eslabones de oro pulido y pavé de diamantes con un diamante redondo central, presentada en un estuche de terciopelo verde",
        },
        {
          title: "Anillos de compromiso y de boda",
          text: "La pieza que llevará todos los días por el resto de su vida. Diamantes con certificado GIA y gemas de origen ético, engastados a mano.",
          alt: "Una mano que luce un anillo de compromiso a la medida con diamante talla princesa, aro de pavé y argolla de matrimonio de diamantes a juego",
        },
        {
          title: "Recrea una joya familiar",
          text: "Ese anillo en el cajón que nadie usa. Volvemos a engastar las piedras y transformamos el oro antiguo en algo que de verdad querrá ponerse.",
          alt: "Un joyero de Lalo Stylings modelando un anillo en software CAD 3D y dibujándolo a mano mientras recrea una pieza",
        },
        {
          title: "Pulseras y regalos finos",
          text: "Pulseras y collares personalizados para los momentos importantes que merecen más que una tarjeta de regalo.",
          alt: "Una pulsera tenis de diamantes en oro puesta en la muñeca, reflejando la luz del sol",
        },
      ],
    },
    story: {
      eyebrow: "Nuestra historia",
      title: "TRES DÉCADAS EN EL BANCO DE TRABAJO",
      paragraphs: [
        "Nuestro fundador no empezó en una fábrica. Empezó en un pequeño taller tradicional, aprendiendo un arte que toma décadas dominar y que no se puede automatizar.",
        "Treinta y un años después, cada pieza que sale de nuestro estudio sigue siendo fundida, engastada y pulida a mano. No somos solo joyeros. Somos artesanos, narradores y guardianes de un oficio que se ha transmitido por generaciones.",
        "Cuando eliges Lalo Stylings, no compras un objeto bello. Lo mandas a hacer.",
      ],
      alt: "Maestro joyero con lupa, elaborando a mano un anillo de oro a la medida en el banco de trabajo del taller de Lalo Stylings en Los Ángeles",
    },
    process: {
      eyebrow: "El proceso",
      title: "CÓMO FUNCIONA",
      intro: "Cuatro pasos. Sin sorpresas y sin compromiso hasta que apruebes el diseño.",
      steps: [
        {
          title: "Comparte tu visión",
          text: "Un boceto, una foto o solo una sensación. Tráenos lo que tengas. Tu primera consulta es gratuita y sin compromiso de continuar.",
        },
        {
          title: "Perfecciona el diseño",
          text: "Convertimos tu idea en un modelo 3D fotorrealista y lo afinamos juntos: la piedra, el engaste, el metal, tantas veces como lo necesites. No se elabora nada, ni te comprometes, hasta que lo apruebes.",
        },
        {
          title: "Elaboramos tu pieza",
          text: "En cuanto la apruebes, tu pieza se funde, se engasta y se pule a mano en nuestro taller de Los Ángeles, y te mantenemos al tanto mientras cobra vida.",
        },
        {
          title: "Llega tu obra maestra",
          text: "Entregada lista para el momento: empacada, asegurada y cuidada mucho después de que te la lleves a casa. La mayoría de las piezas están listas entre dos y cuatro semanas después de aprobar el diseño. [PENDIENTE CONFIRMAR CON LALO]",
        },
      ],
    },
    whyUs: {
      eyebrow: "Por qué somos diferentes",
      title: "POR QUÉ NUESTROS ANILLOS NO SON COMO LOS DEL CENTRO COMERCIAL",
      intro:
        "La mayoría de los anillos de compromiso pasan por cuatro manos antes de llegar a ti: diseñador, fabricante, distribuidor y tienda. Cada uno agrega su margen. Nosotros somos el taller. Hablas directamente con las personas que tallan, engastan y pulen tu anillo.",
      storeTitle: "UNA JOYERÍA TRADICIONAL",
      store: [
        "Eliges entre lo que hay en la vitrina",
        "Producción en serie, fundida por lotes",
        "Margen de tienda en cada piedra",
        "Un vendedor, no un joyero",
        "Idéntico a miles de otros",
      ],
      us: [
        "Diseñado desde cero en torno a tu idea",
        "Hecho a mano, uno a la vez",
        "Directo del taller, sin intermediarios",
        "Hablas con el maestro joyero",
        "Solo tuyo. Literalmente único en el mundo",
      ],
    },
    stories: {
      eyebrow: "Historias de clientes",
      title: "LOS ANILLOS DETRÁS DE LAS HISTORIAS",
      intro: "Cada pieza que creamos comienza con alguien que intenta decir algo que no podía expresar con palabras.",
      items: [
        {
          title: "Alejandro y Andrea, un diamante azul que apareció una sola vez",
          text: "Alejandro y Andrea no querían un anillo que existiera en ningún otro lugar. Durante varias sesiones buscamos hasta encontrarlo: un raro diamante azul, profundo y luminoso, de esas piedras que aparecen una vez y nunca más. Sus argollas de matrimonio se construyeron en torno a él.",
          alt: "Una mano que luce un anillo solitario a la medida con zafiro oval color verde azulado en un aro de oro",
        },
        {
          title: "Mariana y Diego, una esmeralda que cruzó tres generaciones",
          text: "Diego llegó al estudio con un broche art déco que perteneció a la abuela de Mariana. El engaste original ya no tenía arreglo, pero en su centro había una esmeralda colombiana de un verde tan vivo que nos detuvo. Liberamos la piedra y reconstruimos todo a su alrededor: un engaste moderno y minimalista que dejó que la esmeralda llevara toda la pieza, y que se parecía a Mariana.",
          alt: "Una pareja tomada de la mano, la futura novia lleva un anillo de compromiso a la medida con halo de diamantes, en blanco y negro",
        },
        {
          title: "Lucía y Tomás, la belleza de lo imperfecto",
          text: "No querían las clásicas argollas pulidas. Querían algo crudo, orgánico, una pieza que se sintiera con historia desde el primer día. Trabajamos en oro blanco pero sin el baño de rodio, dejando expuesto el tono cálido y natural del metal, y luego esparcimos diamantes negros por la superficie sin ningún patrón.",
          alt: "Una propuesta de matrimonio a la orilla de un lago, un hombre de rodillas presentando el estuche del anillo de compromiso",
        },
      ],
    },
    gallery: {
      eyebrow: "Nuestro trabajo",
      title: "CREACIONES QUE CUENTAN UNA HISTORIA",
      intro:
        "Creemos que la joyería a la medida debe ser tan única como la persona que la lleva. Cada pieza hecha a mano de esta galería es prueba de ello: una historia de amor, de celebración o de expresión personal, hecha realidad gracias a la maestría artesanal de nuestro estudio en Los Ángeles. Esto es más que joyería; es un legado en construcción.",
      alts: [
        "Anillos de compromiso con diamantes hechos a mano a la medida en nuestro estudio de Los Ángeles, sobre claveles blancos",
        "Anillos de compromiso y argollas de matrimonio de oro blanco con diamantes, hechos a mano a la medida en nuestro estudio de Los Ángeles",
        "Anillo de oro amarillo con gemas verdes, hecho a mano a la medida en nuestro estudio de Los Ángeles",
        "Anillo toi et moi con un diamante talla pera y una gema verde talla esmeralda, hecho a mano a la medida en nuestro estudio de Los Ángeles",
        "Aretes colgantes de oro con gemas azules, verdes y rosas, hechos a mano a la medida en nuestro estudio de Los Ángeles",
        "Anillos de oro con zafiros y una argolla texturizada con diamantes, hechos a mano a la medida en nuestro estudio de Los Ángeles",
        "Collar de oro con una variedad de gemas multicolores, hecho a mano a la medida en nuestro estudio de Los Ángeles",
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "ANTES DE QUE PREGUNTES",
      items: [
        {
          q: "¿Cuánto cuesta un anillo a la medida?",
          a: "Depende por completo de la piedra y del diseño, por eso no publicamos precios. Sería como cotizar un traje sin tomar medidas. Lo que sí te podemos decir es esto: como somos el taller, no pagas el margen de una tienda. El mismo presupuesto que compra un anillo en una joyería tradicional compra aquí una piedra notablemente mejor. Dinos tu rango y te mostraremos exactamente lo que es posible dentro de él, sin compromiso.",
        },
        {
          q: "¿Cuánto tiempo tarda?",
          a: "La mayoría de las piezas están listas entre dos y cuatro semanas desde que apruebas el diseño. [PENDIENTE CONFIRMAR CON LALO] Si tienes una fecha en mente, una propuesta o un aniversario, avísanos con tiempo y trabajaremos con ese calendario.",
        },
        {
          q: "¿Y si no me gusta el diseño?",
          a: "Nunca llegas a ese punto. Antes de elaborar nada, ves un modelo 3D fotorrealista de tu pieza y lo ajustamos tantas veces como sea necesario: la piedra, el engaste, el metal, las proporciones. No se elabora nada, ni te comprometes, hasta que apruebes ese diseño.",
        },
        {
          q: "No sé nada de diamantes. ¿Es un problema?",
          a: "Para nada. La mayoría de nuestros clientes llegan exactamente igual, y para eso es la consulta. Te explicaremos el corte, la pureza y el color en palabras sencillas y, más importante aún, cuáles de esas cosas realmente se ven a simple vista y cuáles solo elevan el precio. Tomarás la decisión sabiendo exactamente lo que compras.",
        },
        {
          q: "¿Pueden trabajar con una piedra o un anillo que ya tengo?",
          a: "Sí, y es uno de nuestros trabajos favoritos. Podemos reutilizar piedras de una pieza heredada, fundir oro antiguo o crear algo completamente nuevo en torno a un elemento que ya significa algo para ti. Algunas de las piezas de las que más orgullosos estamos empezaron guardadas en un cajón.",
        },
        {
          q: "¿Tengo que ir al estudio?",
          a: "No es necesario. Podemos llevar todo el proceso por videollamada y mensajes, y enviamos asegurado a todo Estados Unidos. Dicho eso, si estás en Los Ángeles, eres bienvenido a visitar el taller. Ver dónde y cómo se hace tu pieza cambia por completo la experiencia.",
        },
      ],
    },
    finalCta: {
      title: "DE NUESTRAS COLECCIONES A TUS PROPIAS CREACIONES.",
      text: "Descubre diseños exclusivos o da vida a tu visión con joyería a la medida.",
      cta: "Agenda una consulta gratuita",
    },
    footer: {
      tagline: "Alta joyería hecha a mano, por pedido, en el centro de Los Ángeles.",
      studio: "ESTUDIO",
      follow: "SÍGUENOS",
      explore: "EXPLORA",
      shop: "Tienda",
      giftGuides: "Guías de regalo",
      about: "Nosotros",
      bottom: "© 2026 Lalo Stylings · Política de privacidad · Designed by SCNDAL",
    },
  },

  quote: {
    dialogLabel: "Comenzar mi diseño",
    doneTitle: "Tu proyecto está en camino",
    doneText:
      "Gracias. Uno de nuestros maestros joyeros ya está revisando tu idea. Te responderemos en menos de 24 horas con las primeras ideas para tu pieza y respuestas a cualquier duda que tengas. Sin compromiso, sin presión. Solo el comienzo de algo hecho únicamente para ti.",
    doneNote: "Revisa tu bandeja de entrada y, por si acaso, también tu carpeta de spam.",
    step: "Paso {n} de {total}",
    occasionTitle: "¿Qué te trae por aquí?",
    occasionText: "Cuéntanos qué inspiró tu pieza.",
    occasions: {
      Engagement: { label: "Compromiso", hint: "Anillo de propuesta" },
      Wedding: { label: "Boda", hint: "Argollas y anillos" },
      Anniversary: { label: "Aniversario", hint: "Un logro en el amor" },
      Birthday: { label: "Cumpleaños", hint: "Un regalo significativo" },
      Quinceañera: { label: "Quinceañera", hint: "Su gran momento" },
      Graduation: { label: "Graduación", hint: "Un logro que perdura" },
      "Just for me": { label: "Solo para mí", hint: "Colección personal" },
      "Corporate gifts": { label: "Regalos corporativos", hint: "Tu logotipo" },
      Other: { label: "Otro", hint: "Cuéntanos más" },
    },
    pieceTitle: "¿Qué estás buscando?",
    pieces: {
      Ring: "Anillo",
      "Engagement ring": "Anillo de compromiso",
      "Wedding band": "Argolla de matrimonio",
      Bracelet: "Pulsera",
      "Necklace or pendant": "Collar o dije",
      Earrings: "Aretes",
      "Not sure yet": "Aún no estoy seguro",
    },
    visionTitle: "Cuéntanos sobre tu visión",
    visionPlaceholder: "Describe tu idea: la ocasión, el estilo, cualquier detalle que te inspire...",
    contactTitle: "¿Dónde podemos contactarte?",
    contactText: "Uno de nuestros maestros joyeros te responderá en menos de 24 horas. Consulta gratuita, sin compromiso.",
    back: "← Atrás",
    continue: "Continuar →",
    submit: "Enviar mi proyecto",
  },

  thankYou: {
    navLabel: "Joyería a la medida",
    nav: { whatWeCreate: "Qué creamos", process: "El proceso", story: "Nuestra historia", creations: "Nuestras creaciones" },
    startProject: "INICIA TU PROYECTO",
    title: "TU VISIÓN ESTÁ EN BUENAS MANOS",
    text: "Recibimos tu solicitud y estamos ansiosos por dar vida a tu historia.",
    returnHome: "VOLVER AL INICIO",
    nextTitle: "¿Qué sigue?",
    steps: [
      {
        title: "1. Revisamos tu solicitud",
        text: "Nuestro equipo revisa con cuidado cada detalle que compartiste para asignarte al artesano ideal.",
        alt: "Un joyero revisando el diseño de un anillo a la medida",
      },
      {
        title: "2. Un experto te contacta",
        text: "En menos de 24 horas, uno de nuestros maestros joyeros te contactará directamente para agendar tu consulta sin costo.",
        alt: "Un maestro joyero en una llamada con un cliente",
      },
      {
        title: "3. Comenzamos a crear juntos",
        text: "Desde tu primer boceto hasta la pieza final, tu visión se convierte en una obra maestra.",
        alt: "Un anillo a la medida elaborándose a mano en el banco de trabajo",
      },
    ],
  },

  social: {
    title: "PIEZAS MÁS RECIENTES",
    follow: "Síguenos",
    website: "Sitio web",
  },

  notFound: {
    title: "Página no encontrada",
    text: "La página que buscas se movió o ya no existe.",
  },


  welcome: {
    dialogLabel: "Oferta de bienvenida",
    eyebrow: "TE DAMOS LA BIENVENIDA A LALO STYLINGS",
    title: "Un regalo de nosotros para ti",
    text: "Únete a nuestra lista y disfruta 10% de descuento en tu primera compra. Descubre antes que nadie nuestras nuevas piezas y eventos privados.",
    emailLabel: "Correo electrónico",
    placeholder: "Escribe tu correo electrónico",
    submit: "Obtén 10% de descuento",
    submitting: "Un momento…",
    legal:
      "Al suscribirte, aceptas recibir correos de marketing de Lalo Stylings. Puedes darte de baja cuando quieras. Un uso por cliente. No aplica en joyería a la medida.",
    noThanks: "No, gracias",
    successTitle: "Ya eres parte de la familia",
    codeLabel: "Tu código",
    copy: "Copiar código",
    copied: "Copiado",
    sent: "También te lo enviamos por correo.",
    startShopping: "Comenzar a comprar",
    email: {
      subject: "Tu regalo de bienvenida: 10% de descuento en Lalo Stylings",
      preheader: "Aquí está tu código con 10% de descuento en tu primera compra.",
      title: "Un regalo de nosotros para ti",
      text: "Gracias por unirte a Lalo Stylings. Disfruta 10% de descuento en tu primera compra con este código:",
      cta: "Comprar ahora",
      terms: "Un uso por cliente. No aplica en joyería a la medida.",
      studio: "Nuestro estudio",
    },
  },
  error: {
    title: "Volvemos enseguida",
    text: "Esta página no pudo cargarse en este momento. Inténtalo de nuevo en un momento o llámanos al (213) 431-3250.",
    retry: "Intentar de nuevo",
  },
};
