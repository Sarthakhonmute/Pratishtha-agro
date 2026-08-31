import React from 'react';
import { Sparkles, Leaf } from 'lucide-react';

export const FloatingAgriElements: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
      {/* Floating Wheat Stalk 1 */}
      <div className="absolute top-12 left-[12%] animate-float-slow opacity-25 text-theme-accent">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C11 5 8 7 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10C16 7 13 5 12 2M11 15V22H13V15C10.79 15 9 13.21 9 11C9 10 9.5 9 10 8C8.5 9.5 7 11.5 7 14C7 16.76 9.24 19 12 19V15H11Z" />
        </svg>
      </div>

      {/* Floating Sugarcane Stalk 2 */}
      <div className="absolute top-28 right-[15%] animate-float-reverse opacity-30 text-theme-primary">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17 2H15V6H17V2M15 8H17V12H15V8M17 14H15V18H17V14M15 20H17V22H15V20M9 4C7.9 4 7 4.9 7 6V18C7 19.1 7.9 20 9 20V22H11V2H9V4Z" />
        </svg>
      </div>

      {/* Golden Grain Sparkle */}
      <div className="absolute bottom-32 left-[8%] animate-float-reverse opacity-20 text-theme-accent">
        <div className="w-10 h-10 rounded-full bg-theme-accent/30 blur-md flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-theme-accent" />
        </div>
      </div>

      {/* Floating Organic Leaf 3 */}
      <div className="absolute top-1/2 right-[8%] animate-float-slow opacity-25 text-theme-primary">
        <Leaf className="w-8 h-8 rotate-45" />
      </div>

      {/* Soft Harvest Sun Glow */}
      <div className="absolute -top-24 right-1/4 w-[450px] h-[450px] bg-theme-accent/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 left-10 w-[350px] h-[350px] bg-theme-primary/10 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};
