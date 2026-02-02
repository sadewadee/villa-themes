import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const MOCK_VILLAS = [
  {
    id: 1,
    name: "The Cliffside Manor",
    location: "Uluwatu, Bali",
    rating: 4.9,
    reviews: 128,
    beds: 4,
    baths: 3,
    sqm: 450,
    price: 1200,
    originalPrice: 1500,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVGkLgSS5iLK27PduDMJ0E4-QR93iRnanRja_4oWvFBzLbLVYzBpCJn-VyLzLsryqbd8761U3wKxi6V5ssPKAr8iI-QMauAhVBj8j0AeTxbnI-wShIJqtNiHpC9cT7tsWhcrDxXFpGRz5KKF0SN4mmmksYytcHSZ-leZydPI0Sosnb01s7nWg0_dQZep8OktNUYvrXcDfFKuvC50Br7TGd-SF8SQ5FzZJmi6eDeHbq408YsbXStTZYUfAPLwgd-29R0gBN_3y5MUyF",
    superhost: true
  },
  {
    id: 2,
    name: "Ocean View Retreat",
    location: "Seminyak, Bali",
    rating: 4.7,
    reviews: 84,
    beds: 3,
    baths: 2,
    sqm: 320,
    price: 850,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjgjGcTszm6pyDS3ia7Sg2k_kX2vEmKaX8iuB3tcUIl1_KMyq-z2zoIm1xp0l_vJ7tHujhB5_ss-GpnsU_RpXJbY1SxfnzMoBoEdBCIyM0pMMU5PcPR5dEmZBlwkj-apDtqvofdk1y9bacSt23wPorD0y7QrMfOnRQOtLwqPUmo2t5gF4-qBSnaBZOSdPSOB5slL8yOZ8FR4PoIhrwoyZoQV2jI2q5BMbUny9-ryqhW49PA2PsT1f3Ne5bhp_MGLGWoJ60a_FwM2Pv"
  },
  {
    id: 3,
    name: "Modern Jungle Loft",
    location: "Ubud, Bali",
    rating: 4.8,
    reviews: 210,
    beds: 2,
    baths: 2,
    sqm: 180,
    price: 450,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsRGmMir9453r_f4iGhfBP6ywnbXizphpz3su4pilsfBSFx3Xd4ZpY-mLdT5vhKKzcmFANKLMdIRV0k5NcC-7np-vAKd7ZEop2WrKDCMigdEVMGDtw2IpoX_P1eJ0YvW24D1gCixaiLkLn4kfr7VZiDbWB1A-0CHU155fyeKEuPcixpwX1jbkBI1KLFi482_LcXBP3QrRHvNpsaj63w-dB4khmo3RHMyedWjBA203IuLoz36xeGFCCeZwQFGhf60FFYKT05nV8-7Z-",
    tag: "Rare Find"
  },
  {
    id: 4,
    name: "The Grand Estate",
    location: "Nusa Dua, Bali",
    rating: 5.0,
    reviews: 15,
    beds: 6,
    baths: 7,
    sqm: 850,
    price: 3800,
    originalPrice: 5000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFAChED7D4itonKWKAopH8fd2VFg49K1WLSXw1OQVeTnBD5liTDogJQ4FNtKrt2rJI8t2Tl2knXw8h4L2vBZ-_LlReN-v24nXz61bxg18LkxnsjoNX7nHrfnS51O-u593n-iaejIUFXsqkItqwe0mVaHhpI1i_92i5z8OidoGOougZ-v4lwVljsbbRT3C4dlKIIv_NrnU8q1tba8tTucwRLyZ87g4ghgblFMHyBmdvhrZwANUlHKTeT27LZWs-JiGmMKT8SY-tebuO"
  },
  {
    id: 5,
    name: "Seaside Sanctuary",
    location: "Canggu, Bali",
    rating: 4.6,
    reviews: 56,
    beds: 2,
    baths: 2,
    sqm: 150,
    price: 320,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB86pceb1TFgct0l3M5g_L1dM49S7bzgoOASZcclcBdqeZL9bDBnVrVJALUilnoW1ZlFqrl86IkOULBXM5rUAJJgf-kZ9pAv7UTBY0figG1M2g0RkghxQj6wzP0qM1FxERJ1PZwopGPisXim_sNN5AgzhKYZEVfrGtqSJzIcljyHv-cocEbymoZzZB-dha7ZTJaMKn42kEXQYcB6Hqs1pl3mEOdrr8W2o04WYJl9dhSmlska-7Kqv11lUAPKJP5kiUU1KIiPAgBTQIQ"
  },
  {
    id: 6,
    name: "Zen Hideout",
    location: "Ubud, Bali",
    rating: 5.0,
    reviews: 3,
    beds: 3,
    baths: 3,
    sqm: 280,
    price: 600,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgUsEgkcBm6te9werFYvwg5x1S7E5_AIvsk9MnpEqOphfqbkPNRTsmszpbDJDgpJsBjlIC4gmSoZFuXIk48CdY9_QfT_OkebQC5J1pAdEjMgTn2v-zsnPbmXikPS5wP0bMh2Xm5EO8NOuwu2W2AaN0wtw7UX-GJNdDaZZWj3Qj2gbohgZg5clsOGv16g15nMVPRAJBH-QgRZ-kJgv_EHPBl_RF8AqKBn7RL_nCCtesiJZZhX1vFGO5g3ZPkbHIMVoRcATNyFwXhMTI",
    tag: "New"
  }
];

const ListingsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  return (
    <Layout backgroundUrl="https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=2000">
      <div className="layout-container flex flex-col grow z-10 max-w-[1600px] mx-auto w-full px-6 md:px-10 py-8">
        <div className="flex flex-col lg:flex-row gap-8 h-full">

          {/* Sidebar Filter */}
          <aside className="w-full lg:w-72 shrink-0 hidden lg:block sticky top-28 h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar">
            <GlassCard className="flex flex-col gap-6 p-6 rounded-2xl bg-white/40">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">Filters</h2>
                <button className="text-xs font-bold text-primary-dark hover:text-primary transition-colors">Reset</button>
              </div>
              <hr className="border-gray-200/50"/>

              {/* Price Range */}
              <div className="flex flex-col gap-4">
                <p className="text-sm font-bold text-slate-800">Price Range</p>
                <div className="flex flex-col gap-6 px-1">
                  <div className="relative h-1 w-full bg-gray-200 rounded-full">
                    <div className="absolute left-[20%] right-[30%] top-0 bottom-0 bg-primary rounded-full"></div>
                    <div className="absolute left-[20%] top-1/2 -translate-x-1/2 -translate-y-1/2 size-4 bg-white border border-gray-100 rounded-full shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
                    <div className="absolute right-[30%] top-1/2 translate-x-1/2 -translate-y-1/2 size-4 bg-white border border-gray-100 rounded-full shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
                    <div className="bg-white/50 px-3 py-1.5 rounded-lg border border-white/60 shadow-sm">$850</div>
                    <div className="bg-white/50 px-3 py-1.5 rounded-lg border border-white/60 shadow-sm">$4,200</div>
                  </div>
                </div>
              </div>

              <hr className="border-gray-200/50"/>

              {/* Villa Type */}
              <div className="flex flex-col gap-3">
                <p className="text-sm font-bold text-slate-800">Villa Type</p>
                {['Beachfront', 'Hillside', 'Urban Oasis'].map((type, i) => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center size-5 rounded border border-gray-300 bg-white/50 group-hover:border-primary transition-colors">
                      <input defaultChecked={i === 0} className="peer appearance-none absolute inset-0 w-full h-full opacity-0 cursor-pointer" type="checkbox"/>
                      <span className="material-symbols-outlined text-[16px] text-primary-dark opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
                    </div>
                    <span className="text-sm text-slate-500 group-hover:text-slate-800 transition-colors">{type}</span>
                  </label>
                ))}
              </div>

              <hr className="border-gray-200/50"/>

              {/* Amenities */}
              <div className="flex flex-col gap-3">
                <p className="text-sm font-bold text-slate-800">Amenities</p>
                {['Infinity Pool', 'Private Chef', 'Helipad', 'Smart Home'].map((item, i) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center size-5 rounded border border-gray-300 bg-white/50 group-hover:border-primary transition-colors">
                      <input defaultChecked={i === 0} className="peer appearance-none absolute inset-0 w-full h-full opacity-0 cursor-pointer" type="checkbox"/>
                      <span className="material-symbols-outlined text-[16px] text-primary-dark opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
                    </div>
                    <span className="text-sm text-slate-500 group-hover:text-slate-800 transition-colors">{item}</span>
                  </label>
                ))}
              </div>
            </GlassCard>
          </aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
                  {query ? `Search results for "${query}"` : '142 Villas in Bali'}
                </h1>
                <p className="text-slate-500 text-sm mt-1">Showing available properties for Nov 12 - Nov 18</p>
              </div>

              <div className="flex items-center gap-3">
                <button className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/50 bg-white/60 text-slate-800 text-sm hover:bg-white/80 transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-[20px]">filter_list</span>
                  Filters
                </button>
                <div className="relative group">
                  <select className="appearance-none bg-white/60 border border-white/50 text-slate-800 text-sm rounded-xl focus:ring-1 focus:ring-primary focus:border-primary block w-40 pl-4 pr-10 py-2.5 cursor-pointer hover:bg-white/80 transition-colors shadow-sm outline-none">
                    <option>Recommended</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Top Rated</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                    <span className="material-symbols-outlined text-[20px]">expand_more</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {MOCK_VILLAS.map((villa) => (
                <GlassCard key={villa.id} className="group relative flex flex-col rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-glass-strong bg-white/40 border border-white/60">
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    {villa.superhost && (
                      <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white/50 text-xs font-bold text-slate-800 uppercase tracking-wider shadow-sm">Superhost</span>
                    )}
                    {villa.tag && (
                      <span className="px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/20 text-xs font-bold text-primary-dark uppercase tracking-wider shadow-sm">{villa.tag}</span>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <button className="size-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-slate-500 hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">favorite</span>
                    </button>
                  </div>

                  <div className="relative h-64 overflow-hidden">
                    <img alt={villa.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" src={villa.image} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                  </div>

                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-slate-800 leading-tight mb-1 group-hover:text-primary-dark transition-colors">{villa.name}</h3>
                        <p className="text-sm text-slate-500">{villa.location}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-white/50 px-2 py-1 rounded-lg border border-white/40 shadow-sm">
                        <span className="material-symbols-outlined text-yellow-500 text-[16px] fill-current">star</span>
                        <span className="text-sm font-bold text-slate-800">{villa.rating}</span>
                        <span className="text-xs text-slate-500">({villa.reviews})</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 py-2">
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                        <span className="material-symbols-outlined text-[18px]">bed</span> {villa.beds} Beds
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                        <span className="material-symbols-outlined text-[18px]">shower</span> {villa.baths} Baths
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                        <span className="material-symbols-outlined text-[18px]">square_foot</span> {villa.sqm}m²
                      </div>
                    </div>

                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-200/50">
                      <div className="flex flex-col">
                        {villa.originalPrice && (
                          <span className="text-xs text-slate-500 line-through">${villa.originalPrice}</span>
                        )}
                        <div className="flex items-baseline gap-1">
                          <span className="text-lg font-bold text-primary-dark">${villa.price}</span>
                          <span className="text-xs text-slate-500 font-medium">/ night</span>
                        </div>
                      </div>
                      <Link to={`/villa/${villa.id}`}>
                        <Button size="sm" className="bg-slate-800 hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-black/5">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>

            <div className="flex justify-center mt-12 mb-8">
              <button className="px-8 py-3 rounded-full border border-white/50 bg-white/50 hover:bg-white/70 text-slate-800 font-medium transition-colors backdrop-blur-md shadow-glass">
                Load More Villas
              </button>
            </div>
          </main>
        </div>
      </div>
    </Layout>
  );
};

export default ListingsPage;
