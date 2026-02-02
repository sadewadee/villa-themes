import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';

const PaymentConfirmationPage = () => {
  const navigate = useNavigate();
  const { bookingData } = useBooking();

  const total = bookingData.total || 4250;
  const villaName = bookingData.villaName || 'Villa Serenity';
  const dates = bookingData.dates || 'Oct 12 - 17';
  const guests = bookingData.guests || 4;

  const handlePay = () => {
    navigate('/payment/gateway');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-50 font-display text-slate-800 antialiased overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-white/80 via-white/50 to-transparent z-10"></div>
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC2qOlOa5NfGJwK1TQ1NRXKWazOx2gKUgFJAtBRWrrpCNFia7e_kkGjN3c7EM25V1qqQraAHTq5fTg1YNqCLiw4ZpcDvTXxZmm7Fdjhi7VL2gWA9lz0zT4rr1FqcFobVJ5XVT98o9wJ2PZwtw50N7CN_vChau-XfiZ7zxpCG0Gj32ybnCFO2XexoNi83im24bKDgwhOsmfr2yg3jER8sUJ2GShYefzEf9P2CdC0cLmRBcP61B2l_boXmSZ9V8yKigdnY4pTqLHYcTrE")' }}></div>
      </div>

      <main className="relative z-20 flex-1 flex flex-col items-center justify-center w-full">
        <div className="glass-panel w-full max-w-[440px] rounded-3xl overflow-hidden flex flex-col animate-fade-in-up">
          <div className="px-8 pt-10 pb-4 text-center">
            <div className="mb-5 relative inline-block">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
              <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-b from-white to-emerald-50 text-primary shadow-sm border border-white/80">
                <span className="material-symbols-outlined text-3xl">receipt_long</span>
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Confirm Payment</h1>
            <p className="text-slate-500 text-sm font-medium">Review your booking summary</p>
          </div>

          <div className="px-8 pb-8 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Total Amount</h2>
              <div className="text-[42px] font-extrabold tracking-tight leading-none text-slate-900">${total.toLocaleString()}<span className="text-2xl text-slate-400 align-top relative top-1">.00</span></div>
              <div className="pt-3 flex justify-center">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
                  <span className="material-symbols-outlined text-[14px] fill-current">verified_user</span>
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>

            <div className="glass-sub-panel rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <div className="flex flex-col">
                  <span className="text-slate-500 text-xs font-medium">Villa</span>
                  <span className="font-bold text-slate-800">{villaName}</span>
                </div>
                <div className="text-right flex flex-col items-end">
                  <span className="text-slate-500 text-xs font-medium">Dates</span>
                  <span className="font-bold text-slate-800">{dates}</span>
                </div>
              </div>
              <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-1"></div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Guests</span>
                <span className="font-bold text-slate-800">{guests} Adults</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Service Fee</span>
                <span className="font-bold text-slate-800">$250.00</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl border border-white/60 bg-white/60 hover:bg-white/80 transition-colors cursor-pointer shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-7 bg-white rounded border border-slate-100 flex items-center justify-center overflow-hidden shadow-sm">
                  <img alt="Visa" className="h-3 object-contain opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfDEjK4dTYCNmajqe5Z4Hrw23UlI6trVxgIQHkEXjA1tWaNbVWOIZUdD509lltbjbH_0hSgmwQCHCr4JF3O0I_LOZPMBpEK4px8IFB-uG-zerxV97f9gOfdh65MRmdYPk9s7VWQMfKYY0oP30sLpJBKGeN2S5RvTtiZQnqgjGq01-HDcbs28fRRAatGUi28RvxE0HxSMvN4OiF8lDqfXwQXj8xT8N1eg3rs4sExtn_IXUDBSEtFqBJv9cSn-gRlQLoEMA4GAhYGxgj"/>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-bold text-slate-800">Visa •••• 4242</span>
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Primary Method</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-emerald-400">check_circle</span>
            </div>

            <div className="p-8 pt-0 flex flex-col gap-3">
              <button
                onClick={handlePay}
                className="group relative w-full h-12 overflow-hidden rounded-xl flex items-center justify-center gap-2 text-white font-bold shadow-lg shadow-emerald-200 hover:shadow-emerald-300 active:scale-[0.98] transition-all duration-200"
                style={{ background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)' }}
              >
                <div className="absolute inset-0 bg-white/20 group-hover:bg-white/10 transition-colors"></div>
                <span className="relative z-10">Pay ${total.toLocaleString()}.00</span>
                <span className="material-symbols-outlined text-[20px] relative z-10 group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <button
                onClick={() => navigate(-1)}
                className="w-full h-10 text-slate-400 hover:text-slate-600 text-sm font-semibold transition-colors"
              >
                Cancel Payment
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-5 opacity-60 hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-1.5 text-slate-600 font-semibold text-xs">
            <span className="material-symbols-outlined text-[16px] fill-current">lock</span>
            <span>Encrypted 256-bit</span>
          </div>
          <div className="h-3 w-px bg-slate-300"></div>
          <span className="text-xs text-slate-500 font-medium">Powered by Stripe</span>
        </div>
      </main>
    </div>
  );
};

export default PaymentConfirmationPage;
