import type { StoreSettings } from '@/types/catalog';

/** Settings links are http(s) only; the server refuses other schemes, this also drops older stored values. */
export function isHttpUrl(url: string | null | undefined): url is string {
  return Boolean(url && /^https?:\/\//i.test(url));
}

/** wa.me link for the store's +213… number (D-034: a contact channel, never an order channel). */
export function whatsappUrl(number: string | null | undefined) {
  return number ? `https://wa.me/${number.replace(/\D/g, '')}` : null;
}

/** The owner's own Maps link when set, otherwise a Maps search for the address in this language. */
export function mapsUrl(settings: StoreSettings | null, address: string | null) {
  if (isHttpUrl(settings?.addressMapsUrl)) return settings.addressMapsUrl;
  return address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : null;
}
