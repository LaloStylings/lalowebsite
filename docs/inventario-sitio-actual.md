# Inventario del sitio actual — lalostylings.com

> **Qué es este documento:** la especificación del sitio actual (WordPress + Elementor + WooCommerce, tema JupiterX) para reconstruirlo en Next.js con la misma estructura y un diseño renovado.
>
> **Cómo se levantó:** auditoría del 3 de diciembre de 2026 con Chrome headless, en escritorio (1440 × 900) y en móvil (390 × 844, iPhone). Todos los valores de color, tipografía y tamaño son **estilos computados** del navegador. También se revisaron tableta (768 y 900 px), los popups (abiertos con clic) y el contenido oculto de acordeones y pestañas. No se descargó ninguna imagen y no se envió ningún formulario.
>
> **Convenciones:**
> - El texto entre comillas es **literal** del sitio, con sus errores, mayúsculas y signos tal como aparecen. Cuando un texto se muestra en mayúsculas por CSS pero está escrito en minúsculas, se indica como «se muestra en mayúsculas».
> - Los porcentajes de padding (p. ej. 57.6 px = 4 % de 1440) son la forma en que Elementor define los espaciados; se dan en px a 1440 px de ancho.
> - Breakpoints de Elementor: escritorio > 1024 px, tableta ≤ 1024 px, móvil ≤ 767 px.

---

## Índice

1. [Mapa del sitio](#1-mapa-del-sitio)
2. [Header y menú](#2-header-y-menú)
3. [Footer](#3-footer)
4. [Páginas y secciones](#4-páginas-y-secciones)
5. [Formularios y popups](#5-formularios-y-popups)
6. [Plantillas de tienda](#6-plantillas-de-tienda)
7. [FAQ completa](#7-faq-completa)
8. [Sistema visual](#8-sistema-visual)
9. [Problemas encontrados](#9-problemas-encontrados)
10. [Anexo A — Textos legales literales](#anexo-a--textos-legales-literales)
11. [Anexo B — Catálogo de productos](#anexo-b--catálogo-de-productos)

---

## 1. Mapa del sitio

Fuentes: `sitemap_index.xml`, que lista 4 sitemaps (page, product, product_brand y product_cat), más las URLs que se pidió revisar aparte. **Ninguna página de WordPress tiene `meta description`**: el campo está vacío en todas. En la tabla se incluye la `og:description` cuando existe, porque es lo que muestran las redes sociales (WordPress la genera con el inicio del contenido).

### 1.1 Páginas

| URL | Estado | `<title>` | Meta description | og:description (auto) | Indexación |
|---|---|---|---|---|---|
| `/` | 200 | Lalo Stylings - Lalo Stylings | — | "New Ristic Collection Each ring in this exquisite selection has been crafted with the love that binds and the paths that intersect to find a shared destiny. SHOP BY COLLECTION One Story. One Jewel. Uniquely Yours. Explore Now New Ristic Collection Each ring in this exquisite selection has been crafted with the love that binds […]" | index |
| `/about/` | 200 | About - Lalo Stylings | — | "We craft one-of-a-kind pieces with intention — Each created to tell stories, mark meaningful moments and reflect the soul of the wearer. Our jewelry is a form of art where emotion, design, and fine materials come together in perfect harmony. We recently launched “Ristic”, a collection inspired by the raw beauty of nature—a tribute to […]" (og:image: `whitelalo-logo.png`) | index |
| `/about/#faqs` | ancla válida | — | — | — | — |
| `/legals/` | 200 | Legals - Lalo Stylings | — | "Legal & Policies TERMS AND CONDITIONS OF USE SHIPPING & RATES REPAIRS RETURNS & EXCHANGES TERMS AND CONDITIONS OF USE LALO STYLINGS – TERMS AND CONDITIONS OF USE These General Terms and Conditions of Use (“Terms”) are entered into by and between you and Lalo Stylings, a California corporation (“Company”). In consideration of your use […]" | index |
| `/legals/#shipping`, `#Returns`, `#privacy`, `#repairs` | **las anclas no existen** | — | — | — | Siempre abren la página arriba, en la pestaña "TERMS AND CONDITIONS OF USE" (ver §9) |
| `/shop/` | 200 | Shop All Jewelry - Lalo Stylings | — | (vacía) | index |
| `/new-arrivals/` | 200 | New Arrivals - Lalo Stylings | — | "Home Filter By: Shape Select gesmtone-filter Alexandrite Amethyst Aquamarine Citrine Diamond Mystic Topaz Peridot Pink Tourmaline Yellow Berry Material Select material-filter Platinum Rose Gold 14K Rose Gold 18k White Gold 14k White Gold 18k Yellow Gold 14k Yellow Gold 18k Gemstone Select Shape Oval Cut Pear Cut Round Cut Remove filters Sort…Price: Low to HighPrice: […]" | index |
| `/sale/` | 200 | Sale - Lalo Stylings | — | "Sale Jewelry Home Remove filters Sort…Price: Low to HighPrice: High to LowBy date from lowest to highestBy date from highest to lowest" | index |
| `/wishlist/` | 200 | Wishlist - Lalo Stylings | — | "My wishlist Product name Unit price Stock status No products added to the wishlist" | index |
| `/cart/` | 200 | Cart - Lalo Stylings | — | (texto de un carrito de prueba: "Alhena … $11,775.00 …") og:image `2025/01/L1308.jpg` | noindex |
| `/checkout/` | **302 → `/cart/`** (con el carrito vacío) | — | — | — | — |
| `/login-register/` | 200 | Login / Register - Lalo Stylings | — | "Login Now Login Signup Email or Username Password Remember me Forgot password? Sign in This element is hidden for logged-in users and visible only to logged-out users and also administrator for demo purposes. Email Full Name Password Confirm password Register This element is hidden for logged-in users and visible only to logged-out users and also […]" | index |
| `/my-account/` | 200 | My account - Lalo Stylings | — | (igual que la anterior, con "Create an Account") | noindex |
| `/m/` | 200 | Social - Lalo Stylings | — | "Newest Pieces" | index |
| `/thankyoupage/` | 200 | ThankyouPage - Lalo Stylings | — | "Start Your Project Your Vision Is In Good Hands We’ve received your request and can’t wait to bring your story to life. Return to Homepage ¿What Happens Next? 1. We Review Your Request Our team carefully reviews every detail you shared to match you with the right artisan. 2. An Expert Reaches Out Within 24 […]" | index |
| `/custom-jewelry/` | **301 → `https://mkt.lalostylings.com/`** | (destino) Custom Fine Jewelry Handcrafted in Los Angeles \| Lalo Stylings | (destino) "Custom engagement rings, bespoke designs and heirloom redesigns, handcrafted by master jewelers in our Los Angeles studio. Free consultation, no obligation. 31 years of craftsmanship." | igual que la meta; og:image `https://mkt.lalostylings.com/hero-poster.jpg` | index |

> `mkt.lalostylings.com` **no es WordPress**: es una landing aparte, hecha en Next.js (Turbopack, CSS Modules), con Google Tag Manager y Google Ads. Se documenta en §4.15 porque es el destino de "Custom Jewelry".

### 1.2 Archivos de tienda (categorías y marcas)

Todos usan la misma plantilla de archivo (§6.1). No tienen meta description ni og:description.

| URL | Estado | `<title>` | En sitemap | Productos mostrados |
|---|---|---|---|---|
| `/product-category/new-arrivals/` | 200 | New Arrivals Archives - Lalo Stylings | sí | 18 |
| `/product-category/traditional/` | 200 | Traditional Archives - Lalo Stylings | sí | 2 (Caerter, Lucerna) |
| `/product-category/statement-rings/` | 200 | Statement Rings Archives - Lalo Stylings | no | **0** ("Sorry, nothing to see here...") |
| `/product-category/bands/` | 200 | Bands Archives - Lalo Stylings | no | **0** |
| `/brand/ristic/` | 200 | Ristic Archives - Lalo Stylings | sí | 1 (Mizar) |
| `/brand/hearts-crossing/` | 200 | Hearts Crossing Archives - Lalo Stylings | no | **0** |

### 1.3 Productos

El sitemap lista 22 fichas de producto, todas con estado 200 y título `{Nombre} - Lalo Stylings`, sin meta description. La lista completa está en el [Anexo B](#anexo-b--catálogo-de-productos). Tres slugs no corresponden al nombre: `/product/2/` (Roseus Fulgor), `/product/3/` (Duopirum) y `/product/no-title/` (Trili).

---

## 2. Header y menú

El sitio tiene **dos headers distintos**:

- **Header principal:** visible al cargar la página, en todos los tamaños.
- **Header sticky:** aparece fijo arriba al hacer scroll. Es el único que tiene menú hamburguesa en móvil.

### 2.1 Header principal — escritorio

Ocupa dos franjas a todo el ancho, ambas con fondo blanco y una línea inferior de 1 px `#E3E3E3`.

**Franja 1** (74 px de alto, padding 14 / 29 px). Tiene tres columnas de 456 px:
- Izquierda: vacía.
- Centro: logo negro "LALŌ Stylings", 100 × 44 px, que enlaza a `https://lalostylings.com/`. Imagen: `https://lalostylings.com/wp-content/uploads/2025/01/laogsstlyings-1024x449.png`, proporción 2.28:1.
- Derecha (alineada a la derecha, con 20 px de separación):
  - Ícono de persona + "LOGIN / REGISTER" → `https://lalostylings.com/my-account/`. Helvetica 400, 16 px en el contenedor y unos 12 px visibles, en mayúsculas y en tono oscuro. Al pasar el cursor cambia a `#A18C79`.
  - Ícono de corazón (wishlist), sin texto, de 20 px y color `#10271E` → `https://lalostylings.com/wishlist/`.
  - Ícono de bolsa (mini-carrito) con un círculo rojo `#D9534F` de 16 px que muestra la cantidad ("0") en blanco a 10 px. Al hacer clic abre un panel con el texto "No products in the cart.".

**Franja 2** (45 px de alto). Menú horizontal centrado, de 728 px de ancho. Los ítems van en Helvetica 400 12 px, mayúsculas, negros, con unos 40 px de separación:

| Ítem (literal) | Link |
|---|---|
| New Arrivals | `https://lalostylings.com/product-category/new-arrivals/` |
| Collections | `#` (solo abre el submenú) |
| ↳ Hearts Crossing | `https://lalostylings.com/brand/hearts-crossing/` |
| ↳ Ristic | `https://lalostylings.com/brand/ristic/` |
| Statement Rings | `https://lalostylings.com/product-category/statement-rings/` |
| Custom Jewelry | `https://mkt.lalostylings.com/` (abre en pestaña nueva, `target=_blank`) |
| Traditional | `https://lalostylings.com/product-category/traditional/` |
| Bands | `https://lalostylings.com/product-category/bands/` |

El submenú "Collections" se abre al pasar el cursor: fondo blanco, sin sombra ni borde, padding 8 px. Sus ítems van en Helvetica 14 px, sin mayúsculas, color `#10271E` y padding 10 / 20 px.

### 2.2 Header sticky (al hacer scroll) — escritorio

Fijo arriba, 75 px de alto, fondo blanco, sin sombra, padding 14 / 29 px. Contiene una sola fila:
- Logo negro de 90 px a la izquierda → `https://lalostylings.com` (sin barra final).
- Al centro, el mismo menú en **Libre Franklin 400 14 px, sin mayúsculas**, color `#10271E` ("New Arrivals", "Collections", …).
- A la derecha, separados por una línea vertical: "Login / Register" (Libre Franklin 12 px) → `https://lalostylings.com/login-register/` (**destino distinto al del header principal**), el ícono de wishlist y el ícono de carrito con total "$0.00" y contador.

### 2.3 Header — tableta y móvil

- **Al cargar la página no hay menú.** El header principal oculta la franja del menú en ≤ 1024 px. En móvil la franja 1 se acomoda en dos filas (124 px de alto, padding 16 px): el logo a la izquierda y, debajo, "LOGIN / REGISTER", el corazón y la bolsa alineados a la derecha.
- **Al hacer scroll** aparece el header sticky (122 px en móvil, padding 4 / 16 px). Lleva el logo de 90 px, un botón hamburguesa, "Login / Register", el ícono de wishlist y el carrito.
- **Panel del menú móvil** (se abre desde la hamburguesa del sticky): ocupa toda la pantalla (390 × 844), es fijo y tiene fondo `rgba(0,0,0,0.94)`. Muestra los mismos 6 ítems centrados, en sistema 400 16 px, blancos y con padding 8 / 32 px. "Collections" tiene un submenú plegado con "Hearts Crossing" y "Ristic". Para cerrar hay una "×" arriba a la derecha.

---

## 3. Footer

Fondo `#10271E` (verde muy oscuro) en las tres franjas.

### 3.1 Franja 1 — Suscripción

Padding 58 / 86 / 29 px; fila con `space-between`.
- **Izquierda** (760 px, con una línea inferior de 1 px `#F5F1EE`):
  - "SUBSCRIBE NOW": Manrope 300, 40 px (20 px en móvil), color `#F5F1EE`.
  - Formulario de una línea: campo de email blanco de 382 × 40 px, sin borde, con placeholder "Enter your email" (DM Sans 15 px), y botón "Subscribe" pegado a la derecha (DM Sans 400 16 px, texto `#2D2C29`, fondo `#F5F1EE`, borde de 3 px `#F5F1EE`, sin radio). La etiqueta "Email" existe en el formulario (ver §5.2).
- **Derecha:** logo blanco de 152 × 67 px, `https://lalostylings.com/wp-content/uploads/2025/06/whitelalo-logo-1024x449.png`, sin enlace.

### 3.2 Franja 2 — Columnas de enlaces

Padding 29 / 86 / 58 px, 4 columnas con 40 px de separación y una línea superior de 1 px `#212529`. Los títulos van en Manrope 300 20 px `#F5F1EE`, cada uno con un divisor corto debajo. Los enlaces van en DM Sans 400 14 px `#F5F1EE`.

| Columna (ancho) | Contenido literal | Link |
|---|---|---|
| **OUR WORLD** (229 px) | About | `https://lalostylings.com/about/` |
| | FAQS | `https://lalostylings.com/about/#faqs` |
| **INFORMATION** (229 px) | Legal & Policies | `https://lalostylings.com/legals/` |
| | Shipping | `https://lalostylings.com/legals/#shipping` |
| | Returns | `https://lalostylings.com/legals/#Returns` |
| | Privacy Policy | `https://lalostylings.com/legals/#privacy` |
| | Repairs | `https://lalostylings.com/legals/#repairs` |
| **CLIENT CARE** (459 px) | Send Whatsapp (con chevron ›) | **sin link** |
| | Send an Email (›) | **sin link** |
| | Call Us (›) | **sin link** |
| | (divisor) y luego un ícono de teléfono + "Support" / "+(213) 431-3250" (en dos líneas) | `tel:2134313250` |
| **Follow Us** (229 px, alineada a la derecha) | Ícono de Instagram | `https://www.instagram.com/lalostylings/` (pestaña nueva) |
| | Ícono de Pinterest | **sin link** |
| | Ícono de Facebook | **sin link** |
| | Ícono de TikTok | **sin link** |

Los íconos sociales están apilados en vertical.

### 3.3 Franja 3 — Barra legal

Padding 14 / 58 px, línea superior de 1 px `#212529`, fila con `space-between`.
- **Izquierda:** "© 2024 LaloStylings All rights reserved. Privacy Policy / Legal Notice" en Helvetica 300 12 px `#F5F1EE`. Es texto plano: "Privacy Policy" y "Legal Notice" **no son links**.
- **Derecha:** "Designed By SCNDAL" (imagen SVG de 170 × 20 px, `https://lalostylings.com/wp-content/uploads/2025/01/website-tag-WHITE.svg`, sin link).

### 3.4 Footer en móvil

Todo pasa a una sola columna con padding lateral de 23 px. El logo blanco baja a 41 × 18 px, debajo del formulario. El campo de email y el botón se apilan. Las 4 columnas se apilan, con 40 px entre cada una; "Follow Us" queda alineada a la derecha. La barra legal pone el copyright y la etiqueta "Designed By" en dos líneas.

---

## 4. Páginas y secciones

Notación del layout: **E** = escritorio (1440 px), **M** = móvil (390 px). "Ancho completo" significa que no hay contenedor centrado (el sitio actual no usa ancho máximo, ver §8.6).

### 4.1 Home (`/`) — 10 secciones

Header y footer comunes; altura total de 5 124 px en escritorio y 7 486 px en móvil.

#### S1 · Hero — carrusel de 2 slides
- **Tipo:** carrusel de pantalla completa, autoplay cada 5 s, en bucle, transición de 500 ms y 1 slide visible.
- **Layout:** E de 1440 × 675 px; M de 390 × 591 px. Cada slide es una imagen de fondo a sangre.
- **Slide 1** (fondo `https://lalostylings.com/wp-content/uploads/2025/10/envato-labs-image-edit-49.png`):
  - Título h2 "ONE STORY. ONE JEWEL. UNIQUELY YOURS.": Cormorant Unicase 200, 60/52 px en E y 40/36 px en M, mayúsculas, `#F5F1EE`, alineado a la izquierda.
  - Botón "EXPLORE NOW" → `https://lalostylings.com/custom-jewelry/` (que redirige a mkt).
- **Slide 2** (fondo `https://lalostylings.com/wp-content/uploads/2025/04/IMG_9670-scaled-e1745444076101.jpg`, un anillo con gemas sobre helecho):
  - Tarjeta blanca a la izquierda, a unos 30 px del borde. Ocupa cerca del 32 % del ancho en E; en M ocupa el ancho completo con 23 px de margen y queda en la mitad inferior.
  - Título h2 "NEW RISTIC COLLECTION": Cormorant Unicase 200, 40/40 px en E y 30/30 px en M, mayúsculas, `#10271E`.
  - Párrafo "Each ring in this exquisite selection has been crafted with the love that binds and the paths that intersect to find a shared destiny.": Helvetica 300, 16/24 px en E y 14/20 px en M, `#212529`.
  - Botón "SHOP BY COLLECTION" → `https://lalostylings.com/brand/ristic/`.
- **Botones de ambos slides:** Work Sans 400 12 px, mayúsculas, texto blanco sobre `#10271E`, borde de 1 px blanco, padding 12 / 24 px, sin radio. Al pasar el cursor: fondo transparente, texto y borde `#10271E`.

#### S2 · Título de sección "NEW ARRIVALS"
- **Tipo:** separador con título, un patrón que se repite en S4, S6 y S8.
- **Layout E:** fila a ancho completo, fondo blanco, padding vertical de 43 px. Lleva una línea de 1 px negra a cada lado (504 px cada una) y el título centrado.
- **Layout M:** columna con una línea arriba, el título y otra línea abajo (351 px).
- h2 "NEW ARRIVALS": Cormorant Unicase **100**, 26/26 px, mayúsculas, `#10271E`, centrado.

#### S3 · Carrusel de productos "New Arrivals"
- **Tipo:** carrusel de productos (consulta dinámica). Autoplay cada **2 s**, en bucle, 500 ms, **5 tarjetas visibles en E** (la quinta queda cortada) y 1 en M.
- **Productos en orden:** LUX ($2,775.00) → `/product/lux/`; CAERTER ($3,990.00) → `/product/caerter/`; OVATUS ($4,315.00) → `/product/ovatus/`; SPHAERA ($2,625.00) → `/product/sphaera/`; DUOPIRUM ($3,715.00) → `/product/3/`; LUCERNA ($1,700.00) → `/product/lucerna/`.
- **Tarjeta:** ver §6.3. En E las imágenes miden 255 × 255 px (1:1). Miniaturas:
  - `https://lalostylings.com/wp-content/uploads/elementor/thumbs/IMG_1719-rwnq7kgxsyeijrdbnb0go057gvcm2zxak0h6cvywj4.png`
  - `…/thumbs/IMG_1722-rwnnvpbc13lio96td1ys760nf8pnb6zgcx1kw4bfow.png`
  - `…/thumbs/IMG_1675-rwnmf0h0xfgvv5q31a1nfgognoextzt4g4jqfqfwhc.png`
  - `…/thumbs/IMG_1712-rwno5odojt91vap94d69nneqcfjuzkkx2a927tj1o0.png`
  - `…/thumbs/IMG_1728-rw9qg33b9ialpk654n69mxh66su3zkbctph927mp80.png`
  - `…/thumbs/IMG_1715-rwskx087f463dnlzqy75hvwo63ig5qk19u85nik2ls.png`

  (todas bajo `https://lalostylings.com/wp-content/uploads/elementor/thumbs/`).
- **Layout:** padding de 5 px arriba y abajo en E; en M, una tarjeta de 382 px de ancho.

#### S4 · Título de sección "TURNING STORIES INTO TIMELESS SYMBOLS"
Mismo patrón que S2, pero con líneas de 360 px y el título partido en dos líneas: Cormorant Unicase 100, 26/26 px (22/22 en M).

#### S5 · Grid de 3 categorías (tiles con imagen)
- **Tipo:** grid de 3 tarjetas "call to action" con imagen de fondo y título superpuesto abajo al centro.
- **Layout E:** 3 columnas de 479 px, con solo **2 px de separación** y tiles de 630 px de alto (proporción cercana a 3:4 vertical). **M:** 1 columna de 382 × 422 px, separación de 3 px y padding de 4 px.
- **Hover:** la imagen hace zoom a 1.18× con una transición de 1.5 s; el título tiene una transición de 1 s.

| # | Título (literal) | Estilo | Link | Imagen de fondo |
|---|---|---|---|---|
| 1 | "Wedding Bands" | Helvetica 300 28 px blanco | **`http://wedd/`** (roto) | `https://lalostylings.com/wp-content/uploads/2025/04/Image_20250408_142128_249-1-768x1024.jpeg` |
| 2 | "Statement Rings" | Manrope 300 28 px blanco | `https://lalostylings.com/product-category/statement-rings/` | `https://lalostylings.com/wp-content/uploads/2025/04/IMG_9619-659x1024.jpg` |
| 3 | "Engagement Rings" | Manrope 300 **24 px** blanco | **`#`** | `https://lalostylings.com/wp-content/uploads/2025/01/anillo_banner2-1024x576.png` |

#### S6 · Título de sección "DISCOVER OUR WORLD"
Mismo patrón que S2, con líneas de 360 px. Cormorant Unicase 100, 26 px (24 px en M).

#### S7 · Dos colecciones con video de fondo
- **Tipo:** 2 paneles con video de fondo (autoplay, mute y bucle).
- **Layout E:** fila con 30 px de separación y padding lateral de 29 px. Cada panel mide 676 × 630 px (proporción cercana a 1.07:1) y tiene 83 px de padding interno. **M:** paneles apilados de 382 × 591 px, con 23 px de padding y 30 px entre ellos.
- **Panel 1 — Ristic:** video `https://lalostylings.com/wp-content/uploads/2025/06/VID-20250619-WA0009.mp4`. Contenido alineado abajo a la izquierda:
  - h2 "Born from Nature’s Rhythm": Manrope 300, 41/41 px en E (17 px en M), blanco, partido en 3 líneas.
  - h2 "RISTIC": Cormorant Unicase 300, **110/110 px** en E (76 px en M), blanco.
  - Párrafo "Inspired by the raw power of nature, Ristic celebrates organic creation—unpredictable, unrepeatable, alive.": sistema 300 18/27 px en E (16/24 en M), blanco, de 306 px de ancho.
  - **No tiene link ni botón.**
- **Panel 2 — Hearts Crossing:** video `https://lalostylings.com/wp-content/uploads/2025/06/19-de-junio-de-2025.mp4`, con fondo de respaldo `#10271E`. Contenido alineado arriba a la derecha:
  - h2 "HEARTS CROSSING": Cormorant Unicase 300, 80/72 px en E (46/41 en M), mayúsculas, blanco, alineado a la derecha.
  - Párrafo "Inspired by the raw power of nature, Ristic celebrates organic creation—unpredictable, unrepeatable, alive." (**repite el texto de Ristic**): Helvetica 200 16/24 px, blanco.
  - **No tiene link.**

#### S8 · "THE EXPERIENCE" — 4 beneficios
- **Tipo:** título de sección + subtítulo + grid de 4 bloques con ícono.
- **Layout:**
  - Título con líneas (mismo patrón que S2) y padding de 43 / 0 / 14 px.
  - Subtítulo h2 "Because every detail matters when it’s made for you.": sistema 300 14 px `#212529`, centrado.
  - Grid de 4 columnas de 316 px con 20 px de separación y padding de 58 px (E); 2 columnas de 155 px en M.
  - La sección termina con 86 px de padding inferior.
- **Cada bloque:** ícono de **estrella** sólida de 50 px (es el mismo en los 4), título h3 en Cormorant Unicase 500 18/21.6 px, mayúsculas, `#212529`, centrado, y texto en Helvetica 300 16/24 px centrado (12/18 en M).

| Título (h3) | Texto |
|---|---|
| "FREE STANDARD SHIPPING" | "Enjoy complimentary shipping on all orders—always." |
| "HASSLE-FREE RETURNS" | "We offer warranty and easy returns for your peace of mind." |
| "CERTIFIED AUTHENTICITY" | "Each piece is verified and comes with its certificate of authenticity." |
| "HANDCRAFTED IN THE USA" | "Every jewel is made one by one, by skilled artisans in the U.S." |

#### S9 · "A CRAFTED JOURNEY" — imagen + texto
- **Tipo:** split de imagen y caja de texto.
- **Layout E:** fila con 50 px de separación y 86 px de padding derecho.
  - Izquierda: imagen de fondo de 779 × 810 px (54 % del ancho, proporción cercana a 1:1.04), en `cover`: `https://lalostylings.com/wp-content/uploads/2025/04/mano-scaled.jpg` (una mano con anillos).
  - Derecha: caja de 525 × 590 px con borde de 1 px `#10271E`, padding de 68 px y contenido centrado en vertical.
- **Layout M:** imagen de 382 × 591 px arriba y caja de 382 px debajo, con 31 px de padding.
- **Contenido:**
  - h2 "A CRAFTED JOURNEY": Cormorant Unicase 300, 58/58 px en E (44 px en M), mayúsculas, `#212529`.
  - Párrafo: Helvetica 300 16/28 px en E (14/20 en M) con **letter-spacing de 1 px**, `#212529`:
    > "When you stumble upon a new love story, it’s where the magic begins. As you listen to the enchanting details—how they first met to the loving embraces—each precious moment becomes a part of their distinctive journey. We aim to craft a piece, their wedding ring, that is truly one-of-a-kind and irreplaceable piece. It should reflect their past and future, serving as a constant reminder of their eternal vow to love each other through thick and thin, in good times and bad."
  - Botón "ABOUT US" → `https://lalostylings.com/about/`: Work Sans 400 14 px, mayúsculas, texto blanco sobre `#10271E`, borde de 1 px `#10271E`, padding 12 / 24 px. **No cambia al pasar el cursor.**

#### S10 · Banner CTA "FROM OUR COLLECTIONS TO YOUR OWN CREATIONS."
- **Tipo:** banner con imagen de fondo y dos botones.
- **Layout E:** margen superior de 86 px, 1440 × 450 px (alto mínimo de 450) y padding de 58 / 115 px. Imagen de fondo en `cover` con **`background-attachment: fixed`** (efecto parallax): `https://lalostylings.com/wp-content/uploads/2025/01/the-jeweller-is-setting-a-precious-stone-craft-je-2023-11-27-04-58-55-utc-scaled-1.jpg`. Tiene 2 columnas: la izquierda de 590 px con el texto y la derecha de 600 px con los botones alineados abajo a la derecha.
- **Layout M:** 390 × 591 px, imagen sin efecto fijo y padding de 31 px; las columnas se apilan.
- **Contenido:**
  - h2 "FROM OUR COLLECTIONS TO YOUR OWN CREATIONS.": Cormorant Unicase 300, 60/60 px en E (30/30 en M), mayúsculas, `#F5F1EE`.
  - Párrafo "Discover exclusive designs or bring your vision to life with custom jewelry.": Helvetica 300 16/24 px, blanco.
  - Botón "Schedule a Consultation" → abre el popup **Schedule a Consultation** (§5.1). Estilo: sistema 400 15 px, blanco sobre `rgba(0,0,0,0.54)`, borde de 1 px blanco, padding 12 / 24 px. Sin hover.
  - Botón "Explore" → `https://lalostylings.com/custom-jewelry/` (redirige a mkt). Estilo de link: sistema 15 px blanco, sin fondo ni borde.

---

### 4.2 About (`/about/`) — 4 secciones

#### S1 · Banner con logo
- **Layout:** E de 1440 × 480 px (alto mínimo 480); M de 390 × 250 px. Imagen de fondo en `cover`: `https://lalostylings.com/wp-content/uploads/2025/01/the-jeweller-is-setting-a-precious-stone-craft-je-2023-11-27-04-58-55-utc-scaled-1.jpg` (la misma de S10 de la home).
- Logo blanco centrado arriba, de 154 × 68 px: `https://lalostylings.com/wp-content/uploads/2025/06/whitelalo-logo-1024x449.png`. No lleva texto.

#### S2 · Declaración (párrafo grande)
- **Layout:** columna de 912 px centrada en E (padding lateral de unos 264 px); en M ocupa el ancho completo con 8 px de padding.
- Texto en **fuente del sistema** 400, 54/62 px en E (26/36 en M), `#212529`, centrado:
  > "We craft one-of-a-kind pieces with intention — Each created to tell stories, mark meaningful moments and reflect the soul of the wearer. Our jewelry is a form of art where emotion, design, and fine materials come together in perfect harmony. We recently launched “Ristic”, a collection inspired by the raw beauty of nature—a tribute to all things organic, majestic and everlasting. Here at Lalo Stylings it’s more than just jewelry, we create timeless symbols that speak from the heart."

#### S3 · Banner de imagen
- **Layout:** E de 1440 × 540 px; M de 390 × 506 px. La imagen de fondo **no usa `cover`**: va en tamaño `auto` y posición 0 0, así que se recorta según el ancho de la pantalla. Imagen: `https://lalostylings.com/wp-content/uploads/2025/01/BANNER3-1.png` (anillos Ristic sobre madera). No lleva texto.

#### S4 · FAQ (`#faqs`)
- **Layout E:** padding de 58 / 115 px y 2 columnas: la izquierda de 238 px con el título y la derecha de 951 px con los grupos (30 px entre grupos). **M:** las columnas se apilan con padding de 16 / 31 px.
- Título h2 "FREQUENTLY ASKED QUESTIONS": **sistema** 500 32 px, `#212529`, partido en 3 líneas en E.
- 3 grupos, cada uno con un h2 (sistema 500 32 px): "ORDER & PAYMENT PROCESSING", "PRODUCT & PACKAGING" y "PRIVACY".
- **Acordeón:** cada pregunta es una fila con borde de 1 px `#D6D6D6`, fondo blanco y padding de 20 / 15 / 18 / 25 px. La pregunta va en sistema **700** 16 px. A la derecha lleva un chevron que apunta a la derecha cuando está cerrado y hacia abajo cuando está abierto. Todas empiezan cerradas. Las respuestas van en sistema 400 16/24 px.
- El contenido completo está en [§7](#7-faq-completa).

---

### 4.3 Legals (`/legals/`) — 2 secciones

#### S1 · Título
h2 "Legal & Policies": **sistema** 500, **70/70 px en E y en M** (no se reduce en móvil), `#212529`, en una columna de 1140 px centrada (x = 150 px).

#### S2 · Pestañas
- **Tipo:** pestañas horizontales en un ancho de 1140 px.
- **Títulos de pestaña:** sistema 400 16 px, `#212529`, fondo blanco, padding 15 / 20 px. La pestaña activa no tiene un indicador de color distinto.
- **Pestañas en orden:** "TERMS AND CONDITIONS OF USE" · "SHIPPING & RATES" · "REPAIRS" · "RETURNS & EXCHANGES". **No hay pestaña de Privacy**, aunque el footer enlaza a `#privacy`.
- Contenido en sistema 400 16/24 px. En M la sección mide 4 402 px de alto.
- El texto literal completo está en el [Anexo A](#anexo-a--textos-legales-literales).

---

### 4.4 Shop (`/shop/`) — plantilla de archivo
Ver §6.1. Título "Shop All Jewelry", migas "Home / Products". Muestra **10 productos en orden alfabético** (Caermare, Caerter, Cyanper, Duopirum, Elli, Floridus, Gemirosea, Incenrubrum, Laetus, Lucerna) **sin paginación**, aunque el catálogo tiene 22.

### 4.5 New Arrivals (`/new-arrivals/`) — página, no categoría
Es una página de WordPress que imita la plantilla de archivo: el mismo encabezado y la misma barra lateral de filtros (§6.1).
- h2 "New Arrivals" (enlaza a sí misma) y migas "Home / New Arrivals".
- Grid de 20 productos ordenados por fecha: Marmor Viride, Lucerna, Sol Croseus, Lux, Laetus, Incenrubrum, Caermare, Sphaera, Caerter, Multnexum, Pyricym, Milvus, Ovatus, Floridus, Opusatur, Gemirosea, Cyanper, Elli, Trili y Duopirum.
- Paginación con "Previous", "Page 1", "Page 2" y "Next" → `https://lalostylings.com/new-arrivals/?e-page-77c8577b=2`.
- El `og:description` sugiere que en esta página **las opciones de los filtros están cruzadas**: "Shape" muestra gemas y "Gemstone" muestra formas (ver §9).

### 4.6 Sale (`/sale/`) — 2 secciones
- Contenedor de 1400 px (esta página no es de ancho completo; tiene padding de 56 px).
- **S1:** h2 "Sale Jewelry" (Helvetica 300 60 px, `#10271E`, enlaza a sí misma) y migas "Home / Sale".
- **S2:** barra de orden ("Sort...") y grid vacío con "Sorry, nothing to see here...". **No tiene barra lateral de filtros.**

### 4.7 Wishlist (`/wishlist/`) — 1 sección
Padding de 58 / 173 px. Widget de YITH Wishlist con h2 "My wishlist" (sistema 500 24 px) y una tabla con las columnas "Product name", "Unit price" y "Stock status". Estado vacío: "No products added to the wishlist".

### 4.8 Cart (`/cart/`) — 1 sección
Columna de 1140 px. Con el carrito vacío muestra "Your cart is currently empty." y el botón "Return to shop" → `https://lalostylings.com/shop/`. Ese botón tiene el **estilo por defecto azul `#007BFF`**, radio de 3 px y padding 6 / 12 px; no sigue la marca. Con productos se usa la tabla estándar de WooCommerce: Product, Price, Quantity, Subtotal, "Coupon:", "Apply Coupon", "Update Cart", "Cart Totals", Subtotal, Shipping ("Free shipping … Shipping to CA. Change address") y selectores de país y estado (sacado del `og:description`).

### 4.9 Checkout (`/checkout/`)
Con el carrito vacío redirige (302) a `/cart/`. No se pudo ver el checkout sin agregar un producto. La ficha de producto muestra los botones de **Apple Pay y Google Pay** de Stripe Express Checkout, así que el pago usa Stripe.

### 4.10 Login / Register (`/login-register/`) — 1 sección
- **Layout:** caja de 662 px (46 % en E) centrada con padding de 58 px; en M ocupa el ancho completo con padding de 16 px.
- h2 "LOGIN NOW": Cormorant Unicase 500, 40 px, mayúsculas, `#212529`, centrado.
- Pestañas "Login" (activa: fondo `#A18C79`, texto blanco) y "Signup" (inactiva: fondo `#F1F2F3`, texto `#54595F`). Ambas en sistema 16 px, padding 15 / 35 px y sin radio.
- **Pestaña Login:** campos "Email or Username" y "Password", casilla "Remember me", link "Forgot password?" → `https://lalostylings.com/wp-login.php` y botón "SIGN IN" (Cormorant Unicase **700** 18 px, mayúsculas, blanco sobre `#10271E`, radio de 3 px).
- **Pestaña Signup:** campos "Email", "Full Name", "Password" y "Confirm password", y botón "Register".
- En el contenido hay un aviso de demo ("This element is hidden for logged-in users and visible only to logged-out users and also administrator for demo purposes."). Aparece en el texto de la página (`og:description`); no se confirmó si se ve en pantalla.

### 4.11 My account (`/my-account/`) — 1 sección
Prácticamente igual a `/login-register/`: caja de 648 px y el h2 "LOGIN NOW" **dentro** de la pestaña. La pestaña de registro lleva el título "Create an Account". Página `noindex`. Es el destino del "LOGIN / REGISTER" del header principal.

### 4.12 Social (`/m/`) — 1 sección (página tipo link-in-bio)
- **Layout:** fondo `#10271E` con una capa negra al 50 %, a ancho completo. Columna con 30 px de separación: logo blanco grande, espaciador de 50 px, línea divisoria y h2 "NEWEST PIECES" (Cormorant Unicase 100 32 px, blanco, centrado).
  - Logo: 336 × 147 px, `https://lalostylings.com/wp-content/uploads/2025/06/logo-edit-aurickjewelers.svg`.
  - El h2 enlaza a **`http://xn--la-yja/`** (link roto).
- **Grid de productos:** 3 columnas en E, con 21 productos y **solo imágenes** (sin nombre ni precio). Fondos blancos cuadrados.
- **Barra de íconos sticky** (abajo): Facebook (**sin link**), TikTok → `https://www.tiktok.com/@lalostylings?lang=es`, Instagram → `https://www.instagram.com/lalostylings/` y un globo → `https://lalostylings.com/` (pestaña nueva). En E es un grid de 3 columnas; en M, de 4 columnas de 71 px.
- Esta página **no lleva header ni footer del sitio**.

### 4.13 Thank you (`/thankyoupage/`) — 3 secciones (página de agradecimiento del flujo de custom jewelry)

No lleva el header del sitio; tiene su propio header.

- **S1 · Header propio:**
  - Fondo `#10271E`, 89 px de alto (52 px en M).
  - Logo blanco de 138 × 61 px: `https://lalostylings.com/wp-content/uploads/2025/06/whitelalo-logo-1024x449.png`.
  - Menú: "What We Create" → `https://lalostylings.com/custom-jewelry/#services` · "The Process" → `…/custom-jewelry/#process` · "Our Story" → `…/custom-jewelry/#story` · "Our Creations" → `…/custom-jewelry/#creations`. Helvetica 300 15 px, color `#F5F1EE`.
  - Botón "START YOUR PROJECT": Work Sans 400 14 px, mayúsculas, texto `#10271E` sobre `#F5F1EE`, borde de 1 px `#A18C79`. Debería abrir el popup 3775, pero **ese popup no está en la página, así que el botón no hace nada**.
- **S2 · Hero de confirmación:**
  - Caja de 1411 × 540 px con padding de 85 px. Imagen de fondo: `https://lalostylings.com/wp-content/uploads/2026/05/Handling-Excess-Jewellery-Inventory-1249-x-576-1.jpeg`, con una capa `#10271E` al 80 %.
  - h2 "YOUR VISION IS IN GOOD HANDS": Cormorant Unicase 200, 58/56 px, letter-spacing de −2 px, blanco, centrado (30 px en M).
  - h2 "We've received your request and can't wait to bring your story to life.": Helvetica 300 23 px, blanco (14 px en M).
  - Botón "RETURN TO HOMEPAGE" → `https://lalostylings.com/`: texto `#10271E` sobre `#F5F1EE`, borde de 1 px `#10271E`.
- **S3 · "¿WHAT HAPPENS NEXT?":**
  - Radio inferior de 20 px y padding de 58 / 115 px.
  - h2 "¿WHAT HAPPENS NEXT?": Cormorant Unicase 200 32 px, letter-spacing de −2 px.
  - Grid de 3 columnas de 383 px con 30 px de separación (1 columna en M). Cada columna tiene una imagen de 383 × 360 px en `contain`, un h3 (sistema 500 20 px, centrado) y un texto (Helvetica 300 18/20 px, centrado):
    1. "1. We Review Your Request" — "Our team carefully reviews every detail you shared to match you with the right artisan." — `https://lalostylings.com/wp-content/uploads/2026/05/envato-labs-image-edit-81.png`
    2. "2. An Expert Reaches Out" — "Within 24 hours, one of our master jewelers will contact you directly to schedule your complimentary consultation." — `…/2026/05/envato-labs-image-edit-83.png`
    3. "3. We Start Creating Together" — "From your first sketch to the final piece — your vision becomes a masterpiece." — `…/2026/05/envato-labs-image-edit-79.png`
- Lleva el footer del sitio.

### 4.14 Ficha de producto (`/product/{slug}/`)
Ver §6.2.

### 4.15 Custom Jewelry (`/custom-jewelry/` → `https://mkt.lalostylings.com/`) — 12 secciones

Es una landing en Next.js con un **sistema visual propio**, distinto al del sitio principal:
- Fondo crema `#FAF7F2`.
- Tinta `#1E1E1C` y tinta atenuada `rgba(30,30,28,0.62)`.
- Verde de marca `#10271E`.
- Tipografías: **Cormorant Unicase 300** para títulos y **Arimo** 400/500 para el texto. También carga Cormorant Garamond 500 en itálica.
- Botones en **píldora** (radio de 999 px).
- Contenedor de **1180 px** (1320 px en una sección) con 32 px de padding lateral, y **120 px de padding vertical** por sección.

Las etiquetas pequeñas sobre cada título ("eyebrows") van en Arimo 500 13 px con letter-spacing de 0.26 px.

1. **Header fijo** (148 px, transparente sobre el hero):
   - Logo horizontal `https://mkt.lalostylings.com/logotipos/lalostylings-hl.svg` (265 × 34 px), que cambia al logo compacto `…/logotipos/lalostylings-logo.svg` (78 × 34 px). Enlaza a `#top`.
   - Links: "What We Create" → `#what-we-create`, "The Process" → `#process`, "Why Us" → `#why-us` y "Our Work" → `#gallery`. Arimo 400 14 px, letter-spacing de 0.14 px, color `#FAF7F2`.
   - Botón "Start My Design" → `#start` (abre el cotizador, §5.4): píldora crema con texto verde y padding 16 / 42 px. Al hacer scroll se invierte a fondo verde con texto crema.
   - **M:** botón "Open menu" que abre un overlay con los mismos links, "Start My Design" y "(213) 431-3250".
2. **Hero** (`#top`):
   - 1440 × 900 px, fondo `#10271E` y **video** `https://mkt.lalostylings.com/background-hero.mp4` (autoplay, bucle, sin sonido; póster `https://mkt.lalostylings.com/hero-poster.jpg`). Contenido centrado.
   - Eyebrow "Since 1995 · Free Consultation".
   - h1 "CUSTOM FINE JEWELRY HANDCRAFTED IN LOS ANGELES": Cormorant Unicase 300, 60.5/65.3 px, letter-spacing de 1.2 px, `#FAF7F2`.
   - Párrafo "Your vision is the beginning of a masterpiece. Guided by our master artisans, we’ll transform your idea, from a simple sketch to a timeless piece that is yours alone. Let’s create the one jewel that tells your story.": Arimo 16.6/26.5 px.
   - Botón "Start My Design · Free Consultation" → `#start`.
3. **Trust bar:** fondo blanco, padding de 56 px y grid de 4 columnas de 264 px. Los números van en Arimo 600 34 px (24 px en las columnas 3 y 4) color `#10271E`; las etiquetas, en Arimo 13 px atenuado:
   - "31" / "Years of craftsmanship"
   - "GIA" / "Certified diamonds"
   - "2 to 4 weeks" / "Average delivery"
   - "Free Consultation"
4. **What We Create** (`#what-we-create`, contenedor de 1320 px):
   - Eyebrow "What We Create" y h2 "WHAT CAN WE CREATE TOGETHER?" (Cormorant 300 54/56.7 px, letter-spacing de 1.08 px, `#10271E`, centrado).
   - Intro: "Custom engagement rings, bespoke designs, fine gifts, and heirloom upgrades, all crafted by hand in our Los Angeles studio."
   - 4 tarjetas, cada una con imagen 4:3 (274 × 206 px, `cover`), h3 en Arimo 500 19 px y texto en Arimo 15 px:
     - "Bespoke Jewelry Design" / "Start from a blank page. We guide you through 3D modeling and stone selection until the design on screen is the one in your head." — `https://mkt.lalostylings.com/bespoke.webp`
     - "Engagement & Wedding Rings" / "The piece she’ll wear every day for the rest of her life. GIA-certified diamonds and ethically sourced gemstones, set by hand." — `…/engagement.webp`
     - "Re-Create an Heirloom" / "That ring in the drawer nobody wears. We reset the stones and transform old gold into something she’ll actually put on." — `…/re-create.webp`
     - "Bracelets & Fine Gifts" / "Personalized bracelets and necklaces for the milestones that deserve more than a gift card." — `…/bracelets.webp`
5. **Our Story** (`#story`): fondo blanco y grid de 2 columnas de 522 px con 72 px de separación.
   - Eyebrow "Our Story" y h2 "THREE DECADES AT THE BENCH".
   - 3 párrafos:
     - "Our founder didn’t start in a factory. He started in a small traditional workshop, learning an art that takes decades to master, and can’t be automated."
     - "Thirty-one years later, every piece that leaves our studio is still cast, set, and polished by hand. We’re not just jewelers. We’re artisans, storytellers, and keepers of a craft passed down through generations."
     - "When you choose Lalo Stylings, you’re not buying a beautiful object. You’re commissioning one."
   - Botón "Start My Design" (píldora blanca con borde verde al 28 %).
   - Imagen de 522 × 653 px (4:5): `https://mkt.lalostylings.com/decade.webp`.
6. **The Process** (`#process`):
   - Eyebrow "The Process", h2 "HOW IT WORKS" y la intro "Four steps. No surprises, no commitment until you approve the design."
   - Lista de 4 pasos numerados, cada uno con su número, un h3 en Arimo 500 19 px y un texto:
     - "01 Share Your Vision" — "A sketch, a photo, or just a feeling. Bring us what you have. Your first consultation is free, with no obligation to go further."
     - "02 Perfect the Design" — "We turn your idea into a photorealistic 3D model and refine it together: the stone, the setting, the metal, as many times as you need. Nothing is crafted, and you’re not committed, until you approve it."
     - "03 We Craft Your Piece" — "Once you approve, your piece is cast, set, and polished by hand in our LA workshop, with updates as it comes to life."
     - "04 Your Masterpiece Arrives" — "Delivered ready for the moment: packaged, insured, and cared for long after you take it home. Most pieces are ready within two to four weeks of approving the design."
7. **Why Us** (`#why-us`): fondo `#10271E`.
   - Eyebrow "Why We’re Different", h2 "WHY OUR RINGS AREN’T LIKE THE ONES IN THE MALL" en crema, e intro: "Most engagement rings pass through four hands before they reach you: designer, manufacturer, distributor, retailer. Each one adds a margin. We’re the workshop. You’re talking directly to the people cutting, setting, and polishing your ring."
   - Comparativa en 2 tarjetas:
     - **"A TRADITIONAL JEWELRY STORE"** (sobre el fondo oscuro): "Pick from what’s in the case" / "Mass-produced, cast in batches" / "Retail markup on every stone" / "Salesperson, not a jeweler" / "Identical to thousands of others".
     - **"Lalo Stylings"** (tarjeta clara): "Designed around your idea from zero" / "Hand-crafted, one at a time" / "Direct from the workshop, no middlemen" / "You speak with the master jeweler" / "Yours alone. Literally one in the world".
8. **Client Stories:**
   - Eyebrow "Client Stories", h2 "THE RINGS BEHIND THE STORIES" (alineado a la izquierda) e intro "Every piece we make starts with someone trying to say something they couldn’t put into words."
   - 3 historias, cada una con imagen 4:3 de 332 × 249 px:
     - "Alejandro & Andrea, a blue diamond that appeared only once" — "Alejandro and Andrea didn't want a ring that existed anywhere else. Over several sessions we searched until we found it: a rare blue diamond, deep and luminous, the kind of stone that surfaces once and never again. Their wedding bands were built around it." — `https://mkt.lalostylings.com/casos/caso-1.webp`
     - "Mariana & Diego, an emerald that crossed three generations" — "Diego came to the studio with an art deco brooch that belonged to Mariana's grandmother. The original setting was beyond saving, but at its center sat a Colombian emerald with a green so alive it stopped us. We freed the stone and rebuilt around it: a modern, minimal setting that let the emerald carry the whole piece, and that looked like Mariana." — `…/casos/caso-2.webp`
     - "Lucía & Tomás, beauty in the imperfect" — "They didn't want the classic polished bands. They wanted something raw, organic, a piece that felt like it already had a history on day one. We worked in white gold but skipped the rhodium plating, leaving the metal's warm natural tone exposed, then scattered black diamonds across the surface with no pattern at all." — `…/casos/caso-3.webp`
9. **Our Work** (`#gallery`): fondo blanco.
   - Eyebrow "Our Work", h2 "CREATIONS THAT TELL A STORY" e intro: "We believe custom jewelry should be as unique as the person who wears it. Each handcrafted piece in this gallery is a testament to that belief, a story of love, celebration, or personal expression, brought to life through master craftsmanship in our Los Angeles studio. This is more than jewelry; it’s a legacy in the making."
   - Galería tipo mosaico de 7 imágenes: la primera es alta (327 × 568) y las demás miden 327 × 275. Rutas: `https://mkt.lalostylings.com/galeria/1.webp` … `/galeria/7.webp`.
10. **FAQ** (`#faq`): eyebrow "FAQ", h2 "BEFORE YOU ASK" y un acordeón de 6 preguntas (el texto está en §7.2). Las preguntas van en Arimo 500 16.5 px.
11. **CTA final:** fondo `#10271E`. h2 "FROM OUR COLLECTIONS TO YOUR OWN CREATIONS." (Cormorant 300 46 px, crema), el texto "Discover exclusive designs or bring your vision to life with custom jewelry." y el botón "Start My Design".
12. **Footer:** fondo `#FAF7F2` y padding de 72 / 34 px.
    - Logo y el texto "Handcrafted fine jewelry, made to order in Downtown Los Angeles."
    - **STUDIO:** "610 S. Broadway Suite 320 Los Angeles, CA 90014" → Google Maps; "(213) 431-3250" → `tel:+12134313250`.
    - **FOLLOW:** Instagram → `https://www.instagram.com/lalostylings/`; TikTok → `https://www.tiktok.com/@lalostylings`; Facebook → `https://www.facebook.com/people/Lalo-Stylings/61556900092660/`.
    - Barra final: "© 2026 Lalo Stylings · Privacy Policy · Designed by SCNDAL".

---

## 5. Formularios y popups

### 5.1 Popup "Schedule a Consultation" (id 10038)
- **Se abre desde:** el botón "Schedule a Consultation" de la home (S10).
- **Caja:** 1008 × 565 px en E, fondo blanco, sin radio, sombra `rgba(0,0,0,0.2) 2px 8px 23px 3px`. Overlay `rgba(0,0,0,0.8)`. Botón de cerrar (×) arriba a la derecha. Navegable con teclado.
- **Título:** "DESIGN YOUR OWN JEWELRY PIECE IN LOS ANGELES" en Cormorant Unicase 200 48 px, mayúsculas, negro, centrado.
- **Texto:** "From engagement rings to one-of-a-kind designs, our master jewelers make your vision a reality. Tell us your idea, and our expert jewelers will guide you through every detail — from the first sketch to the final masterpiece. Whether it’s a custom engagement ring or a unique gift, we create timeless pieces that tell your story."
- **Formulario** (nombre interno "booking form"). Las etiquetas están ocultas: solo se ven los placeholders.

| Campo | Tipo | Placeholder | Obligatorio | Ancho |
|---|---|---|---|---|
| Name | texto | "Name" | no | 100 % |
| Email | email | "Email" | **sí** | 50 % |
| Phone | texto | "Phone" | **sí** | 50 % |
| What piece are you interested in? | select | — (preseleccionado "Engagement Ring") | sí | 100 % |
| Botón "Contact Us" | submit | | | 100 % |

- **Opciones del select:** "Engagement Ring", "Wedding Band", "Bracelets", "Necklace", "Other".
- **Estilo de los campos:** fondo blanco, borde de 1 px `#69727D`, radio de 3 px, padding 5 / 14 px, 15 px, texto `#1F2124`.
- **Estilo del botón:** fondo `#10271E`, texto blanco, 15 px, radio de 3 px.
- **A dónde envía:** formulario de Elementor Pro por AJAX (`admin-ajax.php`, acción `elementor_pro_forms_send_form`, con `post_id=10038` y `form_id=ad3a9d6`). Las acciones posteriores al envío (email, webhook, redirección) se configuran en el panel de WordPress y no se ven desde afuera.

### 5.2 Suscripción del footer
- **Dónde:** en el footer de todas las páginas que llevan el footer del sitio.
- **Campo:** email, con etiqueta "Email" y placeholder "Enter your email", obligatorio.
- **Botón:** "Subscribe".
- **A dónde envía:** formulario de Elementor Pro por AJAX (`post_id=6715`, `form_id=4bdfbdb6`). No se sabe desde afuera si está conectado a una herramienta de email marketing. **No se envió ninguna prueba.**

### 5.3 Popup "Let's Find Your Perfect Fit" — talla de anillo (id 9681)
- **Se abre desde** la ficha de producto, con el link gris "Can’t find your ring size? Contact our team, we can custom-make it just for you." (Helvetica 400 17 px `#A7A7A7`, 12 px en M).
- **Caja:** 640 × 571 px, en 2 columnas.
  - **Izquierda:** h2 "Let's Find Your Perfect Fit" (Helvetica 500 40 px, negro) y el texto "We love creating custom pieces! Because specialty sizes require a custom quote, please tell us what you’re looking for, and a member of our team will be in touch with a price and timeline."
  - **Derecha:** el formulario.
- **Formulario** (etiquetas visibles arriba de cada campo; campos de 272 px):

| Etiqueta | Tipo | Placeholder | Obligatorio |
|---|---|---|---|
| Your Name | texto | "Your Name" | no |
| Email | email | "Email" | **sí** |
| Phone | texto | "Phone" | no |
| Your Ring Size | select: "5", "5.5", "9.5", "10", "Other..." | — | no |
| (sin etiqueta) | texto | "Enter your ring size" | no |
| **Send** | submit | | |

- **Campo oculto:** el nombre del producto (p. ej. `Lux`).
- **Estilo:** campos con borde de 1 px `#CED4DA`, sin radio y padding 8.8 / 11.2 px. Botón "Send" con fondo `#10271E`, texto `#F5F1EE`, Helvetica 18 px y sin radio.
- **A dónde envía:** formulario JupiterX/Raven por AJAX (`post_id=9681`, `form_id=9959840`). Las acciones se configuran en WordPress.

### 5.4 Formulario de Custom Jewelry — cotizador "Start My Design" (mkt.lalostylings.com)

Es un `<dialog>` modal a **pantalla completa** con fondo `#FAF7F2`. Lleva el logo compacto arriba, un botón de cerrar circular blanco, una barra de progreso y el texto "Step N of 4". Lo abre cualquier link `#start`. **Se recorrió hasta el paso 4 sin enviarlo.**

| Paso | Título | Subtítulo | Tipo | Opciones (literal) |
|---|---|---|---|---|
| 1 | "What brings you here?" | "Tell us what inspired your piece." | Tarjetas (avanza al hacer clic) | Engagement — "Proposal ring" · Wedding — "Bands and rings" · Anniversary — "A love milestone" · Birthday — "A meaningful gift" · Quinceañera — "Her big moment" · Graduation — "A lasting achievement" · Just for me — "Personal collection" · Corporate gifts — "Your logo" · Other — "Tell us more" |
| 2 | "What are you looking for?" | — | Tarjetas con ícono de línea | Ring · Engagement ring · Wedding band · Bracelet · Necklace or pendant · Earrings · Not sure yet |
| 3 | "Tell us about your vision" | — | Área de texto | Placeholder "Describe your idea: the occasion, the style, any details that inspire you..." |
| 4 | "Where can we reach you?" | "One of our master jewelers will get back to you within 24 hours. Free consultation, no obligation." | Datos de contacto | "Name *" (obligatorio), "Email *" (obligatorio, con el mensaje de validación "Please enter a valid email."), "Phone" (opcional) |

- **Estilo de las tarjetas:** fondo blanco, borde de 1 px `rgba(30,30,28,0.1)`, radio de 18 px.
- **Navegación:** "← Back" (píldora con borde) y "Continue →". El último paso termina con **"Send My Project"** (píldora con fondo `#10271E` y texto crema).
- **A dónde envía:** `POST /api/contact` en `mkt.lalostylings.com`, en JSON con `occasion`, `lookingFor`, `vision`, `name`, `email` y `phone`. Si sale bien, se envía el evento `quote_submitted` (con `occasion` y `looking_for`) al `dataLayer` de Google Tag Manager. El borrador se guarda en `sessionStorage`.
- **Pantalla de éxito** (dentro del mismo modal; **no** redirige a `/thankyoupage/`):
  - Título "Your Project Is On Its Way".
  - Texto: "Thank you. One of our master jewelers is already reading through your idea. You’ll hear back from us within 24 hours with first thoughts on your piece, and answers to anything you’re still wondering about. No obligation, no pressure. Just the beginning of something made only for you."
  - Nota: "Keep an eye on your inbox, and check your spam folder just in case."
  - Botón "Close".
- **Error:** "Something went wrong sending your request. Please try again."

### 5.5 Popup "START YOUR PROJECT" (id 3775) — roto
El botón del header de `/thankyoupage/` intenta abrir este popup, pero el popup **no existe en la página** y el clic no hace nada.

### 5.6 Login y registro (`/login-register/` y `/my-account/`)
- **Login:** "Email or Username" (texto, obligatorio), "Password" (obligatorio), "Remember me" (casilla) y el botón "SIGN IN".
- **Registro:** "Email" (obligatorio), "Full Name" (obligatorio), "Password" (obligatorio), "Confirm password" (obligatorio) y el botón "Register".
- **A dónde envía:** formularios JupiterX/Raven por AJAX. "Forgot password?" lleva a `wp-login.php`.

### 5.7 Filtros y orden de la tienda
Ver §6.1.

---

## 6. Plantillas de tienda

### 6.1 Plantilla de archivo (shop, categoría y marca)

La usan `/shop/`, `/product-category/*` y `/brand/*`. `/new-arrivals/` la imita.

**Sección 1 — Encabezado:**
- Fondo blanco y padding de 58 px (16 px en M).
- h2 con el nombre del archivo ("Shop All Jewelry", "New Arrivals", "Traditional", …): Helvetica 300, **60/60 px también en móvil**, color `#10271E`. En /shop/ y en las categorías, el h2 **enlaza a un producto** (`/product/caermare/`).
- Migas de pan en DM Sans 400 12 px `#10271E`, con "/" como separador: "Home" → `/` · "Products" → `/shop/` (solo en algunas) · nombre actual sin link.

**Sección 2 — Cuerpo:** fila con 30 px de separación (columna en M) y 58 px de padding inferior.

- **Barra lateral de filtros** (284 px, 20 % del ancho):
  - Fondo `#F5F1EE`, padding de 29 / 29 / 29 / 58 px. En M ocupa el ancho completo y queda **encima** del grid; no es un panel desplegable.
  - "Filter By:" en Helvetica 400 16 px `#54595F`.
  - Debajo, un bloque con línea superior de 1 px `rgba(161,140,121,0.58)` y 3 filtros. Cada filtro tiene un título (Helvetica 500 14 px `#212529`) y un desplegable con casillas que muestra "Select":

| Filtro | Atributo | Opciones (en /shop/) |
|---|---|---|
| Shape | `pa_center-shape` | Emerald Cut, Oval Cut, Pear Cut, Princess Cut, Round Cut |
| Material | `pa_material` | Platinum, Rose Gold 14K, Rose Gold 18k, White Gold 14k, White Gold 18k, Yellow Gold 14k, Yellow Gold 18k |
| Gemstone | `pa_gemstone` | Blue Sapphire, Colombian Emerald, Diamond, Emerald, Green Tsavorite, Peach Tourmaline, Peridot, Pink Tourmaline, Sapphire, Topaz, Tourmaline, Yellow Beryl |

- **Barra superior del grid:** "filtros activos" y "Remove filters" (ocultos hasta que se aplica un filtro) y, a la derecha, el select de orden. Opciones: "Sort...", "Price: Low to High", "Price: High to Low", "By date from lowest to highest", "By date from highest to lowest" (Helvetica 14 px).
- **Grid de productos:** E con **4 columnas** de unos 282 px **sin separación** (las tarjetas se tocan); M con 1 columna. Usa la tarjeta de §6.3. Las imágenes miden 280 × 280 px (1:1).
- **Paginación:** numérica ("Previous / Page 1 / Page 2 / Next") cuando hay muchos resultados.
- **Estado vacío:** "Sorry, nothing to see here..." en sistema 16 px.

### 6.2 Plantilla de ficha de producto (ejemplo: **Lux**, `/product/lux/`)

**Sección 1 — Producto.** En E es una fila con 40 px de separación y padding de 0 / 115 / 29 / 0 px (la galería toca el borde izquierdo). En M todo se apila.

**Columna izquierda** (642 px, 45 %):
1. **Galería:**
   - Imagen principal de 642 × 642 px (1:1). Al hacer clic abre la imagen grande (lightbox): `https://lalostylings.com/wp-content/uploads/2026/11/IMG_1719.png`.
   - Fila de miniaturas horizontales de 99 × 99 px (`cover`), con 10 px de separación (en Lux se ven 3).
   - Imágenes: `…/2026/11/IMG_1719-300x300.png` y `…/2026/11/IMG_1874-300x300.png`. **Se sirve la versión de 300 px estirada a 642 px.**
2. **Migas:** "Home" → `/` / "Products" → `/shop/` / "Lux" (DM Sans 400 16 px `#10271E`), debajo de la galería y alineadas a la izquierda.

**Columna derecha** (642 px, padding superior de 40 px; 23 px de padding en M), con 15 px entre bloques:
1. **Título (h2):** "Lux" en Cormorant Unicase **100**, 46/55 px en E (50/60 en M), sin mayúsculas, `#10271E`.
2. **Meta:** "Sku: L1437" · "Type: New Arrivals" (link a la categoría). Las etiquetas van en DM Sans 700 12 px `#111` y los valores en DM Sans 12 px.
3. **Precio:** "$2,775.00" en sistema 400 22 px `#111`.
4. **Divisor:** línea negra de 1 px a unos 60 % del ancho.
5. **"Description"** (h2, Helvetica 400 18 px `#212529`) y 3 bloques de ícono de línea (46 px) + texto (Helvetica 300 12 px `#717171`). Íconos y textos:
   - "Proudly Made in the USA" — `https://lalostylings.com/wp-content/uploads/2025/04/Mesa-de-trabajo-1.png`
   - "Price includes center stone" — `…/2025/04/Mesa-de-trabajo-2.png`
   - "Made with Solid Gold" — `…/2025/04/Mesa-de-trabajo-3.png`
6. **Acordeón "Features":** caja con borde gris, título en sistema 700 16 px y chevron. Contenido de Lux: "10 x 7 mm Blue Oval Lab Diamond".
7. **Agregar al carrito:**
   - Fila con la etiqueta "Material" (sistema 700 16 px `#10271E`) y un select de 503 × 52 px con borde de 1 px `#CED4DA`, sin radio, y opciones "Choose an option" y "Yellow Gold 14k".
   - Debajo, el campo de cantidad (60 × 36 px) y el botón "Add to cart" con ícono de carrito (571 × 52 px, fondo `#10271E`, texto `#F5F1EE`, Helvetica 16 px, sin radio). El botón **aparece deshabilitado** (opacidad 0.5, gris verdoso) hasta que se elige una variante.
8. **Pago exprés:** botones de **Apple Pay** y **Google Pay** de Stripe en 2 columnas, negros y de 48 px de alto.
9. **Link al popup de talla:** "Can’t find your ring size? Contact our team, we can custom-make it just for you." → popup §5.3.
10. **"Share"** (Helvetica 500 18 px) con íconos de WhatsApp, Pinterest, Facebook y Telegram.

**Sección 2 — "New Arrivals" (relacionados):**
- Fondo blanco y padding superior de 58 px.
- h2 "New Arrivals": Helvetica 300 40 px `#10271E`, alineado a la izquierda en E y centrado en M. **Enlaza al producto actual.**
- Carrusel de productos igual al de la home (5 visibles en E, 1 en M, autoplay cada 2 s). En Lux muestra: Laetus, Roseus Fulgor, Marmor Viride, Pyricym, Sphaera y Duopirum.

**Sección 3:** contenedor vacío de 0 px de alto.

> La ficha de Trili (`/product/no-title/`) tiene exactamente la misma estructura. No se encontró un botón de wishlist dentro de la ficha; el único acceso a la wishlist es el ícono del header.

### 6.3 Tarjeta de producto (componente)

Se usa en el carrusel de la home, en el grid de archivo y en los relacionados.
- **Contenedor:** es un link a la ficha. Mide 272 × 405 px en un carrusel de 5. No tiene radio.
- **Imagen:** marco cuadrado de 272 × 272 px con **borde de 1 px negro**. La imagen es 1:1, con radio de 4 px, sobre fondo blanco.
- **Bloque de texto**, con padding de 16 / 22 px y bordes de 1 px negros a los lados y abajo:
  1. Nombre: **Manrope 400 24/24 px, mayúsculas**, `#10271E`.
  2. Nombre otra vez: Manrope 400 12/12 px, mayúsculas, `#10271E`. **Es un subtítulo que duplica el nombre.**
  3. Precio: Work Sans 500 13 px `#10271E`, p. ej. "$2,775.00".
- **Hover:** sin efecto visible.

---

## 7. FAQ completa

### 7.1 FAQ del sitio principal (`/about/#faqs`) — literal

> Las respuestas se copiaron **tal cual**. Varias incluyen párrafos de análisis o comentario redactados para uso interno, que no están dirigidos al cliente (p. ej. "This foundational information addresses one of the most common customer queries…"). Se dejaron sin tocar, como pide el inventario, y se marcan como problema en §9.

#### ORDER & PAYMENT PROCESSING

**Q: What forms of payment do you accept?**

LALO Stylings accepts a wide range of major credit cards, including Visa, MasterCard, American Express, and Discover. For added convenience, customers also have the option to utilize alternative payment portals such as Shop Pay or PayPal. This foundational information addresses one of the most common customer queries regarding purchasing, ensuring immediate clarity on accepted payment methods and facilitating a smooth checkout process. By offering a variety of widely recognized payment options, LALO Stylings aims to maximize customer convenience and reduce instances of cart abandonment, aligning with standard e-commerce best practices.

**Q: Why was my order canceled without notice?**

LALO Stylings' platform is equipped to identify orders that may appear fraudulent. If an order is canceled within 48 hours without prior notification, it is typically due to potential fraudulent activity. Furthermore, LALO Stylings reserves the right to cancel an order in cases of pricing or listing errors, and customers will be notified of such cancellations via email. This policy addresses a potentially frustrating customer experience—that of an unexpected cancellation—by providing clear reasons and outlining the company's protocol. This approach protects LALO Stylings from financial losses due to fraud and ensures the accuracy of its pricing, thereby maintaining business integrity. Communicating the reasons for cancellation, even if after the fact for fraud-related issues, is vital for managing customer relations effectively.

#### PRODUCT & PACKAGING

**Q: How long does it take for your jewelry to be made? When can I expect my order?**

All pieces from LALO Stylings are meticulously handcrafted in their studio located in Los Angeles, California. The creation of jewelry may take up to 1 week to complete, with an additional transit time of up to 1 week. Certain select styles might require up to 2 weeks for completion, and this will be clearly indicated on the respective product page. Should a customer require their order by a specific date, they are encouraged to note this date in the comments section during checkout or to send an email to support@lalostylings.com, or call 213 572 7497, to inquire about expedited shipping options. LALO Stylings is committed to doing its utmost to accommodate such requests.

This crucial FAQ sets clear customer expectations regarding production and delivery times, particularly important for handcrafted items. By explicitly stating production times and offering various options for expedited shipping or readily available in-stock items, LALO Stylings effectively manages customer expectations, thereby preventing dissatisfaction stemming from perceived delays. The consistent emphasis on pieces being "handcrafted in Los Angeles, California" and the "made to order" process, coupled with specific production timelines and limitations on customization or trade-ins, indicates that LALO Stylings positions itself as a purveyor of unique, high-quality, artisanal products rather than mass-produced items. This focus on craftsmanship and exclusivity implies a premium pricing strategy and aims to attract a specific market segment of customers who value unique, ethically produced items and are willing to await their creation. This strategic positioning is instrumental in building a strong brand identity and fostering customer loyalty.

**Q: Can I request a custom size if I don't see it as an option?**

If a specific ring size or necklace length is not readily available as an option on lalostylings.com, customers are invited to reach out and submit a request. The LALO Stylings team will exert its best efforts to accommodate such requests and will confirm the feasibility of the customization. It is important to note that fees may be associated with custom sizing or resizing services. Items featured within the sale collection are sold as-is and cannot be modified or resized. This policy addresses inquiries about product customization, a common request for jewelry and styling items. Offering custom sizing, where feasible, enhances customer satisfaction and broadens the potential market for LALO Stylings. Clearly stating the limitations, such as for sale items, and the potential for associated fees effectively manages customer expectations.

**Q: What does "made to order" mean?**

The term "made to order" signifies that each piece of jewelry is crafted specifically for the individual customer. As all jewelry is handcrafted, these pieces can require up to 2-3 weeks for completion. Importantly, "made to order" does not imply that these pieces are final sale; customers retain the right to submit a return request if they are not satisfied with their purchase. However, specific exclusions apply: items with special sizing, sale items, custom engraving, and personalized letter pieces are considered final sale. Defining "made to order" reinforces LALO Stylings' dedication to craftsmanship and personalized service. Clarifying the return policies for such items, along with their specific exceptions, is vital for maintaining consumer confidence and ensuring compliance with retail regulations.

**Q: Are the pictures online to scale?**

The pictures displayed on lalostylings.com are not necessarily to scale, though LALO Stylings endeavors to represent them as closely as possible to their actual size. For precise understanding, detailed dimensions for each piece are included in the descriptions on the respective product pages. Additionally, the brand strives to incorporate lifestyle shots of the pieces, allowing customers to view them worn on a model. For any specific questions regarding the size of a particular piece, customers are encouraged to contact LALO Stylings via email at support@lalostylings.com or by calling 213 572 7497. This addresses a common challenge in online retail where product images can sometimes be misleading regarding actual size. By being transparent about image scale, LALO Stylings effectively manages customer expectations and aims to reduce returns resulting from size discrepancies. Providing multiple avenues for clarification, including detailed dimensions, lifestyle shots, and direct contact information, demonstrates a commitment to accurate product representation.

**Q: What quality are the diamonds you use in your pieces?**

Generally, the diamonds incorporated into LALO Stylings' pieces range from G-H in color and VS-SI1 in clarity. This specification does not encompass styles found in the "One of a Kind" collection, which feature unique diamonds. For precise details regarding any specific piece, customers should refer to the information provided on the individual product pages. Providing specific diamond quality standards, including color and clarity, establishes LALO Stylings' commitment to utilizing reputable materials. This transparency builds trust with customers and appeals to discerning buyers who prioritize quality and clear information in their purchases.

**Q: I lost one of my earrings. What can I do?**

Should a customer lose one of their earrings, they can reach out via email to support@lalostylings.com or by calling 213 572 7497 to inquire about a replacement. If a replacement earring can be crafted, the LALO Stylings team will communicate the subsequent steps and the total cost associated with the replacement. Given that pieces are handcrafted, certain styles may exhibit slight variations in size. In some instances, LALO Stylings may request that the customer send the remaining mate to them to ensure a proper match for the new set. It is important to note that LALO Stylings does not cover any shipping fees associated with the replacement service. This policy addresses a specific customer service scenario common with jewelry purchases. Offering replacement services, even with associated costs, demonstrates LALO Stylings' commitment to customer support and the longevity of its products. The acknowledgement of handcrafted variations and the potential need for the original mate further highlights the artisanal nature of the brand's offerings.

**Q: Can I trade in or customize my old LALO Stylings jewelry?**

At this time, LALO Stylings does not operate a trade-in program and is unable to rework or customize existing LALO Stylings pieces. This policy clarifies the limitations on product customization and trade-ins. It helps LALO Stylings maintain strict control over its design integrity, production standards, and material sourcing, ensuring that all pieces sold meet their current brand specifications and quality benchmarks.

**Q: Can you use my personal gemstones in a LALO Stylings design?**

No, LALO Stylings cannot incorporate personal diamonds or any other gemstones provided by customers into their existing designs. This policy sets clear boundaries regarding the use of customer-provided materials in custom designs. It protects LALO Stylings from potential liabilities related to the quality or origin of customer-supplied materials and ensures consistency in their product offerings and adherence to their established material standards.

**Q: How is your jewelry packaged?**

LALO Stylings offers customers two distinct packaging options at checkout: Premium Branded Packaging or Eco-Conscious Basic Packaging. The Premium Branded Packaging includes a LALO Stylings suede jewelry pouch nestled inside a LALO Stylings branded box, enveloped in tissue paper. If an order contains multiple items and the customer does not specify that each item requires its own box, more than one piece may be placed in a single box at the discretion of LALO Stylings, depending on the size of the items. To specify how items should be shipped, customers should enter their requests in the comments section during checkout or communicate them via email to support@lalostylings.com or by calling 213 572 7497. The Eco-Conscious Basic Packaging, a minimalist alternative, ensures jewelry arrives securely inside a LALO Stylings pouch with tissue for protection. This option is designed to help reduce waste, and all paper components are fully recyclable.

This detailed information on packaging options is important for customers considering gifting or those with environmental consciousness. Offering dual packaging options allows LALO Stylings to cater to diverse customer preferences – those seeking a premium unboxing experience and those prioritizing sustainability. This demonstrates flexibility and responsiveness to current market trends. While LALO Stylings emphasizes its handcrafted nature and specific production processes, it also exhibits flexibility through options like inquiries for expedited shipping, requests for custom sizing (where feasible), and the provision of dual packaging choices. This balance between maintaining brand integrity and accommodating customer needs is evident.

This balanced approach enables LALO Stylings to deliver a personalized customer experience without compromising its core operational model or brand standards. It suggests a strategic understanding that while artisanal quality is paramount, customer flexibility and choice are equally important for overall satisfaction, potentially leading to increased customer satisfaction and repeat business.

#### PRIVACY

**Q: What is your privacy policy?**

LALO Stylings is committed to not selling, sharing, or trading any information provided by customers with a third party. Any information collected is utilized solely to enhance the shopping experience and to inform customers via email about promotions and upcoming sales. Should customers prefer not to receive these emails, they have the option to opt out by adjusting their Email Notifications status. This can be done by logging into their account on lalostylings.com, navigating to "MY ACCOUNT," clicking on "Subscribe or unsubscribe from newsletters" (located under Email Notifications), unchecking the relevant box, and then clicking "UPDATE". This fundamental policy statement directly addresses customer concerns about data privacy and how their personal information is handled. A clear and strong privacy policy builds trust with customers, assuring them that their personal data is protected and used responsibly by LALO Stylings, which is critical for any online business.

**Q: Is my transaction safe?**

All order information transmitted to lalostylings.com is encrypted. LALO Stylings safeguards online transactions by employing Secure Sockets Layer (SSL) technology. This addresses a critical security concern for online shoppers: the safety of their financial transactions. Explicitly stating the use of SSL technology provides technical assurance to customers that their sensitive information, such as credit card details, is encrypted and secure during transmission, thereby bolstering confidence in LALO Stylings' e-commerce platform. The explicit statements about not selling or sharing customer data and the use of SSL technology for transaction encryption underscore a proactive commitment to customer data privacy and transactional security. This commitment forms a foundational element for building and maintaining customer trust in the digital age. Explicitly stating a "no selling/sharing" policy goes beyond mere compliance; it represents a strong ethical stance designed to reassure customers. Mentioning SSL is not just a technical fact; it directly answers the implicit question of "Is my credit card safe?" and signals adherence to industry security best practices. For LALO Stylings, adopting these clear privacy and security statements is paramount for establishing credibility and encouraging online transactions. It demonstrates a comprehensive understanding of the critical role of data protection in e-commerce, which can differentiate LALO Stylings in a competitive market and foster customer loyalty by ensuring peace of mind regarding their personal and financial information.

### 7.2 FAQ de la landing de Custom Jewelry (mkt.lalostylings.com, sección "BEFORE YOU ASK") — literal

**Q: How much does a custom ring cost?**

It depends entirely on the stone and the design, which is why we don't publish prices. It would be like quoting a suit without taking measurements. What we can tell you is this: because we're the workshop, you're not paying a retail markup. The same budget that buys a ring at a traditional jeweler buys a noticeably better stone here. Tell us your range and we'll show you exactly what's possible within it, no obligation.

**Q: How long does it take?**

Most pieces are ready within two to four weeks from the moment you approve the design. If you have a date in mind, a proposal or an anniversary, tell us early and we'll work to that timeline.

**Q: What if I don’t like the design?**

You never get to that point. Before anything is made, you see a photorealistic 3D model of your piece, and we adjust it as many times as needed: the stone, the setting, the metal, the proportions. Nothing is crafted, and you're not committed, until you approve that design.

**Q: I don’t know anything about diamonds. Is that a problem?**

Not at all. Most of our clients arrive exactly the same way, and that's what the consultation is for. We'll walk you through cut, clarity and color in plain language, and more importantly, which of those things you actually see with the naked eye and which ones only raise the price. You'll make the decision knowing exactly what you're buying.

**Q: Can you work with a stone or a ring I already have?**

Yes, and it's some of our favorite work. We can reuse stones from an inherited piece, melt down old gold, or build something entirely new around an element that already means something to you. Some of the pieces we're proudest of started out sitting in a drawer.

**Q: Do I have to come to the studio?**

You don't. We can run the whole process over video and messages, and we ship insured across the United States. That said, if you're in Los Angeles, you're welcome to visit the workshop. Seeing where and how your piece is made changes the experience entirely.

---

## 8. Sistema visual

Todo sale de estilos computados del sitio principal. El sistema de la landing mkt, que es distinto, se resume en §8.9.

### 8.1 Paleta de colores

**Colores globales definidos en el kit de Elementor:**

| Token | Hex | Uso real observado |
|---|---|---|
| Primary | `#10271E` | Verde bosque muy oscuro. Es **el color de marca**: botones primarios, fondo del footer, títulos de sección, nombres y precios de producto, bordes de cajas destacadas, fondo de la página Social y del header de Thank You |
| Cream (`997078a`) | `#F5F1EE` | Crema cálido: texto sobre fondos oscuros (footer, hero), fondo de la barra de filtros, botón Subscribe, texto del botón Add to cart |
| Accent | `#A18C79` | Taupe o bronce: pestaña activa del login, hover del link de login, borde del botón "START YOUR PROJECT"; al 58 % de opacidad, línea de los filtros |
| Text | `#2D2C29` | Casi negro cálido: texto del botón Subscribe. Está definido como color de texto, pero **casi no se usa** |
| Secondary | `#54595F` | Gris pizarra: "Filter By:", pestaña inactiva del login |
| Light (`c714572`) | `#E9E5E2` | Definido, sin uso relevante observado |
| Border (`92f4ef3`) | `#E3E3E3` | Línea inferior del header |
| White / Black | `#FFFFFF` / `#000000` | Fondos y bordes de tarjeta y divisores |

**Colores que aparecen sin ser globales**, porque vienen del tema, de Bootstrap o están puestos a mano:

| Hex | Uso |
|---|---|
| `#212529` | El color de texto **real** de la mayoría de los párrafos y títulos (es el valor por defecto de Bootstrap del tema) |
| `#007BFF` | Azul por defecto de Bootstrap en links sin estilo y en el botón "Return to shop"; en hover pasa a `#0056B3`. **Fuera de marca** |
| `#69727D` | Bordes de campos del popup de consulta y del ícono de carrito |
| `#CED4DA` | Bordes de inputs y selects en la ficha de producto y en el popup de talla |
| `#D6D6D6` | Líneas del acordeón del FAQ |
| `#D9534F` | Badge del contador del carrito |
| `#111111` | Meta y precio de la ficha |
| `#717171` / `#A7A7A7` | Textos atenuados de la ficha |
| `#F1F2F3` | Fondo de la pestaña inactiva del login |
| `rgba(0,0,0,0.54)` | Fondo del botón "Schedule a Consultation" |
| `rgba(0,0,0,0.8)` / `rgba(0,0,0,0.94)` | Overlay de los popups / panel del menú móvil |
| `rgba(16,39,30,0.8)` | Capa verde sobre la imagen del hero de Thank You |

### 8.2 Tipografía

**Familias cargadas:** 7 de Google Fonts, autoalojadas por Elementor: Roboto, Roboto Slab, **Cormorant Unicase**, **Work Sans**, **Manrope**, **Libre Franklin** y **DM Sans**. Además se usan **Helvetica** y la **fuente del sistema** (`-apple-system, system-ui, Segoe UI…`) como texto por defecto. Las fuentes globales del kit (Roboto y Roboto Slab) **casi no se usan**.

Durante la prueba, el navegador marcó con error la carga de Work Sans 400/500, Manrope 300/400 y Roboto 500 (ver §9).

**Rol de cada familia:**

| Familia | Rol |
|---|---|
| **Cormorant Unicase** (100, 200, 300, 500, 700) | Display y títulos de marca. Casi siempre en **mayúsculas** y en pesos muy finos (100–300) |
| **Helvetica** (200, 300, 400, 500) | Párrafos de marketing (300), títulos de archivo (300 60 px), textos de la ficha y menú principal (400 12 px en mayúsculas) |
| **Fuente del sistema** (400, 500, 700) | Por defecto en todo lo que no tiene fuente asignada: About, FAQ, Legals, pestañas, precio de la ficha |
| **Work Sans** (400, 500) | Botones (400, 12–14 px, mayúsculas) y precios de las tarjetas (500 13 px) |
| **Manrope** (300, 400) | Nombres en las tarjetas (400 24 / 12 px en mayúsculas), títulos del footer (300 20 px), títulos de los tiles de categoría |
| **DM Sans** (400, 700) | Links del footer (14 px), migas de pan (12–16 px), botón Subscribe, meta de la ficha |
| **Libre Franklin** (400) | Menú y botón de login del header sticky (12–14 px) |

**Jerarquía real de títulos.** **El sitio no usa h1 en ninguna página de WordPress**: todos los títulos son h2 (o h3), incluido el nombre del producto. Por eso se describe por rol y no por etiqueta:

| Rol | Familia / peso | Tamaño / interlineado E | M | Mayúsculas | Color |
|---|---|---|---|---|---|
| Display gigante (nombre de colección) | Cormorant Unicase 300 | 110/110 ("RISTIC"), 80/72 ("HEARTS CROSSING") | 76 / 46 | según el texto | blanco |
| Hero | Cormorant Unicase 200 | 60/52 | 40/36 | sí | `#F5F1EE` |
| Título de banner o bloque | Cormorant Unicase 300 | 58–60 / 58–60 | 30–44 | sí | `#212529` / `#F5F1EE` |
| Título de tarjeta del hero | Cormorant Unicase 200 | 40/40 | 30/30 | sí | `#10271E` |
| Título de sección (con líneas) | Cormorant Unicase **100** | 26/26 | 22–28 | sí | `#10271E` |
| Título de beneficio (h3) | Cormorant Unicase 500 | 18/21.6 | 18 | sí | `#212529` |
| Título de producto (ficha) | Cormorant Unicase 100 | 46/55 | 50/60 | no | `#10271E` |
| Título de archivo | Helvetica 300 | 60/60 | 60/60 | no | `#10271E` |
| Título de relacionados | Helvetica 300 | 40/40 | 40 | no | `#10271E` |
| Títulos de FAQ y Legals | Sistema 500 | 32/32 · 70/70 | igual | según el texto | `#212529` |

**Valores por defecto del tema** (los toma cualquier hN sin estilo): h1 40/48, h2 32/38.4, h3 28/33.6, h4 24/28.8, h5 20/24 y h6 16/19.2. Todos en sistema 500, color `#212529`, con margen inferior de 8 px.

**Cuerpo de texto:**
- Marketing: Helvetica 300 16/24 px en E y 14/20 px en M.
- Párrafo largo de la home: 16/28 px con letter-spacing de 1 px.
- Por defecto: sistema 400 16/24 px, color `#212529`, margen inferior de 16 px.

**Botones:** Work Sans 400, 12 px (hero) o 14 px (secciones), en mayúsculas, sin letter-spacing extra. Excepciones: "Schedule a Consultation" y "Explore" van en sistema 15 px sin mayúsculas; "SIGN IN" va en Cormorant Unicase 700 18 px.

**Interlineado:** los títulos de display usan un interlineado igual o **menor** que el tamaño (1.0 o 0.87, p. ej. 60/52). El cuerpo usa 1.5.

### 8.3 Botones

| Variante | Normal | Hover | Dónde |
|---|---|---|---|
| **Primario oscuro** | Fondo `#10271E`, texto blanco, borde de 1 px (blanco sobre imagen o `#10271E` sobre blanco), padding 12 / 24 px, radio 0 | Fondo transparente, texto y borde `#10271E` (en el hero). "ABOUT US" no cambia | Hero, "ABOUT US", "SIGN IN" (radio 3 px), "Add to cart" (52 px de alto), "Contact Us" y "Send" |
| **Primario claro** | Fondo `#F5F1EE`, texto `#10271E`, borde de 1 px `#10271E` o `#A18C79` | — | "RETURN TO HOMEPAGE", "START YOUR PROJECT", "Subscribe" (borde de 3 px) |
| **Translúcido sobre imagen** | Fondo `rgba(0,0,0,0.54)`, texto blanco, borde de 1 px blanco | sin cambio | "Schedule a Consultation" |
| **Texto** | Sin fondo ni borde, texto blanco | — | "Explore" |
| **Pestaña** | Activa `#A18C79` / inactiva `#F1F2F3`, padding 15 / 35 px | — | Login / Signup |

- **Radio:** 0 en casi todo; 3 px en los botones de formulario.
- **Transiciones:** 0.3 s `ease` en los botones de Elementor y 0.5 s en los botones Raven.

### 8.4 Links y estados

- **Menú principal:** Helvetica 12 px, mayúsculas, negro. **Sin cambio en hover.**
- **Login del header:** pasa a `#A18C79` en hover.
- **Footer:** DM Sans 14 px `#F5F1EE`. **Sin cambio en hover.**
- **Links sin estilo:** usan el azul de Bootstrap `#007BFF` (hover `#0056B3`), p. ej. los tiles de categoría y algunos links de contenido.
- **Subrayado:** ningún link lo tiene, ni en estado normal ni en hover.
- **Foco:** contorno azul por defecto del navegador (se ve en el botón de cerrar de los popups).

### 8.5 Espaciado entre secciones

- **Títulos de sección con líneas:** padding vertical de 43 px (3 % de 1440); en M, 12 px.
- **Bloques de contenido:** padding de 58 px (4 %), 86 px (6 %) o 115 px (8 %) a los lados en escritorio. En M bajan a 4–31 px.
- **Separación por defecto entre widgets:** 20 px. Variaciones: 30 px entre paneles de colección, 50 px en el split de "A CRAFTED JOURNEY" y **2 px** entre tiles de categoría.
- **Márgenes entre secciones:** casi no hay; las secciones van pegadas. Las excepciones son los 86 px antes del banner CTA y los 86 px de padding inferior en "THE EXPERIENCE".

### 8.6 Ancho máximo del contenido

- **El sitio principal no usa contenedor centrado:** todas las secciones van a ancho completo (`max-width: 100%`) y el aire lateral sale de paddings en porcentaje.
- **Excepciones:** el texto del About (912 px), Legals, Cart y las cajas de login (1140 px, 662 px y 648 px) y Sale (1400 px).
- **Landing mkt:** contenedor de **1180 px** (1320 px en "What We Create") con 32 px de padding lateral.

### 8.7 Bordes y sombras

- **Bordes:**
  - Líneas finas de 1 px: negras en tarjetas de producto y divisores de título, `#10271E` en la caja de "A CRAFTED JOURNEY", `#E3E3E3` en el header y `#F5F1EE` o `#212529` en el footer.
  - Inputs: `#CED4DA` o `#69727D`.
- **Radio:** 0 en todo el sitio. Excepciones: 4 px en las imágenes de producto, 3 px en los campos y botones de formulario y 20 px en las esquinas inferiores de una sección de Thank You.
- **Sombras:** **solo en la caja de los popups** (`rgba(0,0,0,0.2) 2px 8px 23px 3px`). No hay sombras en tarjetas, header ni menús.

### 8.8 Animaciones y movimiento

- **Animaciones de entrada:** ninguna.
- **Carruseles:** hero con autoplay cada 5 s y productos cada 2 s, ambos en bucle con transición de 500 ms.
- **Videos de fondo:** autoplay, sin sonido y en bucle (colecciones de la home y hero de mkt).
- **Parallax:** imagen de fondo fija (`background-attachment: fixed`) en el banner CTA de la home, solo en escritorio.
- **Tiles de categoría:** zoom de la imagen a 1.18× en hover (1.5 s) y transición de 1 s en el título.
- **Header sticky:** aparece al hacer scroll hacia abajo.
- **Popups:** aparecen sobre un overlay negro al 80 %.
- **Menú móvil:** panel negro a pantalla completa.
- **Transiciones generales:** 0.3 s `ease`.

### 8.9 Sistema visual de la landing mkt (referencia)

Es más moderno y consistente que el del sitio principal; puede servir de punto de partida para el rediseño.
- **Colores:** crema `#FAF7F2`, verde `#10271E`, tinta `#1E1E1C`, tinta atenuada al 62 % y crema atenuada al 72 %.
- **Tipografía:** Cormorant Unicase 300 para títulos en mayúsculas (54/56.7 px en sección y 60 px en el hero, con letter-spacing de 0.02 em) y Arimo 400/500 para el texto (15–17 px, interlineado de 1.65).
- **Eyebrows:** Arimo 500 13 px.
- **Botones:** píldora de 999 px de radio, con padding 16 / 42 px.
- **Tarjetas:** radio de 18 px.
- **Ritmo vertical:** 120 px por sección.
- **Contenedor:** 1180 px.

---

## 9. Problemas encontrados

### 9.1 Links rotos o vacíos
1. **Tile "Wedding Bands"** (home S5) → `http://wedd/`: dominio inexistente.
2. **Tile "Engagement Rings"** (home S5) → `#`: no lleva a ningún lado.
3. **"NEWEST PIECES"** (`/m/`) → `http://xn--la-yja/`: dominio inexistente.
4. **Footer CLIENT CARE:** "Send Whatsapp", "Send an Email" y "Call Us" no tienen link.
5. **Footer Follow Us:** Pinterest, Facebook y TikTok no tienen link; solo Instagram funciona. En `/m/`, el ícono de Facebook tampoco tiene link.
6. **Anclas de `/legals/`:** `#shipping`, `#Returns`, `#privacy` y `#repairs` no existen. Desde el footer siempre se abre la pestaña "Terms", y **no hay ninguna sección de Privacy Policy** en Legals.
7. **"Privacy Policy / Legal Notice"** en la barra legal del footer es texto plano, sin link.
8. **Botón "START YOUR PROJECT"** (`/thankyoupage/`): abre un popup que no existe, así que no hace nada.
9. **Menú de `/thankyoupage/`:** apunta a `/custom-jewelry/#services` y `#creations`, que no existen en la landing (allí se llaman `#what-we-create` y `#gallery`).
10. **"Collections"** del menú → `#`.
11. **Títulos de archivo que enlazan a un producto:** el h2 de `/shop/` y de las categorías enlaza a `/product/caermare/`.
12. **"New Arrivals"** de la ficha de producto enlaza a la misma ficha.
13. **Destinos de login distintos:** "LOGIN / REGISTER" lleva a `/my-account/` en el header principal y a `/login-register/` en el header sticky.

### 9.2 Contenido duplicado, inconsistente o de relleno
1. **Texto de Hearts Crossing duplicado:** el panel de la home repite la descripción de Ristic ("Inspired by the raw power of nature, Ristic celebrates…").
2. **Nombre de producto duplicado** en cada tarjeta (título de 24 px y "subtítulo" de 12 px con el mismo texto).
3. **El FAQ contiene notas internas que no son para el cliente**, al final de casi todas las respuestas. Ejemplos: "This foundational information addresses one of the most common customer queries…", "This crucial FAQ sets clear customer expectations…", "This policy addresses…", "This strategic positioning is instrumental in building a strong brand identity…".
4. **Datos de contacto de relleno o contradictorios:**
   - Teléfono: "+(213) 431-3250" en el footer y en mkt, "213 572 7497" en el FAQ y **"+1 (310) 555-1234"** en los Terms (un 555 de relleno).
   - Dirección: **"1234 Melrose Ave, Suite 200, Los Angeles, CA 90046"** en los Terms (de relleno) frente a "610 S. Broadway Suite 320 Los Angeles, CA 90014" en mkt.
5. **Dominio de otra marca:** la Gift Return Policy dice "can be used towards any item(s) on **zoechicco.com**".
6. **Políticas que se contradicen:**
   - **Envío:** la home dice "Enjoy complimentary shipping on all orders—always."; la política de envíos cobra **$10 en pedidos menores a $300**.
   - **Plazos de fabricación:** el FAQ dice "up to 1 week … select styles up to 2 weeks"; "made to order" dice "2-3 weeks"; Shipping dice "up to 2 weeks … some up to 3 weeks"; mkt dice "two to four weeks".
   - **Devoluciones:** los Terms dicen 10 días hábiles con "store credit only" después; Returns dice 10 días hábiles y crédito hasta 30 días; Exchanges dice 30 días.
7. **Errores de texto:**
   - "returned in returned in new, unworn…" (palabras repetidas, Exchange Policy).
   - "Lalo stylings reserves…" (minúscula).
   - "¿WHAT HAPPENS NEXT?" (signo de apertura del español en un texto en inglés).
   - "© 2024" en el footer (en mkt dice 2026).
   - "FAQS" en el footer.
   - El párrafo de A Crafted Journey dice "truly one-of-a-kind and irreplaceable piece".
8. **Pestaña Repairs sin título interno**, a diferencia de las demás.
9. **Aviso de demo de plantilla** en el contenido de las páginas de login: "This element is hidden for logged-in users and visible only to logged-out users and also administrator for demo purposes."
10. **Las vacaciones de 2025** siguen en la política de envíos ("2025 Lalo Stylings holiday closures").
11. **Opciones de talla limitadas** en el popup de talla de anillo: solo "5", "5.5", "9.5", "10" y "Other...".
12. **Los 4 beneficios de "THE EXPERIENCE" usan el mismo ícono de estrella**, que parece de relleno.

### 9.3 Catálogo y tienda
1. **Categorías y marcas vacías:** Statement Rings, Bands, Hearts Crossing y Sale muestran "Sorry, nothing to see here...". Aun así, el menú, la home y la sección "DISCOVER OUR WORLD" las promocionan.
2. **Ristic tiene 1 solo producto** (Mizar), aunque es la colección protagonista del hero ("SHOP BY COLLECTION").
3. **/shop/ muestra solo 10 de 22 productos y no tiene paginación.**
4. **Slugs sin sentido:** `/product/2/` (Roseus Fulgor), `/product/3/` (Duopirum) y `/product/no-title/` (Trili).
5. **Filtros de `/new-arrivals/` cruzados** (según el texto de la página): "Shape" contiene gemas, con la clave interna "gesmtone-filter" (sic), y "Gemstone" contiene formas. Además, "Yellow Berry" parece ser "Yellow Beryl".
6. **Meta de la ficha:** muestra "Type: New Arrivals", es decir, usa la categoría como tipo.
7. **La ficha tiene una sola variante** (Material: Yellow Gold 14k) y obliga a elegirla antes de habilitar "Add to cart".
8. **No hay acceso a la wishlist desde las tarjetas ni desde la ficha.**

### 9.4 Errores visuales y de diseño
1. **En móvil no hay menú al cargar:** la hamburguesa solo existe en el header sticky, que aparece después de hacer scroll.
2. **Las imágenes de la ficha de producto se ven pixeladas:** se sirve la miniatura de 300 × 300 px estirada a 642 px.
3. **Títulos que no se reducen en móvil:** "Shop All Jewelry" (y los demás títulos de archivo) se quedan en 60 px, y "Legal & Policies" en 70 px, en un ancho de 390 px.
4. **Tipografía inconsistente:** conviven 7 familias + Helvetica + sistema. About, FAQ, Legals, precio de la ficha y pestañas usan la fuente del sistema, no la de marca, y los tiles de categoría mezclan Helvetica y Manrope (y 28 px con 24 px). Algunas fuentes fallaron al cargar en la prueba.
5. **Colores fuera de marca:** azul de Bootstrap `#007BFF` en el botón "Return to shop" y en links sin estilo, y rojo `#D9534F` en el badge del carrito.
6. **El banner de About (S3) no usa `cover`:** la imagen se recorta distinto según el ancho de pantalla.
7. **Hover del botón del hero:** se vuelve transparente con texto `#10271E`, lo que probablemente lo hace ilegible sobre la imagen oscura del slide 1.
8. **Estados hover ausentes** en el menú, el footer, las tarjetas de producto y "ABOUT US".
9. **El carrusel de la home muestra la quinta tarjeta cortada** en escritorio.
10. **El botón "Add to cart" parece deshabilitado** (gris al 50 %) al cargar la ficha.
11. **Contenedor vacío** al final de la ficha de producto.

### 9.5 SEO y técnica
1. **Ninguna página de WordPress tiene meta description.**
2. **No hay h1 en ninguna página de WordPress**; el nombre del producto también es h2.
3. **Títulos pobres:** "Lalo Stylings - Lalo Stylings" (home), "ThankyouPage - Lalo Stylings", "Social - Lalo Stylings" y "… Archives - Lalo Stylings".
4. **Páginas que deberían ser noindex y están indexables:** `/thankyoupage/` y `/login-register/`.
5. **El `og:description` del carrito** muestra datos de un carrito de prueba ("Alhena … $11,775.00").
6. **Nombres de archivo con errores o de otra marca:** el logo se llama `laogsstlyings-1024x449.png`, y el logo de `/m/` se llama `logo-edit-aurickjewelers.svg`, aunque muestra el logo de Lalo.
7. **Imágenes con alt genérico** ("IMG_1719") o vacío (logos y banners).
8. **Custom Jewelry vive en otro subdominio** (`mkt.`), con otra tecnología y otro sistema visual. El link del menú abre una pestaña nueva y no hay forma de volver a la tienda desde la landing; su footer no enlaza a lalostylings.com.
9. **Hay dos páginas de agradecimiento sin conexión entre sí:** `/thankyoupage/` en WordPress (con un menú a anclas que no existen) y la pantalla de éxito dentro del cotizador de mkt, que no redirige.

---

## Anexo A — Textos legales literales

Las 4 pestañas de `/legals/`, en orden y con su texto completo (los saltos de línea son los del sitio).

### Pestaña: TERMS AND CONDITIONS OF USE

**LALO STYLINGS – TERMS AND CONDITIONS OF USE**

These General Terms and Conditions of Use (“Terms”) are entered into by and between you and Lalo Stylings, a California corporation (“Company”). In consideration of your use of and access to this Internet site and the Company’s services, and the promises and obligations herein, and intending to be legally bound, you and Company hereby agree as follows:

Your access to and use of the Company Services is subject to these Terms, as well as any modifications made by the Company and all applicable laws and regulations. BY USING THE COMPANY SERVICES, YOU AGREE TO AND WILL BE DEEMED TO BE BOUND BY THESE TERMS AND OTHER APPLICABLE POLICIES. If you do not agree, please do not use the Company Services.

The Company Services may provide information about our luxury jewelry collections, services, and the opportunity to purchase or inquire further. These Terms do not override the specific terms and conditions of a product or service purchase, unless explicitly stated. In case of any conflict between these Terms and specific terms of a service or product, the specific terms shall prevail.

1. Changes in Terms  
Lalo Stylings reserves the right to revise these Terms or to impose new terms and conditions at any time without prior notice. Changes may be communicated by any means, including posting on our website. Your continued use of the Company Services after such notice will constitute your acceptance of the revised Terms.

2. Termination  
These Terms remain effective until terminated by the Company. Lalo Stylings may terminate access at any time without notice. Upon termination, you are no longer authorized to use the Company Services, and any provisions related to intellectual property, liability, and indemnification shall survive.

3. Compliance with Laws  
You agree to comply with all applicable laws and regulations. Use of the Company Services is only permitted for individuals over the age of 18.

4. Content  
All content including images, text, graphics, and other materials on the Company Services (“Content”) is the property of Lalo Stylings or licensed to the Company. Content may only be used for personal, non-commercial purposes. Reproduction, modification, or distribution of any Content without written permission is strictly prohibited.

NOTICE AND PROCEDURE FOR MAKING CLAIMS OF INTELLECTUAL PROPERTY INFRINGEMENT:  
If you believe your intellectual property has been infringed, send the following to our Copyright Agent:  
– Physical or electronic signature of the rights holder or their representative  
– Description of the alleged infringing material  
– Contact information (address, phone, email)  
– Statement of good faith belief  
– Statement under penalty of perjury confirming accuracy

Email: legal@lalostylings.com  
Address: 1234 Melrose Ave, Suite 200, Los Angeles, CA 90046  
Attn: Copyright Agent

5. Linked Third Party Sites  
Links to external sites are provided for convenience. Lalo Stylings does not endorse or control linked websites and is not responsible for their content, policies, or availability.

6. Prices; Orders  
All prices are listed in U.S. dollars. Shipping, taxes, and handling fees apply. Orders are subject to verification and acceptance. The Company may reject or cancel orders at its discretion and may limit order quantities.

7. Disclaimer and Limitation of Liability – Website and Content  
THE COMPANY SERVICES AND ALL CONTENT ARE PROVIDED “AS IS.” WE MAKE NO WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE. LALO STYLINGS SHALL NOT BE LIABLE FOR ANY DAMAGES RESULTING FROM THE USE OR INABILITY TO USE THE COMPANY SERVICES.

8. Returns and Product Disclaimer  
We want you to love your jewelry. If not fully satisfied, you may return or exchange your item within 10 business days of delivery, in original condition. Returns after 10 days may be eligible for store credit only.

To return: Email us at support@lalostylings.com for authorization. No returns will be accepted without prior approval. Pack securely using original packaging and ship via insured courier. Return shipping is at customer’s expense.

Exceptions: Personalized items and special orders are non-returnable.

LALO STYLINGS DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, REGARDING PRODUCTS OR SERVICES, INCLUDING MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE. OUR LIABILITY SHALL NOT EXCEED THE PRICE PAID FOR THE PRODUCT OR SERVICE.

9. Indemnification  
You agree to indemnify and hold harmless Lalo Stylings and its affiliates, employees, and agents against any claims, losses, or liabilities arising from your use of the Company Services or breach of these Terms.

10. Submissions  
Unless otherwise stated, any communication or material sent to the Company will be considered non-confidential. Lalo Stylings may use submissions for marketing or promotional purposes without compensation to you.

11. Miscellaneous  
These Terms constitute the full agreement between you and the Company. If any provision is deemed unenforceable, it shall be severed, and the remaining provisions shall remain in effect.

The Company shall not be liable for delays or nonperformance due to forces beyond its control, including acts of God, war, or Internet outages.

These Terms are governed by the laws of the State of California. Exclusive jurisdiction for any disputes shall be in the courts located in Los Angeles County, California.

Thank you for choosing Lalo Stylings.

Contact Us:  
Email: support@lalostylings.com  
Phone: +1 (310) 555-1234

### Pestaña: SHIPPING & RATES

SHIPPING & RATES

All Lalo Stylings pieces are carefully handcrafted in our Los Angeles studio. All products are made to order and may take up to 2 weeks to ship. Some select styles may take up to 3 weeks, and this will be noted on the product page. If your order includes multiple items, they will ship together once all pieces are ready.

You can view the estimated shipping timeframe for each item on its product page and again during checkout. If you need your order urgently and would like to request expedited shipping, please contact us at support@lalostylings.com before placing your order.

Please note: All timeframes exclude the following 2025 Lalo Stylings holiday closures:

– May 26 (Memorial Day)  
– June 19 (Juneteenth)  
– July 4 (Independence Day)  
– September 1 (Labor Day)  
– November 27-28 (Thanksgiving)  
– December 24-25 (Christmas)

DOMESTIC SHIPMENTS

Domestic orders (excluding Puerto Rico, Guam, and other U.S. territories*) ship via FedEx or UPS Express. Orders under $300 are subject to a flat-rate shipping fee of $10. Orders valued over $300 (pre-tax and after discounts) qualify for free shipping. You will receive a confirmation email with tracking information once your package has been accepted by the carrier.

*For orders to Puerto Rico, Guam, and other U.S. territories, a $45 shipping fee applies to orders under $500. Orders of $500 or more ship free via DHL Express or UPS.

**For shipping addresses within Los Angeles, a ground service may be used to ensure a 1-day transit time.

SIGNATURE POLICY

We recommend requiring a signature for delivery. Orders over $300 will automatically require a signature. For orders under $300, you may choose to require a signature at no additional cost. If you waive the signature requirement, Lalo Stylings is not liable for lost or stolen packages once they have left our studio. If a package is lost, we will initiate a claim with the carrier. Please note: Claims can take up to 8 weeks to resolve, and must be initiated within 45 days of receiving tracking information.

P.O. BOXES

We are currently unable to deliver to P.O. Boxes.

APO/FPO/DPO ADDRESSES

Unfortunately, we are unable to ship to APO/FPO/DPO addresses due to carrier restrictions.

REROUTING A PACKAGE

If you need to change the delivery address after the order has shipped, please contact us immediately. Rerouting fees charged by FedEx or UPS will be the responsibility of the customer.

RETURNED PACKAGES

If a package is returned to Lalo Stylings due to delivery failure, the customer is responsible for any reshipping fees. If the item is not wanted and is not a final sale item, a refund will be issued minus the original shipping fee and a $17 “return to sender” charge from the carrier.

OVERNIGHT SHIPPING

Do not purchase overnight shipping without prior confirmation from our team. To request overnight service, please contact us at support@lalostylings.com to confirm availability.

### Pestaña: REPAIRS

Each piece of our jewelry is handmade and subject to an intensive quality control process before it is sent to you. If you feel your piece has arrived damaged or defective, please submit your repair request to support@lalostylings.com A Lalo Stylings team member will contact you within 1-2 business days with a repair authorization number.

Please inspect your order immediately upon receipt. Any issue with damaged or defective jewelry must be submitted within 5 business days of receipt. Once approved, we will be happy to correct any issues and return the item(s) to you.

### Pestaña: RETURNS & EXCHANGES

**RETURNS & EXCHANGES**

Please submit your return or exchange request via e-mail to support@lalostylings.com A Lalo Stylings team member will respond within 1-2 business days. Please include your original order number and contact information (name, email, phone number).

**IMPORTANT INFORMATION**

No returns or exchanges will be accepted without prior return authorization. Lalo Stylings does NOT cover return shipping for returns and exchanges.

For Lalo Stylings styles purchased from another retailer, please contact the retailer directly. These pieces are not eligible for return or exchange through our website.

FINAL SALE ITEMS – Customized & personalized styles, items denoted sale, and special orders cannot be returned or exchanged. This includes special sizing, custom engraving and personalized letter pieces, as well as special collections. If additional products are not returnable, it will be noted in the description on the item’s page.

**RETURN POLICY**

We are not responsible for lost or stolen items or damage due to wear and tear. If you believe your item may be defective, please view our policy here. A return request must be submitted within 10 business days from the delivery date of your order, and the piece must be returned in new, unworn, and salable condition. Return requests received after this 10-day period are eligible for store credit only up to 30 days after the delivery date. Your return must be approved by a team member before being sent back.

Lalo Stylings does not cover return shipping. Upon request, a return label can be provided, and the shipping fees will be deducted from the return amount. Whether a label is provided or you use your own, the return must be en route within 7 days from approval. Any return sent past this window will be subject to a 15% restocking fee. Once your return has arrived in our studio, please allow up to 3 business days for your return to be received in & processed. Once your return is processed, the original form of payment will be credited for the merchandise amount only. Original shipping charges cannot be refunded. Funds may take up to 10 business days to return to your account.

Lalo stylings reserves the right to limit returns and exchanges if a customer exhibits any activity that is considered fraudulent or abusive of our return policy.

**EXCHANGE POLICY**

Lalo Stylings will accept items for exchange up to 30 days after the delivery date. The original item must be returned in returned in new, unworn, and salable condition in order to process the exchange. Lalo Stylings does not cover return shipping.

Once your original order return is processed, you will be emailed a digital gift card in the amount of the original purchase price of the piece(s). The gift card does not expire and can be used towards any item(s) on lalostylings.com until there is no remaining balance.

**GIFT RETURN POLICY**

Eligible items received as gifts and originally purchased on lalostylings.com can be returned and are processed as exchanges. This excludes all items denoted in the final sale section above. Once your gift return is processed, you will be emailed a digital gift card in the amount of the original purchase price of the piece(s). The gift card does not expire and can be used towards any item(s) on zoechicco.com until there is no remaining balance. Lalo Stylings does not cover return shipping.

**CANCELLATION POLICY**

Lalo Stylings will only accept order cancellations within 48 hours of when the order was placed. If you need to cancel an order, please email us ASAP at support@lalostylings.com to process your cancellation. Order cancellations requested after 48 hours may be subject to a 15% restocking fee if we have already begun work on the piece(s).

---

## Anexo B — Catálogo de productos

Los 22 productos del sitemap. Los precios son los que se muestran en las tarjetas de producto. La categoría sale de la ficha.

| Producto | URL | Precio | Categoría / marca |
|---|---|---|---|
| Caermare | `/product/caermare/` | $2,450.00 | New Arrivals |
| Caerter | `/product/caerter/` | $3,990.00 | Traditional |
| CyanPer | `/product/cyanper/` | $2,925.00 | New Arrivals |
| Duopirum | `/product/3/` | $3,715.00 | New Arrivals |
| Elli | `/product/elli/` | $1,410.00 | New Arrivals |
| Floridus | `/product/floridus/` | $6,765.00 | New Arrivals |
| GemiRosea | `/product/gemirosea/` | $2,825.00 | New Arrivals |
| Incenrubrum | `/product/incenrubrum/` | $2,425.00 | New Arrivals |
| Laetus | `/product/laetus/` | $1,915.00 | New Arrivals |
| Lucerna | `/product/lucerna/` | $1,700.00 | Traditional |
| Lux | `/product/lux/` | $2,775.00 | New Arrivals |
| Marmor Viride | `/product/marmor-viride/` | $1,740.00 | New Arrivals |
| Milvus | `/product/milvus/` | $4,090.00 | New Arrivals |
| Mizar | `/product/mizar/` | $3,625.00 | New Arrivals · Ristic |
| Multnexum | `/product/multnexum/` | $6,440.00 | New Arrivals |
| OpuSatur | `/product/opusatur/` | $2,800.00 | New Arrivals |
| Ovatus | `/product/ovatus/` | $4,315.00 | New Arrivals |
| PyriCym | `/product/pyricym/` | $6,240.00 | New Arrivals |
| Roseus Fulgor | `/product/2/` | $7,265.00 | New Arrivals |
| Sol Croseus | `/product/sol-croseus/` | $2,720.00 | New Arrivals |
| Sphaera | `/product/sphaera/` | $2,625.00 | New Arrivals |
| Trili | `/product/no-title/` | $2,565.00 | New Arrivals |

Las fotos de producto son PNG cuadrados de 1080 × 1080 px sobre fondo blanco, en `https://lalostylings.com/wp-content/uploads/2026/11/IMG_XXXX.png`, con miniaturas en `/wp-content/uploads/elementor/thumbs/`.
