'use client';
import Header from '@/components/Header';
import WhatsApp from '@/components/WhatsApp';
import AIChat from '@/components/AIChat';
import { getOrders } from '@/lib/storage';
import { Order } from '@/types';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Success(){
  const [order,setOrder]=useState<Order|null>(null);
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get('id');setOrder(getOrders().find((x)=>x.id===id)||null)},[]);
  return <><Header/><main className="min-h-[70vh] bg-gradient-to-br from-blue-50 via-white to-orange-50 grid place-items-center p-4"><section className="card max-w-2xl w-full p-8 text-center overflow-hidden relative"><div className="absolute -top-20 -left-20 w-44 h-44 rounded-full bg-orange-100"></div><div className="absolute -bottom-20 -right-20 w-44 h-44 rounded-full bg-blue-100"></div><div className="relative"><div className="mx-auto w-24 h-24 rounded-full bg-green-500 text-white grid place-items-center text-5xl shadow-xl mb-6">✓</div>{order?<><h1 className="text-4xl font-black text-brand">הזמנתך מספר {order.id} התקבלה בהצלחה</h1><p className="text-slate-600 mt-3 text-lg">התשלום אושר, ההזמנה נוצרה במערכת ונשלח מייל אישור דמו ללקוח.</p><div className="grid sm:grid-cols-3 gap-3 my-7 text-right"><div className="bg-slate-50 rounded-2xl p-4"><b>סטטוס</b><p>{order.status}</p></div><div className="bg-slate-50 rounded-2xl p-4"><b>סכום</b><p>{order.total} ₪</p></div><div className="bg-slate-50 rounded-2xl p-4"><b>אספקה</b><p>{order.deliveryType}</p></div></div><div className="flex flex-wrap justify-center gap-3"><Link href={`/track?id=${order.id}`} className="btn">מעקב הזמנה</Link><Link href="/" className="btn-secondary">חזרה לאתר</Link></div></>:<><h1 className="text-4xl font-black text-brand">ההזמנה נקלטה</h1><p className="text-slate-600 mt-3">לא נמצא מספר הזמנה להצגה.</p></>}</div></section></main><WhatsApp/><AIChat/></>;
}
