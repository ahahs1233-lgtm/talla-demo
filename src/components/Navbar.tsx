import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { AppView, ProductCategory } from '../types';
import { TactileButton } from './TactileButton';

interface NavbarProps {
  currentView: AppView;
  cartCount: number;
  cartBounceKey: number;
  onNavigate: (view: AppView) => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  cartCount,
  cartBounceKey,
  onNavigate,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);

  const holdTimerRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);
  const triggeredAdminRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const clearHold = () => {
    if (holdTimerRef.current !== null) {
      cancelAnimationFrame(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldProgress(0);
  };

  const handleLogoPointerDown = () => {
    triggeredAdminRef.current = false;
    holdStartRef.current = performance.now();
    const duration = 850;

    const tick = (now: number) => {
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / duration);
      setHoldProgress(pct);

      if (pct >= 1) {
        triggeredAdminRef.current = true;
        clearHold();
        onNavigate({ type: 'admin' });
        return;
      }
      holdTimerRef.current = requestAnimationFrame(tick);
    };

    holdTimerRef.current = requestAnimationFrame(tick);
  };

  const handleLogoPointerUp = () => {
    clearHold();
    if (!triggeredAdminRef.current) {
      onNavigate({ type: 'home' });
    }
  };

  const navToShop = (category: ProductCategory | 'all') => {
    onNavigate({ type: 'shop', category });
  };

  const isNavActive = (check: 'home' | ProductCategory | 'all') => {
    if (check === 'home') return currentView.type === 'home';
    if (currentView.type !== 'shop') return false;
    return (currentView.category ?? 'all') === check;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || currentView.type !== 'home'
          ? 'bg-[#FFF6E9]/88 backdrop-blur-xl border-b border-[#3B1FA8]/10 shadow-[0_8px_28px_-12px_rgba(59,31,168,0.16)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (supports long-press for hidden Admin) */}
        <button
          type="button"
          onPointerDown={handleLogoPointerDown}
          onPointerUp={handleLogoPointerUp}
          onPointerLeave={clearHold}
          onPointerCancel={clearHold}
          onContextMenu={(e) => e.preventDefault()}
          className="relative select-none font-display text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-l from-[#3B1FA8] to-[#FF4D8D] bg-clip-text text-transparent whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D] py-1"
          aria-label="طلة — الصفحة الرئيسية"
        >
          طلة
          {holdProgress > 0 && (
            <span
              className="absolute bottom-0 right-0 h-[3px] rounded-full bg-[#FF4D8D] transition-none"
              style={{ width: `${holdProgress * 100}%` }}
            />
          )}
        </button>

        {/* Zone 2: Single-Line Clean Text Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-bold">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isNavActive('home')
                ? 'text-[#FF4D8D]'
                : 'text-[#221454]/85 hover:text-[#3B1FA8]'
            }`}
          >
            الرئيسية
            {isNavActive('home') && (
              <motion.span
                layoutId="nav-underline"
                className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#FF4D8D]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navToShop('all')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isNavActive('all')
                ? 'text-[#FF4D8D]'
                : 'text-[#221454]/85 hover:text-[#3B1FA8]'
            }`}
          >
            المتجر
            {isNavActive('all') && (
              <motion.span
                layoutId="nav-underline"
                className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#FF4D8D]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navToShop('women')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isNavActive('women')
                ? 'text-[#FF4D8D]'
                : 'text-[#221454]/85 hover:text-[#3B1FA8]'
            }`}
          >
            نسائي
            {isNavActive('women') && (
              <motion.span
                layoutId="nav-underline"
                className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#FF4D8D]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navToShop('men')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isNavActive('men')
                ? 'text-[#FF4D8D]'
                : 'text-[#221454]/85 hover:text-[#3B1FA8]'
            }`}
          >
            رجالي
            {isNavActive('men') && (
              <motion.span
                layoutId="nav-underline"
                className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#FF4D8D]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navToShop('accessories')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isNavActive('accessories')
                ? 'text-[#FF4D8D]'
                : 'text-[#221454]/85 hover:text-[#3B1FA8]'
            }`}
          >
            إكسسوارات
            {isNavActive('accessories') && (
              <motion.span
                layoutId="nav-underline"
                className="absolute bottom-0 inset-x-0 h-[3px] rounded-full bg-[#FF4D8D]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Tactile 3D Cart Pill Button with Jumping Counter */}
        <div className="flex items-center shrink-0">
          <TactileButton
            variant="purple"
            data-cart-target="true"
            onClick={onOpenCart}
            className="px-4 sm:px-5 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-4 w-4 text-[#FFD84D]" />
            <span>السلة</span>
            <motion.span
              key={cartBounceKey}
              initial={{ scale: 1.5, y: -4 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 520, damping: 14 }}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFD84D] px-1.5 text-xs font-extrabold text-[#221454] tabular-nums"
            >
              {cartCount}
            </motion.span>
          </TactileButton>
        </div>
      </div>
    </header>
  );
};
