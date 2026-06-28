'use client';
import { useEffect,useState } from 'react';
import { Review } from '@/types';
import { getReviews, saveReviews } from '@/lib/storage';

const defaultReviews:Review[]=[
  {id:'d1',name:'דוד כהן',rating:5,comment:'הכי טוב בסביבה. מחירים שלא תמצאו בשום מקום אחר ושירות אדיב ומקצועי.',createdAt:new Date().toISOString()},
  {id:'d2',name:'רחל לוי',rating:5,comment:'הזמנתי צבעים לשיפוץ הדירה. ההגעה הייתה מהירה וההמלצות היו מדויקות.',createdAt:new Date().toISOString()},
  {id:'d3',name:'יוסי אברהם',rating:5,comment:'מגוון מוצרים עצום ואיכות מעולה. המחשבון חסך לי המון זמן.',createdAt:new Date().toISOString()},
  {id:'d4',name:'מיכל גרין',rating:4,comment:'שירות לקוחות מעולה, עזרו לי בוואטסאפ לבחור את הצבע הנכון.',createdAt:new Date().toISOString()},
  {id:'d5',name:'אמיר שפירא',rating:5,comment:'חומרי הבנייה כאן ברמה אחרת. אני מזמין בכמויות גדולות ותמיד מקבל מענה מהיר.',createdAt:new Date().toISOString()},
  {id:'d6',name:'נועה פרץ',rating:5,comment:'קניתי כלי עבודה לפרויקט הגינה שלי — כולם איכותיים ובמחיר נהדר.',createdAt:new Date().toISOString()},
];
export default function Reviews(){
  const [reviews,setReviews]=useState<Review[]>([]);const [name,setName]=useState('');const [rating,setRating]=useState(5);const [comment,setComment]=useState('');
  useEffect(()=>{const stored=getReviews();setReviews(stored.length?stored:defaultReviews)},[]);
  function add(){if(!name.trim()||!comment.trim())return alert('יש להזין שם ותגובה');const next=[{id:crypto.randomUUID(),name,rating,comment,createdAt:new Date().toISOString()},...reviews];setReviews(next);saveReviews(next);setName('');setComment('');setRating(5)}
  return <section><div className="text-center mb-8"><span className="text-4xl">⭐</span><h2 className="text-3xl font-black text-brand mt-2">מה אומרים הלקוחות שלנו</h2><p className="text-slate-500 mt-2">לקוחות מרוצים ברחבי הארץ</p></div><div className="card p-5 mb-7"><div className="grid md:grid-cols-4 gap-3"><input className="input" placeholder="שם" value={name} onChange={(e)=>setName(e.target.value)}/><select className="input" value={rating} onChange={(e)=>setRating(+e.target.value)}>{[1,2,3,4,5].map((n)=><option key={n} value={n}>{n} כוכבים</option>)}</select><input className="input md:col-span-2" placeholder="תגובה" value={comment} onChange={(e)=>setComment(e.target.value)}/><button className="btn md:col-span-4" onClick={add}>הוסף ביקורת</button></div></div><div className="grid md:grid-cols-3 gap-5">{reviews.map((r)=><div className="card p-6" key={r.id}><div className="text-yellow-400 text-xl mb-4">{'★'.repeat(r.rating)}<span className="text-slate-300">{'★'.repeat(5-r.rating)}</span></div><p className="text-slate-700 italic min-h-16">״{r.comment}״</p><div className="border-t mt-5 pt-4 flex items-center gap-3"><div className="w-11 h-11 rounded-full bg-blue-50 grid place-items-center">🎨</div><div><b className="text-brand">{r.name}</b><p className="text-xs text-slate-500">לקוח/ה מאומת/ת</p></div></div></div>)}</div></section>;
}
