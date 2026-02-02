import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const PaymentGatewayPage = () => {
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [method, setMethod] = useState('card');

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      navigate('/payment/success');
    }, 2000);
  };

  return (
    <div className="font-display bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col relative overflow-x-hidden selection:bg-primary selection:text-white">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAGahMgvOV8EzzWqaVl7JJGFbTL-TRj60mm8vKP1xY3iu-HeDdD8s9bJ-6RTAYIrMmPJV1T3KTA_lMghRym838pbtRzVD5qny_G19rGyNSOG0W0vTXa4IxIQWZ7dBOwsB8KnM5HChPgbgnnDAbSSW1pQ12hlKkBAV2VIxe8vtSbU_--5oqpXMMS2sd2nH_q5gkdge-Bd9fLgKm7rITFEAejKMYET12jM0osdjBeh4bxxpuHEZZWc5mQI3aO0j9tLGWYRNbqf6L5XcpY')" }}></div>
        <div className="absolute inset-0 bg-white/40 bg-gradient-to-b from-white/30 via-white/10 to-white/30 backdrop-blur-[4px]"></div>
      </div>

      <header className="relative z-20 w-full px-6 py-4 lg:px-12 border-b border-white/40 bg-white/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 text-slate-800">
             <div className="flex items-center justify-center size-8 bg-primary/20 rounded-lg text-primary-dark border border-primary/20">
               <span className="material-symbols-outlined text-xl">diamond</span>
             </div>
             <h2 className="text-slate-800 text-xl font-bold tracking-tight">LuxVillas</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors" href="#">Villas</a>
            <a className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors" href="#">Experiences</a>
            <a className="text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors" href="#">Concierge</a>
          </nav>
          <div className="flex items-center gap-4">
             <a className="text-slate-700 text-sm font-medium hover:text-slate-900" href="#">My Booking</a>
             <div className="size-9 rounded-full bg-cover bg-center border border-white/50 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBKMTxZiGWyUfFw0ZDwfajmV65SGhKy8gNkj45Rlok8LOf-G34y_kzvKW7kCvSeIUlZIkUCFnEtaAGoF5qGxKzan9sEpg2NwdhVMDD6OZW0bziTKsHAy_wa23ZJwy9nSpnD71QF5fHYf0zN_qGY3wIz5dd9TP9ext_gdR3OrK-K5AfwiO_gUrnZ7PsKfQDIMyXGeJNq7K3A2N1nx3dfGtHjS0WBJppIu0T-eKf18tTC2HZlXRka8mcaOXhElTNgqHrQlSMF6J7rY7lG')" }}></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-5xl glass-panel rounded-2xl overflow-hidden flex flex-col lg:flex-row shadow-xl animate-fade-in-up">

          {/* Left: Summary */}
          <div className="w-full lg:w-2/5 bg-white/40 p-6 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-200/50 flex flex-col">
            <h3 className="text-slate-800 text-xl font-bold leading-tight mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-dark">receipt_long</span> Order Summary
            </h3>

            <div className="mb-6 relative group rounded-xl overflow-hidden border border-white/60 shadow-sm">
              <div className="aspect-video bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBZE43zPlsTHTKx-dTaF3Cq0hEBASbUuLRReJmNsvT5AUYbe_a2YMktKQvFXGa-Nac9BZrry8nPjcgGdDFVNi4OCCMCHLDW5hHMnsDzPQs50AOfEzXxvXcA5ClrVFsDBkAZcX874YUFpwt7F0GTMmL-nr6bsVCM4JdGvGff0e_UbFewlIdkAxiRyIvj6ypFt_xz2FFQndqtkrXi6OkNvAqbgPeRZTS9IFEdasjwZTf3eFceFfxWwuz4AD4ldBwCmhsD6m_EgVXIBG9-')" }}></div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-white font-bold text-lg text-shadow-sm">Villa Amanjaya</p>
                <p className="text-white/90 text-sm flex items-center gap-1 text-shadow-sm">
                  <span className="material-symbols-outlined text-[16px]">location_on</span> Bali, Indonesia
                </p>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div className="flex justify-between items-center py-3 border-b border-slate-200/50">
                <span className="text-slate-500 text-sm">Dates</span>
                <span className="text-slate-800 font-medium text-sm">Oct 12 - Oct 15</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-200/50">
                <span className="text-slate-500 text-sm">Duration</span>
                <span className="text-slate-800 font-medium text-sm">3 Nights</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-200/50">
                <span className="text-slate-500 text-sm">Guests</span>
                <span className="text-slate-800 font-medium text-sm">2 Adults</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-200/50">
                <span className="text-slate-500 text-sm">Cleaning Fee</span>
                <span className="text-slate-800 font-medium text-sm">$150.00</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-200/50">
                <span className="text-slate-500 text-sm">Service Charge</span>
                <span className="text-slate-800 font-medium text-sm">$300.00</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/50">
              <div className="flex justify-between items-end">
                <span className="text-slate-500 text-sm mb-1">Total Amount</span>
                <h1 className="text-3xl font-bold text-slate-800 tracking-tight">$2,450.00</h1>
              </div>
              <p className="text-xs text-slate-400 mt-2 text-right">Includes all taxes and fees</p>
            </div>
          </div>

          {/* Right: Payment Form */}
          <div className="w-full lg:w-3/5 p-6 lg:p-10 flex flex-col bg-white/10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Secure Payment</h2>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/50 border border-emerald-200/50">
                <span className="material-symbols-outlined text-emerald-600 text-sm">lock</span>
                <span className="text-xs text-emerald-700 font-medium">SSL Encrypted</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
              {[
                { id: 'card', label: 'Credit Card', icon: 'credit_card' },
                { id: 'bank', label: 'Bank Transfer', icon: 'account_balance' },
                { id: 'qris', label: 'QRIS / E-Wallet', icon: 'qr_code_scanner' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMethod(item.id)}
                  className={`p-4 rounded-xl flex flex-col items-center justify-center gap-2 relative overflow-hidden shadow-sm transition-all glass-selection ${
                    method === item.id ? 'active' : ''
                  } group`}
                >
                  {method === item.id && (
                    <div className="absolute top-2 right-2 text-primary-dark">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                    </div>
                  )}
                  <span className={`material-symbols-outlined text-2xl group-hover:scale-110 transition-transform ${method === item.id ? '' : ''}`}>{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>

            <form className="space-y-5 flex-1" onSubmit={handlePay}>
              {method === 'card' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Card Number</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined">credit_card</span>
                      <input className="w-full glass-input rounded-xl py-3 pl-12 pr-4 font-mono text-sm placeholder:text-slate-400 font-medium" placeholder="0000 0000 0000 0000" type="text" />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2 opacity-60 grayscale">
                        <div className="w-8 h-5 bg-slate-300 rounded-sm"></div>
                        <div className="w-8 h-5 bg-slate-300 rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Expiry Date</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined">calendar_month</span>
                        <input className="w-full glass-input rounded-xl py-3 pl-12 pr-4 font-mono text-sm placeholder:text-slate-400 font-medium" placeholder="MM / YY" type="text" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">CVV / CVC</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined">lock</span>
                        <input className="w-full glass-input rounded-xl py-3 pl-12 pr-4 font-mono text-sm placeholder:text-slate-400 font-medium" placeholder="123" type="text" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Card Holder Name</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined">person</span>
                      <input className="w-full glass-input rounded-xl py-3 pl-12 pr-4 text-sm placeholder:text-slate-400 font-medium" placeholder="Name on card" type="text" />
                    </div>
                  </div>
                </>
              )}

              {method !== 'card' && (
                <div className="h-40 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-xl bg-white/30">
                  <p className="text-slate-500 font-medium">Redirecting to {method === 'bank' ? 'Bank' : 'QRIS'} provider...</p>
                </div>
              )}

              <div className="pt-6">
                <Button
                  disabled={processing}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-slate-300 transition-all transform active:scale-[0.99] flex items-center justify-center gap-2"
                >
                   {processing ? <span>Processing...</span> : <span>Pay $2,450.00</span>}
                   {!processing && <span className="material-symbols-outlined text-sm">arrow_forward</span>}
                </Button>
              </div>
            </form>

            <div className="mt-8 flex items-center justify-center gap-2 opacity-60">
              <span className="text-xs text-slate-500">Powered by</span>
              <div className="flex items-center gap-1 font-bold text-slate-700 tracking-tight">
                <span className="material-symbols-outlined text-lg">payments</span>
                <span className="italic">Midtrans</span>
              </div>
              <span className="w-1 h-1 rounded-full bg-slate-400 mx-1"></span>
              <span className="text-xs text-slate-500">Bank-level Security</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaymentGatewayPage;
