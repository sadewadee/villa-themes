import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';

const PaymentSuccessPage = () => {
  return (
    <Layout backgroundUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuAqHjnKoUjYuMmw39_tAVH8O25fj8LtiLjelxwh6VlmUNDSE7wzctoeadRZhP7JHRgKxgMvPY_DTH4GgkcoswaBqNeARDqxTZwvgaEv7-rOgU7R_D2DvSkFySBFlfUkfbWn_xwZ-wEy-DzYjnHQWwS1wKH3OhjRMtuz8uMRGovT0DQlPmtCcIdsVh6lOltFVh2yiXd6lVb5UBoPSqF7qlWJtxt7JaCHnwT0CqpSWpOZ9-y0BQFo5DxqSrF7c4RYPpfA3_Ru_RhR2Hlh">
      <div className="flex-grow flex items-center justify-center p-4">
        <GlassCard className="w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 text-center transform transition-all shadow-glass-strong">

          <div className="flex justify-center mb-8">
            <div className="frosted-check-container animate-pop">
              <div className="check-glow-bg"></div>
              <div className="size-28 rounded-full frosted-icon flex items-center justify-center text-green-400">
                <span className="material-symbols-outlined !text-[64px] font-bold drop-shadow-sm">check</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">Payment Successful!</h1>
            <p className="text-lg text-slate-500 font-medium max-w-md mx-auto leading-relaxed">
              Your stay at <span className="text-slate-900 font-bold">Villa Serenity</span> is confirmed. A confirmation email has been sent to your inbox.
            </p>
          </div>

          <div className="glass-card-inner rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 text-left max-w-lg mx-auto shadow-sm">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="size-14 rounded-xl bg-cover bg-center shrink-0 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDX9ass-92OZALfp_YW1-kV8fbLht_tK3Uci352J-BHwCcY0jUwWEDwMZjzBFmes5cX8EEkXFutbCW8DojGSK-BFz6GAf4KWcLBRp5bbelR7fxrCUlj3MtOAbU2TRNrdeRkJhh7Z4Ak3yA0TdcMXsTG9WXOy1cM87qxNPQefpUHd3tyrFAVK_jNo4HT5aGYidsw6cWd8CK29tJ4QYJdwMHSy_qVcwpbhRFZBgZ7oeBabcKF1KFZaMXwmvgfJuMUzWV6-tL5rt198SCh')" }}></div>
              <div>
                <p className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-1">Booking Ref</p>
                <p className="text-slate-800 font-mono text-sm font-semibold bg-white/60 px-2 py-0.5 rounded border border-white/50 inline-block">#83920-LX</p>
              </div>
            </div>

            <div className="h-px w-full bg-slate-200 md:hidden"></div>
            <div className="hidden md:block w-px h-10 bg-slate-200/60"></div>

            <div className="w-full md:w-auto">
              <p className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-1">Dates</p>
              <p className="text-slate-700 font-semibold text-sm">Oct 12 - Oct 18</p>
            </div>

            <div className="h-px w-full bg-slate-200 md:hidden"></div>
            <div className="hidden md:block w-px h-10 bg-slate-200/60"></div>

            <div className="w-full md:w-auto">
              <p className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-1">Total</p>
              <p className="text-green-500 font-extrabold text-lg">$4,500.00</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto">
            <button className="group w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-slate-200 bg-white/40 hover:bg-white text-slate-600 hover:text-slate-900 transition-all duration-200 shadow-sm hover:shadow-md">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-slate-600 transition-colors" style={{fontSize: '20px'}}>download</span>
              <span className="font-bold text-sm">Download Receipt</span>
            </button>
            <Link to="/" className="w-full">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transition-all duration-200 transform hover:-translate-y-0.5">
                <span className="font-bold text-sm">Go to Dashboard</span>
                <span className="material-symbols-outlined" style={{fontSize: '20px'}}>arrow_forward</span>
              </button>
            </Link>
          </div>
        </GlassCard>
      </div>
    </Layout>
  );
};

export default PaymentSuccessPage;
