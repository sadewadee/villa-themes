import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const VillaDetailsPage = () => {
  const { id } = useParams();

  // Mock data would normally come from API based on ID
  const villa = {
    name: "Villa Azure",
    location: "Santorini, Greece",
    price: 850,
    rating: 4.98,
    reviews: 128,
    description: "Perched on the caldera's edge, Villa Azure redefines luxury. Experience a private infinity pool that merges seamlessly with the Aegean Sea sunset. Every corner is designed to frame the mesmerizing blue of the sea and sky, creating an atmosphere of pure tranquility and exclusive elegance.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA-evehfqsSO0_CAlRLIMf8fZg_3VPD27T5uOVJVf0KPDLC0rNZ0wfOI198z2_8myVvc6y8ruyWHY_3sXPl1pFeUOYKZ4fap-DBLlaWkE5c4yohAWAmNkinZgbLOqcGOJJ2p5QgqQMQHOmXVnWzEfD7zSyh0gF2tUYIuFHyGDqXjJCO5dgCUtSp9dMz-0uaL0kMYs-zSQk8RUWl2DsQAW8RRhfGL3gwcpjzWdMlcbORNhHGcykmXCUIkhBYFatuySjbZ5YE3o7OyWJt",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1XcJrmG-B-NYDa1TehODgJ0e28REM0PB7n0WTd7KfDD5lc41UsizUPjdRpkVlCzJdxFzpO5-Th_PnAjzj8I7_S80vZbJXuC6aZeO2h9YG7KSq2T37fEuiOEwKyfhatv8u7BJPAZsGhSOCNSbuBp7QHP4uiwg8Q9Wc8BcJEX4gLT61v0fduIwBXthMiuyzOMq65kLtbdQP60CEJxtrQA4-1YMYh7B3rhGCGFUFlZe6Z9x9CpZGgNPyE2Tmy7J-mlAw1xctaYUgbjMX",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTR4_hF1y5i1xAwLDhLkSZrnONZPSDVM84r5jP_Ts4SQqC98kqmgm3TkfCG7-PXQrlyS_wRYrMcmOzEsK_wSrvxuGbtaLnADQSlzr1YvEQrDWeXbgc8GkYELrXGD-K4gBrE3LZjnZkuVh9uiY4HSEEhUv8g0MR8Strh9I-AHGb_H-fxItfGgGit0l84_pdQaCRtUgCv86xYrpf71aRMgpjxEqlEPxFRyY7Bk1DNMFR76l12q1p6cAMZFqPmA8WaBmKaIcLZp1P4_WT",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBEVaXpJ2FjSTuW-4mqGqJaowlUwEWVDsiMta-MRoNfbk5MMk40IXRhsnXfdJvRj9I6MJRsQ1LVinWIc-TEy9WFfb8SiRLI0F_UylXB5gaRtbsXAHxSl2XDr_8jI4LkWbXKodT9UDcVaozypXw_oS-SRC8t7bFJPaa8ROkCy8n7S8ivkKSPNwNwzDDeKO_j5sbYvfhTSDtA8U09we94dX0bwBFBkoRGKAbZ9qMVL8LSAeQGQCH9T3tihxjlJBgxhulC_pVDLd1vjLmx"
    ],
    host: {
      name: "Elena G.",
      status: "Superhost",
      tenure: "4 years hosting"
    },
    amenities: [
      { name: "Private Infinity Pool", icon: "pool", sub: "Heated • Salt Water" },
      { name: "24/7 Concierge", icon: "support_agent", sub: "Dedicated Team" },
      { name: "Private Gym", icon: "fitness_center", sub: "Technogym Equip." },
      { name: "In-Villa Chef", icon: "restaurant_menu", sub: "On Request" },
      { name: "Wellness Spa", icon: "spa", sub: "Sauna & Massage" },
      { name: "Fiber Optic Wifi", icon: "wifi", sub: "High Speed" },
      { name: "VIP Transfers", icon: "airport_shuttle", sub: "Helicopter/Limo" },
      { name: "Open Air Cinema", icon: "theaters", sub: "Projector Setup" }
    ]
  };

  return (
    <Layout backgroundUrl="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop">
      <div className="relative z-10 min-h-screen pt-10 pb-20 px-6 max-w-[1600px] mx-auto">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8 animate-fade-in-up">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link to="/listings" className="hover:text-primary transition-colors">Greece</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="font-semibold text-slate-800">{villa.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Details */}
          <div className="lg:col-span-3 flex flex-col gap-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <GlassCard className="p-6 rounded-3xl border border-white/60">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-primary/20 text-primary-dark text-[10px] font-bold uppercase tracking-widest border border-primary/10">Signature</span>
                <div className="flex items-center gap-1 text-slate-600 text-xs font-bold">
                  <span className="material-symbols-outlined text-[14px] text-primary fill-current">star</span>
                  {villa.rating} <span className="text-slate-400 font-normal">({villa.reviews})</span>
                </div>
              </div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">{villa.name}</h1>
              <div className="flex items-center gap-1.5 text-slate-500 font-medium mb-8">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                {villa.location}
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="px-3 py-2 rounded-xl bg-white/40 border border-white text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">bed</span> 3 Beds
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/40 border border-white text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">bathtub</span> 3 Baths
                </div>
                <div className="px-3 py-2 rounded-xl bg-white/40 border border-white text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">square_foot</span> 450m²
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6 rounded-3xl border border-white/60">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">About the Villa</h3>
              <p className="text-slate-600 leading-relaxed font-light mb-4 text-sm">
                {villa.description}
              </p>
              <button className="mt-4 text-primary-dark font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                Read more <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </GlassCard>

            <GlassCard className="p-6 rounded-3xl border border-white/60 flex items-center gap-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-xl font-bold text-slate-500">
                    {villa.host.name.charAt(0)}
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-white text-white shadow-sm">
                  <span className="material-symbols-outlined text-[14px] fill-current">verified</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Hosted by</p>
                <p className="text-slate-900 font-bold text-lg leading-tight">{villa.host.name}</p>
                <p className="text-slate-500 text-[11px] font-medium mt-0.5">{villa.host.status} • {villa.host.tenure}</p>
              </div>
            </GlassCard>
          </div>

          {/* Middle Column: Images */}
          <div className="lg:col-span-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <GlassCard className="p-3 rounded-[2rem] border border-white/60 h-full">
              <div className="grid grid-cols-2 gap-3 h-full">
                <div className="col-span-2 aspect-video rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm">
                  <img alt="Villa View" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" src={villa.images[0]} />
                  <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-red-500 transition-all">
                    <span className="material-symbols-outlined text-[20px]">favorite</span>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20 px-4 py-2 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 text-white text-sm font-bold shadow-lg">
                    Infinity Pool View
                  </div>
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm">
                  <img alt="Interior" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" src={villa.images[1]} />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm">
                  <img alt="Interior" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" src={villa.images[2]} />
                </div>
                <div className="col-span-2 aspect-[2.2/1] rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm">
                  <img alt="Detail" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" src={villa.images[3]} />
                  <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                    <div className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/50 text-white font-bold flex items-center gap-2 hover:bg-white hover:text-slate-900 transition-all">
                      <span className="material-symbols-outlined">grid_view</span> View All 24 Photos
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Booking Widget */}
          <div className="lg:col-span-3 space-y-5 sticky top-28 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <GlassCard className="p-6 rounded-3xl border border-white/60 shadow-glass relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              <div className="flex justify-between items-end mb-6 relative">
                <div>
                  <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest decoration-slate-300">Price</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">${villa.price}</span>
                    <span className="text-slate-500 font-medium text-sm">/night</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-primary-dark bg-green-100/50 border border-green-100 px-2 py-1 rounded-lg">
                  <span className="text-[10px] font-bold">-10% Promo</span>
                </div>
              </div>

              <div className="space-y-3 mb-6 relative">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white/50 rounded-2xl border border-white hover:border-primary/50 cursor-pointer transition-all hover:bg-white group">
                    <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Check-in</span>
                    <span className="text-sm font-bold text-slate-800 flex items-center gap-1">Oct 24 <span className="material-symbols-outlined text-[14px] text-slate-400">calendar_today</span></span>
                  </div>
                  <div className="p-3 bg-white/50 rounded-2xl border border-white hover:border-primary/50 cursor-pointer transition-all hover:bg-white">
                    <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Check-out</span>
                    <span className="text-sm font-bold text-slate-800 flex items-center gap-1">Oct 31 <span className="material-symbols-outlined text-[14px] text-slate-400">calendar_today</span></span>
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-2xl border border-white flex justify-between items-center hover:border-primary/50 cursor-pointer transition-all hover:bg-white">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Guests</span>
                    <span className="text-sm font-bold text-slate-800">2 Guests</span>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-slate-400">keyboard_arrow_down</span>
                </div>
              </div>

              <Link to={`/book/${id || 1}`}>
                <Button className="w-full py-4 text-lg group relative overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2">Book Now <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span></span>
                </Button>
              </Link>
              <div className="mt-4 text-center">
                <span className="text-[10px] text-slate-400 font-medium">You won't be charged yet</span>
              </div>
            </GlassCard>

            <GlassCard className="p-6 rounded-3xl border border-white/60">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Amenities</h3>
              <div className="grid grid-cols-4 gap-2">
                {['wifi', 'pool', 'ac_unit', 'more_horiz'].map((icon, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer p-1 rounded-lg hover:bg-white/40 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white/60 border border-white flex items-center justify-center text-slate-600 group-hover:text-primary group-hover:scale-110 transition-all shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">{icon}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-2 rounded-3xl border border-white/60 relative group cursor-pointer overflow-hidden h-48">
              <div className="absolute inset-0 bg-slate-100 z-0">
                <div className="w-full h-full opacity-20" style={{ backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)", backgroundSize: "10px 10px" }}></div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="w-12 h-12 bg-primary/20 rounded-full animate-ping absolute inset-0"></div>
                  <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-primary relative z-10 border-2 border-white ring-1 ring-slate-100">
                    <span className="material-symbols-outlined filled">location_on</span>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-white/90 to-transparent pt-10 flex items-end justify-center">
                <p className="text-xs font-bold text-slate-800 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100">View on Map</p>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Amenities & Surroundings Section (Screen 10) */}
        <section className="mt-24 mb-24 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">diamond</span>
              Curated Features
            </h2>
            <button className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1 group">
              View Full List
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-24">
            {villa.amenities.map((item, index) => (
              <GlassCard key={index} className="p-6 md:p-8 rounded-3xl flex flex-col items-center justify-center text-center gap-4 hover:bg-white/80 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-default group border border-white/60">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                  <span className="material-symbols-outlined text-[32px]">{item.icon}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-medium">{item.sub}</p>
                </div>
              </GlassCard>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">explore</span>
            Location & Surroundings
          </h2>
          <div className="relative w-full h-[600px] rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
            <iframe
                allowFullScreen=""
                className="absolute inset-0 z-0 grayscale-[0.3] hover:grayscale-0 transition-all duration-500"
                height="100%"
                loading="lazy"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12574.654350174092!2d25.37093258528643!3d36.46168582046464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1499cc874017684d%3A0x67c29e46a757279!2sOia%2C%20Greece!5e0!3m2!1sen!2sus!4v1645564893245!5m2!1sen!2sus"
                style={{border:0}}
                width="100%">
            </iframe>

            <div className="absolute inset-y-6 right-6 md:right-10 z-10 w-full md:w-[420px] glass-panel rounded-3xl p-6 md:p-8 flex flex-col shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-xl text-slate-900">Nearby Points</h3>
                <span className="px-3 py-1 bg-white/60 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-500 border border-white/50">Santorini, GR</span>
                </div>
                <div className="overflow-y-auto no-scrollbar flex-1 space-y-3 pr-2">
                {[
                    { name: "Oia Castle", icon: "castle", desc: "Famous sunset viewing spot with panoramic caldera views.", time: "10 min walk", type: "walk" },
                    { name: "Amoudi Bay", icon: "sailing", desc: "Charming port with fresh seafood tavernas and swimming.", time: "5 min drive", type: "car" },
                    { name: "Nikolaou Nomikou", icon: "shopping_bag", desc: "Main marble pedestrian street with luxury boutiques.", time: "2 min walk", type: "walk" },
                    { name: "Santorini Airport (JTR)", icon: "flight", desc: "International airport connecting to major European cities.", time: "25 min drive", type: "car" }
                ].map((point, i) => (
                    <div key={i} className={`p-4 rounded-2xl border flex items-start gap-4 transition-all cursor-pointer group ${i === 0 ? 'bg-primary/10 border-primary/20' : 'bg-white/40 border-transparent hover:bg-white/80 hover:border-white hover:shadow-md'}`}>
                        <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors ${i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-100 text-slate-500 group-hover:bg-primary group-hover:text-white'}`}>
                            <span className="material-symbols-outlined text-[20px]">{point.icon}</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900">{point.name}</h4>
                            <p className="text-sm text-slate-600 leading-snug mt-1">{point.desc}</p>
                            <div className={`flex items-center gap-1 mt-2 font-bold text-xs ${i === 0 ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>
                                <span className="material-symbols-outlined text-[14px]">{point.type === 'walk' ? 'directions_walk' : 'directions_car'}</span>
                                <span>{point.time}</span>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
                <button className="mt-4 w-full py-3 rounded-xl bg-slate-900 text-white font-medium hover:bg-primary hover:shadow-lg transition-all flex items-center justify-center gap-2 group">
                    Open in Maps
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">launch</span>
                </button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default VillaDetailsPage;
