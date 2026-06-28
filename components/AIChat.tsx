'use client';
import { useState } from 'react';
import { products } from '@/lib/products';
import { getCart, saveCart } from '@/lib/storage';
import { Product } from '@/types';
import Link from 'next/link';

function normalize(text:string){return text.toLowerCase().replace(/[״"'.,!?]/g,' ').replace(/\s+/g,' ').trim();}
function addToCart(product: Product, qty=1){
  const cart=getCart();
  const exists=cart.find((x)=>x.id===product.id);
  const next=exists?cart.map((x)=>x.id===product.id?{...x,qty:x.qty+qty}:x):[...cart,{...product,qty}];
  saveCart(next);
}
function findProduct(q:string){
  const n=normalize(q);
  const words=n.split(' ').filter((w)=>w.length>2);
  const scored=products.map((p)=>{
    const hay=normalize(`${p.name} ${p.description} ${p.category} ${p.color||''} ${p.volume||''}`);
    let score=0;
    if(hay.includes(n))score+=8;
    words.forEach((w)=>{if(hay.includes(w))score+=2});
    if(p.color&&n.includes(p.color))score+=3;
    if(p.volume&&n.includes(p.volume.replace(' ',' ')))score+=3;
    return {p,score};
  }).sort((a,b)=>b.score-a.score);
  return scored[0]?.score>0?scored[0].p:null;
}
function quantityFrom(q:string){const m=q.match(/(?:כמות|תוסיף|הוסף|להוסיף)?\s*(\d+)/);return m?Math.max(1,Number(m[1])):1;}

export default function AIChat(){
  const [open,setOpen]=useState(true);
  const [msg,setMsg]=useState('');
  const [lastProduct,setLastProduct]=useState<Product|null>(null);
  const [log,setLog]=useState<{role:'user'|'bot';text:string}[]>([
    {role:'bot',text:'היי, אני שחר העוזר הוירטואל שלך. אשמח לסייע במציאת מוצרים, התאמת כלי עבודה, חישוב כמויות צבע והוספת מוצרים לסל.'}
  ]);

  function answer(q:string){
    const n=normalize(q);
    const wantsAdd=/(הוסף|תוסיף|להוסיף|שים|תכניס|תעביר|סל|עגלה)/.test(n);
    const yes=/^(כן|כן תודה|אפשר|יאללה|בסדר|מאשר)/.test(n);
    if((yes||wantsAdd)&&lastProduct){
      const qty=quantityFrom(n);
      addToCart(lastProduct,qty);
      return `בוצע. הוספתי לסל את ${lastProduct.name}${qty>1?` בכמות ${qty}`:''}. ניתן להמשיך לקופה דרך עמוד העגלה.`;
    }
    const found=findProduct(q);
    if(found && wantsAdd){
      const qty=quantityFrom(n);
      addToCart(found,qty);
      setLastProduct(found);
      return `מצאתי את ${found.name} והוספתי אותו לסל${qty>1?` בכמות ${qty}`:''}. המחיר בפרויקט הדמו הוא ${found.price} ₪.`;
    }
    if(found){
      setLastProduct(found);
      return `המוצר המתאים ביותר הוא ${found.name}. ${found.description} המחיר בפרויקט הדמו: ${found.price} ₪. תרצה שאוסיף אותו לסל?`;
    }
    if(/כמה|ליטר|חישוב|שטח|קיר|חדר/.test(n))return 'לחישוב מקצועי: הכפל רוחב × גובה לכל קיר, הכפל במספר שכבות וחלק בכיסוי ממוצע של כ־10 מ״ר לליטר. אפשר להשתמש גם במחשבון הצבע באתר לקבלת המלצה מיידית.';
    if(/שלום|היי|בוקר|ערב/.test(n))return 'שלום, אשמח לעזור. אפשר לבקש מוצר ספציפי, למשל: “הוסף לסל צבע אפור טמבור 20 ליטר”, או לשאול איזה כלי מתאים לעבודת צבע.';
    return 'כדי שאוכל לעזור בצורה מדויקת, כתבו מה אתם צריכים: מוצר, צבע, נפח, כלי עבודה או שטח לצביעה. לדוגמה: “הוסף לסל מברשת צבע” או “אני צריך צבע אפור 20 ליטר”.';
  }
  function send(){const q=msg.trim();if(!q)return;const ans=answer(q);setLog((prev)=>[...prev,{role:'user',text:q},{role:'bot',text:ans}]);setMsg('')}
  if(!open)return <button aria-label="פתיחת צ׳אט" onClick={()=>setOpen(true)} className="no-print fixed right-5 bottom-5 z-40 grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-[#071a35] to-[#0f6ed0] text-white shadow-2xl ring-4 ring-orange-400/80 text-3xl">💬</button>;
  return <div className="no-print fixed right-5 bottom-5 z-40 w-[24rem] max-w-[92vw] overflow-hidden rounded-[1.75rem] bg-white shadow-2xl border border-blue-100">
    <div className="bg-gradient-to-l from-[#071a35] to-[#0f4f9b] text-white p-4 flex justify-between items-center">
      <div className="flex items-center gap-3"><span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-2xl shadow-lg">💬</span><div><b>שחר העוזר הוירטואל שלך</b><p className="text-xs text-blue-100">● זמין · יודע לחפש ולהוסיף לסל</p></div></div>
      <button className="text-2xl text-white/80 hover:text-white" onClick={()=>setOpen(false)}>×</button>
    </div>
    <div className="h-80 overflow-auto bg-gradient-to-b from-slate-50 to-white p-4 text-sm space-y-3 chat-scroll">{log.map((x,i)=><p key={i} className={x.role==='user'?'mr-auto bg-blue-50 border border-blue-100 rounded-2xl p-3 max-w-[82%]':'ml-auto bg-[#071a35] text-white rounded-2xl p-3 max-w-[88%]'}>{x.text}</p>)}</div>
    <div className="px-4 py-2 flex gap-2 overflow-x-auto chat-scroll text-xs"><button onClick={()=>setMsg('הוסף לסל צבע אפור טמבור 20 ליטר')} className="badge whitespace-nowrap">הוסף צבע אפור</button><button onClick={()=>setMsg('הוסף לסל מברשת צבע')} className="badge whitespace-nowrap">הוסף מברשת</button><button onClick={()=>setMsg('כמה ליטר אני צריך?')} className="badge whitespace-nowrap">חישוב ליטרים</button><Link href="/cart" className="badge whitespace-nowrap">פתח עגלה</Link></div>
    <div className="flex gap-2 p-4 border-t"><input className="input" value={msg} onChange={(e)=>setMsg(e.target.value)} onKeyDown={(e)=>e.key==='Enter'&&send()} placeholder="כתבו בקשה, למשל: הוסף מברשת לסל..."/><button className="btn-blue" onClick={send}>שלח</button></div>
  </div>;
}
