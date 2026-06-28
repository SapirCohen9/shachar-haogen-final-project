import { Product } from '@/types';

export const products: Product[] = [
  { id: 'p1', name: 'צבע אקרילי טמבור', description: 'צבע אקרילי איכותי לקירות פנים בגימור נקי וחלק.', price: 0, category: 'צבעים', image: '🎨', volume: '5 ליטר' },
  { id: 'p2', name: 'צבע לקירות לבן 18 ליטר', description: 'דלי צבע לבן לכיסוי רחב של קירות ותקרות.', price: 0, category: 'צבעים', image: '🪣', volume: '18 ליטר', color: 'לבן' },
  { id: 'p3', name: 'צבע אפור טמבור 20 ליטר', description: 'צבע אפור לכיסוי קירות פנים, מתאים לדוגמת חיפוש בבוט.', price: 0, category: 'צבעים', image: '🪣', volume: '20 ליטר', color: 'אפור' },
  { id: 'p4', name: 'צבע לעץ', description: 'צבע עמיד לשמירה וחידוש רהיטי עץ ומשטחים.', price: 0, category: 'עץ ומתכת', image: '🪵' },
  { id: 'p5', name: 'מברשת צבע', description: 'מברשת נוחה לצביעה מדויקת של פינות וקצוות.', price: 0, category: 'כלים', image: '🖌️', recommended: true },
  { id: 'p6', name: 'רולר מקצועי', description: 'רולר איכותי לצביעת קירות ותקרות במהירות.', price: 0, category: 'כלים', image: '🧰' },
  { id: 'p7', name: 'שפכטל', description: 'כלי שפכטל למילוי, תיקון והחלקת קירות.', price: 0, category: 'כלים', image: '🔧' },
  { id: 'p8', name: 'חומרי ניקוי לצבע', description: 'חומרי ניקוי להסרת לכלוך ושאריות צבע.', price: 0, category: 'ניקוי', image: '🧽' },
  { id: 'p9', name: 'פריימר מקשר', description: 'שכבת בסיס לשיפור היצמדות הצבע לקיר.', price: 0, category: 'פריימרים', image: '⚗️' },
  { id: 'p10', name: 'סט כלי עבודה לצביעה', description: 'סט שימושי לעבודות צבע ושיפוץ קלות.', price: 0, category: 'כלים', image: '🛠️' },
  { id: 'r1', name: 'סרט הדבקה', description: 'לשמירה על קווים נקיים בצביעה.', price: 0, category: 'מומלצים', image: '📏', recommended: true },
  { id: 'r2', name: 'מגש צבע', description: 'מגש נוח לעבודה עם רולר.', price: 0, category: 'מומלצים', image: '🥣', recommended: true },
  { id: 'r3', name: 'כפפות עבודה', description: 'שמירה על ידיים נקיות ומוגנות.', price: 0, category: 'מומלצים', image: '🧤', recommended: true },
  { id: 'r4', name: 'נייר ליטוש', description: 'הכנת קירות ועץ לפני צביעה.', price: 0, category: 'מומלצים', image: '📄', recommended: true },
];

export const recommendedProducts = products.filter((p) => p.recommended);
