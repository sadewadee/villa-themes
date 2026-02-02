import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';

const HomePage = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');

  const handleSearch = () => {
    navigate(`/listings?q=${destination}`);
  };

  return (
    <Layout backgroundUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBzjX40geJcIpaWozbNGMfi6Q5EkDMAqHsEAtNdjYnXhG8--BmzsgetnUYj-QHqPWVTZVX92XRxPIIE7-zSsg85TlwM2gYrP8QVH3WMnlOdfWPGqDm4O1ki8NdyJkvFRD-VJyK0cw-LQrZyPOO-j6MFcfCCJCG9hdo4bf_JROmug_2lsly--oNvBDEtf7FPxsTgs-JuxBLIzYAUrWmmGw31g6cvVIXy_pKhF3NYyH69CAal23tbgQ5XZapja4dDDdCc4dAXh6v_H0Bs">
      <div className="flex-grow flex items-center justify-center w-full px-4 py-10">
        <div className="relative w-full max-w-4xl">
          {/* Abstract Glow Effects */}
          <div className="absolute -top-32 -left-20 w-80 h-80 bg-green-300/40 rounded-full blur-[80px] opacity-70 animate-pulse mix-blend-multiply"></div>
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-emerald-200/40 rounded-full blur-[80px] opacity-70 mix-blend-multiply"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/30 rounded-full blur-[100px] -z-10"></div>

          <GlassCard className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden ring-1 ring-white/60">
            <div className="absolute inset-0 bg-pattern-dots opacity-30 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col gap-6 items-center">
              <div className="space-y-3">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight drop-shadow-sm">
                  Find Your Sanctuary.
                </h1>
                <h2 className="text-lg md:text-xl font-medium text-slate-600 tracking-wide">
                  Exclusive villas for the discerning traveler.
                </h2>
              </div>

              <div className="w-full max-w-3xl mt-8">
                <GlassCard solid className="rounded-full p-2 flex flex-col md:flex-row items-center gap-2">

                  {/* Where */}
                  <div className="flex-1 w-full md:w-auto relative group">
                    <div className="flex items-center gap-3 px-6 py-3 rounded-full hover:bg-emerald-50/50 transition-all cursor-pointer h-14 md:h-16 group-focus-within:bg-white">
                      <span className="material-symbols-outlined text-emerald-500/80 group-hover:text-primary transition-colors">location_on</span>
                      <div className="flex flex-col items-start text-left w-full">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-primary/70 transition-colors">Where</span>
                        <input
                          className="bg-transparent border-none p-0 text-slate-800 placeholder-slate-400 focus:ring-0 text-sm md:text-base font-semibold w-full outline-none"
                          placeholder="Search destinations"
                          type="text"
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-slate-200"></div>
                  </div>

                  {/* When */}
                  <div className="flex-1 w-full md:w-auto relative group">
                    <div className="flex items-center gap-3 px-6 py-3 rounded-full hover:bg-emerald-50/50 transition-all cursor-pointer h-14 md:h-16">
                      <span className="material-symbols-outlined text-emerald-500/80 group-hover:text-primary transition-colors">calendar_month</span>
                      <div className="flex flex-col items-start text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-primary/70 transition-colors">When</span>
                        <span className="text-slate-800 text-sm md:text-base font-semibold truncate">Add dates</span>
                      </div>
                    </div>
                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-8 bg-slate-200"></div>
                  </div>

                  {/* Who */}
                  <div className="flex-1 w-full md:w-auto relative group">
                    <div className="flex items-center gap-3 px-6 py-3 rounded-full hover:bg-emerald-50/50 transition-all cursor-pointer h-14 md:h-16">
                      <span className="material-symbols-outlined text-emerald-500/80 group-hover:text-primary transition-colors">group</span>
                      <div className="flex flex-col items-start text-left">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-primary/70 transition-colors">Who</span>
                        <span className="text-slate-800 text-sm md:text-base font-semibold">Add guests</span>
                      </div>
                    </div>
                  </div>

                  {/* Search Button */}
                  <button
                    className="w-full md:w-auto h-14 md:h-16 px-8 rounded-full bg-primary hover:bg-primary-dark text-white shadow-lg shadow-emerald-400/40 transition-all transform hover:scale-105 flex items-center justify-center gap-2 group active:scale-95"
                    onClick={handleSearch}
                  >
                    <span className="material-symbols-outlined group-hover:animate-pulse">search</span>
                    <span className="font-bold">Search</span>
                  </button>

                </GlassCard>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
