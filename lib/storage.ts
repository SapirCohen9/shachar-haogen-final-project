import { CartItem, Order, PaymentDraft, Review } from '@/types';

export const DEFAULT_TICKER_MESSAGES = [
  'משלוח חינם בקנייה מעל 500₪',
  'ייעוץ מקצועי ללא עלות',
  'מוצרי טמבור וכלי עבודה במקום אחד',
  'שחר העוגן — צבעים, בנייה ושיפוץ',
];

const isBrowser = () => typeof window !== 'undefined';
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const read = <T,>(key: string, fallback: T): T => {
  if (!isBrowser()) return fallback;
  try { return JSON.parse(localStorage.getItem(key) || '') as T; } catch { return fallback; }
};
const write = <T,>(key: string, value: T) => { if (isBrowser()) localStorage.setItem(key, JSON.stringify(value)); };

export const getCart = (): CartItem[] => read<CartItem[]>('cart', []);
export const saveCart = (cart: CartItem[]) => write('cart', cart);
export const getOrders = (): Order[] => read<Order[]>('orders', []);
export const saveOrders = (orders: Order[]) => write('orders', orders);
export const getReviews = (): Review[] => read<Review[]>('reviews', []);
export const saveReviews = (reviews: Review[]) => write('reviews', reviews);
export const orderNumber = () => String(Date.now()).slice(-6);
export const saveDraftPayment = (draft: PaymentDraft) => write(`paymentDraft:${draft.draftId}`, draft);
export const getDraftPayment = (id: string) => read<PaymentDraft | null>(`paymentDraft:${id}`, null);
export const clearDraftPayment = (id: string) => { if (isBrowser()) localStorage.removeItem(`paymentDraft:${id}`); };

export const getTickerMessages = (): string[] => read<string[]>('tickerMessages', DEFAULT_TICKER_MESSAGES);

export async function fetchTickerMessages(): Promise<string[]> {
  if (!hasSupabase) return getTickerMessages();
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/site_settings?key=eq.ticker_messages&select=value`, {
      headers: {
        apikey: SUPABASE_ANON_KEY!,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      cache: 'no-store',
    });
    if (!res.ok) return getTickerMessages();
    const data = await res.json();
    const value = data?.[0]?.value;
    const messages = Array.isArray(value?.messages) ? value.messages.filter(Boolean) : [];
    if (messages.length) {
      write('tickerMessages', messages);
      return messages;
    }
  } catch {}
  return getTickerMessages();
}

export async function saveTickerMessages(messages: string[]) {
  const clean = messages.map((m) => m.trim()).filter(Boolean);
  const finalMessages = clean.length ? clean : DEFAULT_TICKER_MESSAGES;
  write('tickerMessages', finalMessages);

  if (hasSupabase) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/site_settings`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY!,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates',
        },
        body: JSON.stringify({ key: 'ticker_messages', value: { messages: finalMessages }, updated_at: new Date().toISOString() }),
      });
    } catch {}
  }

  if (isBrowser()) window.dispatchEvent(new CustomEvent('tickerMessagesUpdated'));
}

export function sendDemoEmail(to: string, subject: string, body: string) {
  const emails = read<{ to: string; subject: string; body: string; date: string }[]>('demoEmails', []);
  write('demoEmails', [{ to, subject, body, date: new Date().toISOString() }, ...emails]);
}
