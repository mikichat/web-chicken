import React from 'react';
import { Flame, Star, ShoppingBag, MapPin, Phone, Instagram, UtensilsCrossed, Sparkles } from 'lucide-react';

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-yellow-400 selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-2xl z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-2 rounded-xl rotate-3">
              <Flame className="text-white w-6 h-6 fill-current" />
            </div>
            <span className="text-3xl font-black italic tracking-tighter text-white uppercase">Chicken King</span>
          </div>
          <div className="hidden md:flex gap-10 font-black text-xs uppercase tracking-widest text-white/40">
            <a href="#menu" className="hover:text-yellow-400 transition-colors">Menu</a>
            <a href="#story" className="hover:text-yellow-400 transition-colors">Story</a>
            <a href="#store" className="hover:text-yellow-400 transition-colors">Store</a>
          </div>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-black text-sm hover:scale-105 transition-all shadow-xl shadow-yellow-400/20 uppercase">
            Order Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-yellow-400 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Best Crispy Chicken In Town
            </div>
            <h1 className="text-7xl md:text-9xl font-black leading-[0.85] tracking-tighter italic uppercase">
              BORN <br/>TO BE <br/><span className="text-red-600">CRISPY.</span>
            </h1>
            <p className="text-xl text-white/50 font-medium leading-relaxed max-w-lg">
              신선한 국내산 냉장육과 비법 파우더로 완성한 극강의 바삭함. <br/>
              주문 즉시 튀겨내는 신선한 맛을 지금 바로 경험하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-red-600 text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-red-700 transition-all shadow-2xl shadow-red-600/30 flex items-center justify-center gap-4 group">
                <ShoppingBag className="w-8 h-8 group-hover:bounce" /> 주문하기
              </button>
            </div>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-red-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
             <img 
               src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200" 
               className="relative w-full h-auto drop-shadow-[0_50px_50px_rgba(0,0,0,0.5)] -rotate-6 hover:rotate-0 transition-all duration-700 rounded-[3rem]" 
               alt="Crispy Fried Chicken"
             />
          </div>
        </div>
      </header>

      {/* Menu Preview */}
      <section id="menu" className="py-32 bg-white text-black rounded-[4rem]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <h2 className="text-6xl font-black tracking-tighter italic uppercase">Signature <br/>Menu</h2>
            <p className="text-black/40 font-bold max-w-sm text-lg">오직 치킨킹에서만 맛볼 수 있는 <br/>독보적인 시그니처 메뉴입니다.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "Original Crispy", price: "18.0", desc: "고소함과 바삭함의 정점, 오리지널 후라이드", img: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600" },
              { name: "Red Hot Yangnyeom", price: "19.5", desc: "중독성 강한 매콤달콤 비법 소스", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=600" },
              { name: "Honey Garlic Soy", price: "20.0", desc: "달콤한 꿀과 진한 마늘의 깊은 풍미", img: "https://images.unsplash.com/photo-1569058242252-62324e7d55e4?q=80&w=600" }
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative h-96 overflow-hidden rounded-[2.5rem] mb-8 bg-slate-100 shadow-2xl">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={item.name} />
                  <div className="absolute top-6 right-6 bg-white px-4 py-2 rounded-full font-black text-lg shadow-xl">₩{item.price}</div>
                </div>
                <h3 className="text-3xl font-black mb-2 tracking-tight group-hover:text-red-600 transition-colors">{item.name}</h3>
                <p className="text-black/40 font-bold">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="store" className="py-32 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-20 items-start">
            <div className="space-y-8">
              <div className="flex items-center gap-2">
                <div className="bg-red-600 p-2 rounded-xl">
                  <Flame className="text-white w-6 h-6 fill-current" />
                </div>
                <span className="text-3xl font-black italic tracking-tighter text-white uppercase">Chicken King</span>
              </div>
              <p className="text-white/30 font-medium leading-relaxed">
                매일 신선한 기름과 닭으로 정직하게 요리합니다. <br/>
                가장 완벽한 치킨을 위해 오늘도 불을 지핍니다.
              </p>
            </div>
            <div className="space-y-8">
              <h4 className="text-xs font-black tracking-[0.3em] uppercase text-yellow-400">Information</h4>
              <div className="space-y-4 text-xl font-bold">
                <p className="flex items-center gap-4 hover:text-red-500 transition-colors"><Phone className="w-6 h-6" /> 1588-0000</p>
                <p className="flex items-center gap-4 hover:text-red-500 transition-colors"><MapPin className="w-6 h-6" /> 서울시 강남구 치킨로 77</p>
              </div>
            </div>
            <div className="space-y-8 text-center md:text-right">
               <h4 className="text-xs font-black tracking-[0.3em] uppercase text-yellow-400">SNS</h4>
               <div className="flex justify-center md:justify-end gap-6">
                 <a href="#" className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all"><Instagram className="w-8 h-8" /></a>
               </div>
            </div>
          </div>
          <div className="mt-32 pt-12 border-t border-white/5 text-center">
            <p className="text-white/20 text-[10px] font-black tracking-[0.4em] uppercase">© 2026 CHICKEN KING. BORN TO BE CRISPY. STAY HUNGRY.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
