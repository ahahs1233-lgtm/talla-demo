import React from 'react';
import { motion } from 'motion/react';
import { Grid, Home, ShoppingBag, Sparkles, User } from 'lucide-react';
import { AppView } from '../types';

interface MobileGlassNavProps {
  currentView: AppView;
  cartCount: number;
  cartBounceKey: number;
  onNavigate: (view: AppView) => void;
  onOpenCart: () => void;
}

export const MobileGlassNav: React.FC<MobileGlassNavProps> = ({
  currentView,
  cartCount,
  cartBounceKey,
  onNavigate,
  onOpenCart,
}) => {
  const isActive = (type: 'home' | 'shop' | 'women' | 'men') => {
    if (type === 'home') return currentView.type === 'home';
    if (currentView.type !== 'shop') return false;
    if (type === 'shop') return (currentView.category ?? 'all') === 'all';
    return currentView.category === type;
  };

  return (
    <nav
      aria-label="التنقل السريع للموبايل"
      className="md:hidden fixed bottom-3 inset-x-4 z-40 mx-auto max-w-md"
    >
      <div className="flex h-14 items-center justify-around rounded-full bg-white/78 backdrop-blur-xl border-2 border-white shadow-[0_18px_40px_-8px_rgba(59,31,168,0.34)] px-2">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
            isActive('home') ? 'text-[#FF4D8D]' : 'text-[#3B1FA8]/75'
          }`}
        >
          <Home className="h-4 w-4" />
          <span>الرئيسية</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'shop', category: 'all' })}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
            isActive('shop') ? 'text-[#FF4D8D]' : 'text-[#3B1FA8]/75'
          }`}
        >
          <Grid className="h-4 w-4" />
          <span>المتجر</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'shop', category: 'women' })}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
            isActive('women') ? 'text-[#FF4D8D]' : 'text-[#3B1FA8]/75'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>نسائي</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'shop', category: 'men' })}
          className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
            isActive('men') ? 'text-[#FF4D8D]' : 'text-[#3B1FA8]/75'
          }`}
        >
          <User className="h-4 w-4" />
          <span>رجالي</span>
        </button>

        <button
          type="button"
          data-cart-target="true"
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center gap-0.5 px-3.5 py-1.5 rounded-full bg-gradient-to-l from-[#3B1FA8] to-[#FF4D8D] text-white text-[11px] font-bold shadow-md cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 text-[#FFD84D]" />
          <span>السلة</span>
          {cartCount > 0 && (
            <motion.span
              key={cartBounceKey}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 14 }}
              className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFD84D] px-1 text-[10px] font-extrabold text-[#221454] tabular-nums shadow"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </nav>
  );
};
