/** Pushes an event to Google Tag Manager's dataLayer (browser only). */
export function pushEvent(event: string, data: Record<string, unknown> = {}) {
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...data });
}
