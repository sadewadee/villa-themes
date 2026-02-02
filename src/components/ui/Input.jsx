import React from 'react';

const Input = ({ className = '', ...props }) => {
  return (
    <input
      className={`w-full bg-white/50 border border-white/60 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white/80 transition-all ${className}`}
      {...props}
    />
  );
};

export default Input;
