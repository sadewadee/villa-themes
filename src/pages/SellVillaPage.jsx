import React from 'react';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const SellVillaPage = () => {
  return (
    <Layout backgroundUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBXIfJaeOH2r9vhF0a9evp3oSy4QjXw5sr169XDwFyz_E2Le-HyMbflNGe2NNWxUR_jkqc7ifoQaf05Kv7mhR8K0-aEQ79ZYRW7K-YhXsJqEXV8kQim79zU-h83sOCtQ5UwXEB-IjZkeaXCnLFue1qX8kVe-696XfzUaDMw5hIedZsQzVwc8pcYfIMaaELpCIxGlItmZzC_IlWl8BkWec7OxI0P41gj0iOK0NPkYZAJFCfEwwhLApOErs5FbcI1lfpULk0I2_bW39di">
      <div className="flex-grow flex items-center justify-center p-4 py-12 md:p-10">
        <div className="w-full max-w-4xl">
          <GlassCard className="rounded-3xl overflow-hidden p-8 md:p-12 animate-fade-in-up">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
              <div className="max-w-lg">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800 mb-3">
                  Unlock the Potential of Your Villa
                </h1>
                <p className="text-slate-500 text-lg font-light leading-relaxed">
                  Join our exclusive collection of hand-picked properties and reach discerning travelers worldwide.
                </p>
              </div>
              <div className="w-full md:w-48 flex flex-col gap-2">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <span>Step 1 of 3</span>
                  <span>33%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/3 rounded-full shadow-[0_0_10px_rgba(43,140,238,0.5)]"></div>
                </div>
              </div>
            </div>

            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">Property Name</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">villa</span>
                  </div>
                  <input
                    className="glass-input w-full rounded-xl pl-12 pr-4 h-14 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-base"
                    placeholder="e.g. The Grand Seaside Villa"
                    type="text"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Location</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">location_on</span>
                    </div>
                    <input
                      className="glass-input w-full rounded-xl pl-12 pr-4 h-14 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-base"
                      placeholder="City, Country"
                      type="text"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600 ml-1">Price per Night</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">payments</span>
                    </div>
                    <input
                      className="glass-input w-full rounded-xl pl-12 pr-4 h-14 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-base"
                      placeholder="USD"
                      type="number"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">Description</label>
                <textarea
                  className="glass-input w-full rounded-xl p-4 h-32 resize-none text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-base leading-relaxed"
                  placeholder="Tell us what makes your villa unique... (Amenities, Views, Experience)"
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">Property Images</label>
                <div className="relative w-full h-48 rounded-xl border-2 border-dashed border-slate-300 bg-white/40 hover:bg-white/60 hover:border-primary/50 transition-all cursor-pointer flex flex-col items-center justify-center gap-3 group">
                  <div className="size-12 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors text-slate-400">
                    <span className="material-symbols-outlined">cloud_upload</span>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-700 font-medium">Click to upload or drag and drop</p>
                    <p className="text-slate-400 text-sm mt-1">SVG, PNG, JPG or GIF (max. 10MB)</p>
                  </div>
                  <input className="absolute inset-0 opacity-0 cursor-pointer" type="file" multiple />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-4">
                <button className="hidden md:flex px-6 py-3 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors">
                   Save Draft
                </button>
                <button className="w-full md:w-auto px-8 h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group">
                  <span>Next Step</span>
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </form>
          </GlassCard>

          <div className="flex justify-center gap-6 mt-8 text-sm text-slate-500">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SellVillaPage;
