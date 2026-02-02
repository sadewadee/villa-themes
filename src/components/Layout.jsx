import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, backgroundUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuBzjX40geJcIpaWozbNGMfi6Q5EkDMAqHsEAtNdjYnXhG8--BmzsgetnUYj-QHqPWVTZVX92XRxPIIE7-zSsg85TlwM2gYrP8QVH3WMnlOdfWPGqDm4O1ki8NdyJkvFRD-VJyK0cw-LQrZyPOO-j6MFcfCCJCG9hdo4bf_JROmug_2lsly--oNvBDEtf7FPxsTgs-JuxBLIzYAUrWmmGw31g6cvVIXy_pKhF3NYyH69CAal23tbgQ5XZapja4dDDdCc4dAXh6v_H0Bs" }) => {
  return (
    <div className="relative min-h-screen flex flex-col font-display text-slate-800 antialiased selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Background Layer - True Glass Aesthetic */}
      <div className="fixed inset-0 z-0 w-full h-full pointer-events-none">
        <div className="absolute inset-0 bg-white/20 mix-blend-overlay z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/60 z-10"></div>
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat transform scale-105 filter brightness-110 saturate-110 transition-all duration-700 ease-in-out"
          data-alt="Modern luxury villa at dusk with warm interior lighting and blue ambient sky"
          style={{ backgroundImage: `url('${backgroundUrl}')` }}
        ></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col w-full">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
