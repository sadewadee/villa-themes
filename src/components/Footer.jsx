import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full px-4 sm:px-8 py-6 z-40 mt-auto">
      <div className="glass-panel rounded-2xl p-6 md:px-10 md:py-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Privacy Policy</a>
          <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Terms of Service</a>
          <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Support</a>
        </div>

        <div className="text-slate-400 text-sm order-3 md:order-2 font-medium">
          © 2024 Villa Luxe. All rights reserved.
        </div>

        <div className="flex items-center gap-4 order-2 md:order-3">
          <a className="p-2 rounded-full hover:bg-emerald-50 transition-colors text-slate-500 hover:text-primary" href="#">
            <span className="material-symbols-outlined text-[20px]">photo_camera</span>
          </a>
          <a className="p-2 rounded-full hover:bg-emerald-50 transition-colors text-slate-500 hover:text-primary" href="#">
            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
          </a>
          <a className="p-2 rounded-full hover:bg-emerald-50 transition-colors text-slate-500 hover:text-primary" href="#">
            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.603-2.797 2.898v1.074h5.441l-.693 3.667h-4.748v7.98H9.101Z"></path></svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
