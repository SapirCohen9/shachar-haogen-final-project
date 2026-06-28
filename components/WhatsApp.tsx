export default function WhatsApp(){
  const msg=encodeURIComponent('היי, הגעתי דרך אתר שחר העוגן ואני מעוניין לקבל מידע.');
  return <a aria-label="פתיחת צ׳אט WhatsApp" className="no-print fixed left-5 bottom-5 z-40 grid place-items-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-2xl text-3xl font-black ring-4 ring-white/80" href={`https://wa.me/972549985181?text=${msg}`} target="_blank" rel="noreferrer">☎</a>;
}
