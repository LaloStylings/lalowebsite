Lalo Stylings, sitio web

## Datos de Shopify

- La tienda es headless: los datos vienen de la Storefront API de Shopify (versión `2026-10`, en `src/lib/shopify/constants.ts`).
- Todo vive en `src/lib/shopify/` y solo corre en el servidor (`server-only`). El token privado va en el header `Shopify-Storefront-Private-Token` y nunca llega al navegador.
- Variables: `SHOPIFY_STORE_DOMAIN` y `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` (ver `.env.example`). Están configuradas en Vercel, no en local.
- Sin esas variables, las funciones no fallan: regresan `null` o `[]` y escriben un solo aviso en consola. `isShopifyConfigured()` dice si hay credenciales. Así el build local pasa sin ellas.
- Funciones: `getCollection`, `getCollections`, `getProduct`, `getProducts`, `getRelatedProducts` y `formatPrice`. Si Shopify responde con error, lanzan `ShopifyError` con el detalle.
- Caché: cada función usa `"use cache"` con revalidación de 1 hora y tags `products`, `collections` y `product:{handle}`, para poder refrescar con `revalidateTag()`.
- `/debug/shopify` es una página temporal (noindex) para verificar la conexión en producción.

## Carrito

- Cart API de Shopify desde server actions (`src/app/actions/cart.ts`). El id del carrito va en la cookie `cartId` (httpOnly, secure, sameSite=lax).
- Las llamadas del carrito envían la IP del comprador en `Shopify-Storefront-Buyer-IP`.
- El checkout es el `checkoutUrl` de Shopify.

## Formularios

- `POST /api/inquiry` recibe el cotizador de Custom Jewelry, Schedule a Consultation, /contact, la suscripción y la talla de anillo (campo `type`).
- Mismos nombres y reglas que la landing (lalolandings): correo al equipo con Resend (`RESEND_API_KEY`, `CONTACT_EMAIL_TO` separado por comas, `CONTACT_EMAIL_CC` opcional para copia, `CONTACT_EMAIL_FROM` opcional) y copia al CRM (`CRM_ENDPOINT` opcional, `CRM_WEBHOOK_SECRET` como Bearer, 5 s de timeout). El correo es el camino crítico: si falla, el visitante ve error. El CRM es best-effort: si falla, solo queda en el log del servidor.
- Valida en el servidor y descarta bots con un campo honeypot (`website`).
- Pop-up de bienvenida (`src/components/marketing/WelcomePopup.tsx`, type `welcome-offer`): además del lead y del aviso interno, envía al cliente un correo con el código `WELCOME_CODE` (`src/lib/site.ts`) en el idioma de la página. El código debe existir como descuento en Shopify.

## Idiomas y monedas

- Inglés en la raíz (`/about`) y español con prefijo (`/es/about`). `src/proxy.ts` reescribe cada página a `/[lang]/[country]/...`; `/en/...` redirige (301) a la URL sin prefijo. No hay redirección automática por idioma del navegador.
- Todos los textos viven en `src/i18n/en.ts` y `src/i18n/es.ts` (misma forma, tipo `Dictionary`). En servidor: `getDictionary()`; en cliente: `useI18n()`. Los enlaces internos usan `Link` de `@/i18n/client`, que agrega `/es` cuando toca.
- Shopify recibe `@inContext(country, language)` en cada consulta (`src/lib/shopify/context.ts`). Si un producto no tiene traducción en Shopify, se muestra en inglés.
- El selector de moneda muestra las monedas de los mercados activos en Shopify (consulta `localization`). Guarda el país en la cookie `ls-country`; el carrito usa `buyerIdentity.countryCode` de ese país. Los precios nunca se convierten en el sitio.
- Búsqueda: `GET /api/search` (predictive search) para el panel y `/search` con la búsqueda completa. Cada búsqueda envía un evento `search` (`search_term`) al dataLayer de GTM.

## Navegación y wishlist

- Header de una sola fila; la navegación vive en el menú lateral (`src/components/layout/SideMenu.tsx`). Las colecciones del menú están en `menuCollections` (`src/lib/site.ts`) y se ocultan si no tienen productos publicados.
- La wishlist se guarda en el navegador (`localStorage`, clave `ls-wishlist`) con un store compartido (`src/lib/wishlist.ts`). La página `/wishlist` pide datos frescos a `GET /api/wishlist` y acepta `?items=handle1,handle2` para listas compartidas. Eventos de GTM: `add_to_wishlist` y `remove_from_wishlist`.

## Build

- Con credenciales de Shopify, si Shopify falla durante `next build`, el build falla. En ejecución, las secciones se ocultan o se muestra un estado de respaldo.
