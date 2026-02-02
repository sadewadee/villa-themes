import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import GlassCard from '../components/ui/GlassCard';

const BookingModal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateBooking } = useBooking();

  // Mock data fetching
  useEffect(() => {
    updateBooking({
      villaId: id,
      villaName: "Villa Serenity",
      dates: "Oct 12 - 19",
      guests: 4,
      price: 1200,
      total: 8600
    });
  }, [id, updateBooking]);

  const handleProceed = () => {
    navigate('/payment/confirm');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm overflow-y-auto font-display">
       <div className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBhBqm5P3JrxnkIwJCpmP6tNLO7LfsuY_ouYfn99B0PGuj3x32o8IqJfPPhHXQUYdLtOtSRZ2jiXMFNEdAePEwi3MZJYtBF2e9W1-NxFO-1z98jgK6fbQ-C2ZUswpTYFrWxpJVJlsP5q0y5UwtLQtEo5PmIE8iBXr3LQE50gA6IgtaxSjhZOs56pDMkJIsA6nK1oHo5jWkoNnZSeLHU61HDpoWytjN3Ax7P54xkGduHUexEjetskuMVyH1dvricBrFcfhuJRHFYiwiN')" }}></div>
       <div className="absolute inset-0 z-0 bg-white/10 backdrop-blur-md"></div>

       <div className="relative z-10 w-full max-w-lg mx-auto p-4 animate-fade-in-up">
         <div className="relative flex flex-col overflow-hidden glass-surface backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl md:rounded-[32px] ring-1 ring-white/50">
           <div className="absolute top-4 right-4 z-20">
             <button
               onClick={() => navigate(-1)}
               className="flex items-center justify-center w-8 h-8 rounded-full bg-white/50 hover:bg-white/80 text-gray-600 transition-colors duration-200 backdrop-blur-md border border-white/40 shadow-sm"
             >
               <span className="material-symbols-outlined text-sm font-bold">close</span>
             </button>
           </div>

           <div className="flex flex-col max-h-[85vh] overflow-y-auto">
             <div className="relative h-48 w-full shrink-0">
               <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDsVs0vd77oYf1tOFu2D3GacqyjRqZ50CcUnRxJu6tR5OgD1xd1bzV4vwfyZPLU75T2XYfWxO42ZjAcLS6NNbMny-blEbJgM7i9peyF3DPucT6_m6gTQYQmT49hcO1rUIxM7asmkAgvDBISOZKz1xJJFCa6c_iMHeJgx-qbThSRfFMLNQj8_856GIw7eq22U0owbZD3wQiL-IhUMzyTtD5-4TN5ePdDcEkivfJQOd0VeEbtSVEYY0guEj4UCZKJcRUJtlUe_bBJtZls')" }}></div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-6 w-full">
                 <h2 className="text-white text-2xl font-bold tracking-tight drop-shadow-md">Villa Serenity</h2>
                 <div className="flex items-center gap-1 text-white/90 text-sm mt-1 font-medium">
                   <span className="material-symbols-outlined text-[16px]">location_on</span>
                   <span>Malibu, California</span>
                 </div>
               </div>
             </div>

             <div className="p-6 pb-2">
               <div className="grid grid-cols-2 gap-px bg-white/40 rounded-xl overflow-hidden border border-white/40 shadow-sm ring-1 ring-white/20">
                 <div className="bg-white/40 p-4 hover:bg-white/60 transition-colors backdrop-blur-sm">
                   <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Check-in</p>
                   <p className="text-gray-900 text-sm font-bold">Oct 12, 2023</p>
                   <p className="text-gray-400 text-xs font-medium">15:00 PM</p>
                 </div>
                 <div className="bg-white/40 p-4 hover:bg-white/60 transition-colors backdrop-blur-sm">
                   <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Check-out</p>
                   <p className="text-gray-900 text-sm font-bold">Oct 19, 2023</p>
                   <p className="text-gray-400 text-xs font-medium">11:00 AM</p>
                 </div>
                 <div className="bg-white/40 p-4 hover:bg-white/60 transition-colors backdrop-blur-sm">
                   <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Guests</p>
                   <div className="flex items-center gap-2">
                     <span className="material-symbols-outlined text-gray-700 text-lg">group</span>
                     <p className="text-gray-900 text-sm font-bold">4 Guests</p>
                   </div>
                 </div>
                 <div className="bg-white/40 p-4 hover:bg-white/60 transition-colors backdrop-blur-sm">
                   <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Duration</p>
                   <div className="flex items-center gap-2">
                     <span className="material-symbols-outlined text-gray-700 text-lg">nights_stay</span>
                     <p className="text-gray-900 text-sm font-bold">7 Nights</p>
                   </div>
                 </div>
               </div>
             </div>

             <div className="px-6 py-4">
               <h3 className="text-gray-900 text-lg font-bold mb-4">Price Breakdown</h3>
               <div className="space-y-3">
                 <div className="flex justify-between items-center text-sm">
                   <div className="text-gray-600 font-medium">$1,200 x 7 nights</div>
                   <div className="text-gray-900 font-semibold">$8,400</div>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <div className="flex items-center gap-1 text-gray-600 font-medium">
                     Cleaning Fee
                     <span className="material-symbols-outlined text-gray-400 text-[14px] cursor-help">info</span>
                   </div>
                   <div className="text-gray-900 font-semibold">$150</div>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <div className="flex items-center gap-1 text-gray-600 font-medium">
                     Service Fee
                     <span className="material-symbols-outlined text-gray-400 text-[14px] cursor-help">info</span>
                   </div>
                   <div className="text-gray-900 font-semibold">$50</div>
                 </div>
               </div>
               <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent my-4"></div>
               <div className="flex justify-between items-end">
                 <div className="text-gray-500 text-sm font-medium">Total (USD)</div>
                 <div className="text-gray-900 text-2xl font-bold tracking-tight">$8,600</div>
               </div>
             </div>

             <div className="p-6 pt-2">
               <button
                  onClick={handleProceed}
                  className="group relative w-full flex items-center justify-between bg-pastel-green hover:bg-pastel-green-hover text-white p-1 pr-6 rounded-xl transition-all duration-300 shadow-lg shadow-green-200 overflow-hidden"
               >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                  <div className="flex items-center justify-center bg-white/20 rounded-lg w-12 h-12 backdrop-blur-sm border border-white/10">
                    <span className="material-symbols-outlined">credit_card</span>
                  </div>
                  <span className="text-base font-bold tracking-wide">Proceed to Payment</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
               </button>
               <p className="text-center text-gray-400 text-xs mt-3">You won't be charged yet</p>
             </div>
           </div>
         </div>
       </div>
    </div>
  );
};

export default BookingModal;
