import React from 'react';
import { Link } from 'react-router-dom';
import GlassCard from './ui/GlassCard';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="w-full px-4 sm:px-8 py-6 sticky top-0 z-50">
      <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-8 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor"></path>
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">Villa Luxe</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {['Rent', 'Sell', 'About', 'Contact'].map((item) => {
             const path = item === 'Rent' ? '/listings' : item === 'Sell' ? '/sell' : item === 'About' ? '/about' : '/contact';
             return (
              <Link
                key={item}
                to={path}
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
             );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            className="md:hidden text-slate-700 hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>

          <div
            className="hidden md:flex bg-cover bg-center rounded-full size-10 border-2 border-white hover:border-primary transition-all cursor-pointer shadow-md ring-2 ring-primary/10"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBnwhjDNthvhIsqgbmSu3KngXlsrEy3R3_QJlEyzKuauDhpn0ZKJgYnGX5wVbqmE5GaJMvdusRUrAZWBqyGTFvTuXK3epJLwT-qpuX8k89bP8GZGi4n7j4g-jwYJ_XgNqjr6eJv3It7JJ4WPC9-KwDVyBWBgq7eP3bMRGHBf2OG9l9w9IOyoI8L9Fpzr9DqfQjDkWcZUYzKhdSfHOxNf6otKHtkumf5MAUtT1rCTHpw1GMMOIKrLRKgQ8ExUcm_oV1Rsg6rmMbancrH')" }}
          ></div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-24 left-4 right-4 z-40 md:hidden animate-fade-in-up">
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4">
            {['Rent', 'Sell', 'About', 'Contact'].map((item) => {
              const path = item === 'Rent' ? '/listings' : item === 'Sell' ? '/sell' : item === 'About' ? '/about' : '/contact';
              return (
                <Link
                  key={item}
                  to={path}
                  className="text-lg font-semibold text-slate-700 hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
