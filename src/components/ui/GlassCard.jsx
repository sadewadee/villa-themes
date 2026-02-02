import React from 'react';
import { twMerge } from 'tailwind-merge';

const GlassCard = ({ children, className, hoverEffect = false, solid = false, ...props }) => {
  return (
    <div
      className={twMerge(
        solid ? 'glass-card-solid' : 'glass-panel',
        hoverEffect && 'transition-transform duration-300 hover:scale-[1.02] hover:shadow-glass-strong cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
