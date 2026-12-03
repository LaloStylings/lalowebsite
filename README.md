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
- Envía el lead al CRM (`SCNDAL_CRM_LEADS_URL`) y un correo con Resend (`RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`) con `Promise.allSettled`: si uno falla, el visitante igual ve el éxito y el error queda en el log del servidor.
- Valida en el servidor y descarta bots con un campo honeypot (`website`).

## Build

- Con credenciales de Shopify, si Shopify falla durante `next build`, el build falla. En ejecución, las secciones se ocultan o se muestra un estado de respaldo.
