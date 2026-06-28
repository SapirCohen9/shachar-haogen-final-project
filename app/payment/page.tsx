'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { clearDraftPayment, getDraftPayment, getOrders, orderNumber, saveCart, saveOrders, sendDemoEmail } from '@/lib/storage';
import { Order } from '@/types';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Payment(){
  const router=useRouter();
  const [draftId,setDraftId]=useState('');
  const [loading,setLoading]=useState(true);
  const [draft,setDraft]=useState<ReturnType<typeof getDraftPayment>>(null);
  const [paying,setPaying]=useState(false);
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get('draft')||'';setDraftId(id);setTimeout(()=>{const d=getDraftPayment(id);setDraft(d);setLoading(false)},1000)},[]);
  function approve(){
    if(!draft)return;
    setPaying(true);
    setTimeout(()=>{
      const id=orderNumber();
      const order:Order={id,customer:draft.form,deliveryType:draft.delivery,items:draft.cart,total:draft.total,status:'הוזמן',createdAt:new Date().toISOString(),statusHistory:[{status:'הוזמן',date:new Date().toISOString()}],paymentProvider:'PayPal Demo',paymentStatus:'paid'};
      saveOrders([order,...getOrders()]);saveCart([]);clearDraftPayment(draftId);
      sendDemoEmail(draft.form.email,`אישור הזמנה ${id} - שחר העוגן`,`הזמנתך מספר ${id} התקבלה בהצלחה. סטטוס נוכחי: הוזמן. קישור מעקב: /track?id=${id}`);
      router.push(`/success?id=${id}`);
    },1200);
  }
  return <><Header/><main className="min-h-[70vh] hero-bg grid place-items-center p-4"><section className="card max-w-xl w-full p-7 text-center">
    {loading?<><div className="mx-auto mb-5 w-16 h-16 rounded-full border-4 border-blue-100 border-t-orange-500 animate-spin"></div><h1 className="text-3xl font-black text-brand">מעביר למסך תשלום PayPal...</h1><p className="text-slate-600 mt-2">אנחנו מכינים עבורך תשלום מאובטח לצורך הדגמת הזרימה.</p></>:draft?<><div className="mx-auto w-20 h-20 rounded-3xl bg-[#ffc439] grid place-items-center text-3xl font-black text-[#003087] shadow-lg mb-5">PayPal</div><h1 className="text-3xl font-black text-brand">תשלום באמצעות PayPal</h1><p className="text-slate-600 mt-2">מסך דמו המדמה מעבר לשירות תשלום חיצוני וחזרה לאתר לאחר אישור.</p><div className="bg-slate-50 rounded-2xl p-4 my-5 text-right"><p><b>לקוח:</b> {draft.form.fullName}</p><p><b>אימייל:</b> {draft.form.email}</p><p><b>סכום לתשלום:</b> {draft.total} ₪</p></div><button className="btn w-full" onClick={approve} disabled={paying}>{paying?'מאשר תשלום ומחזיר לאתר...':'אישור תשלום PayPal'}</button></>:<><h1 className="text-3xl font-black text-brand">לא נמצאה טיוטת תשלום</h1><p className="text-slate-600 mt-2">חזרו לעגלה והתחילו מחדש.</p></>}
  </section></main><WhatsApp/><AIChat/></>;
}
