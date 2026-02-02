import React from 'react';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className, size = 'md', ...props }) => {
  const baseStyles = 'rounded-full font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2';

  const variants = {
    primary: 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/40 hover:scale-105',
    secondary: 'bg-white/80 hover:bg-white text-slate-800 border border-white/60 shadow-sm hover:shadow-md',
    outline: 'bg-transparent border border-slate-300 text-slate-600 hover:text-primary hover:border-primary',
    ghost: 'bg-transparent text-slate-600 hover:text-primary hover:bg-primary/10',
    glass: 'bg-white/20 backdrop-blur-md border border-white/40 text-white hover:bg-white/30',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    icon: 'p-2',
  };

  return (
    <button
      className={twMerge(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
