import React from 'react';
import { ATMOSPHERE_IMAGES } from '../data/catalog';
import { AppView } from '../types';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative z-10 overflow-hidden bg-[#3B1FA8] text-white mt-10 rounded-t-[32px] pb-20 md:pb-0">
      {/* Vibrant Closing Backdrop (#30) */}
      <div className="pointer-events-none absolute inset-0 opacity-22">
        <ResilientImage
          src={ATMOSPHERE_IMAGES.footerBackdrop}
          alt="خلفية ختام طلة"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3B1FA8] via-[#3B1FA8]/75 to-[#FF4D8D]/45" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-white/20 pb-10">
          <div>
            <span className="font-display text-3xl font-extrabold text-[#FFD84D]">
              طلة
            </span>
            <p className="text-sm text-white/85 mt-2 max-w-sm leading-relaxed">
              متجر أزياء عصري بروح عراقية نابضة بالألوان والحركة.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-bold text-white/90">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="hover:text-[#FFD84D] transition-colors cursor-pointer whitespace-nowrap"
            >
              الرئيسية
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'shop', category: 'all' })}
              className="hover:text-[#FFD84D] transition-colors cursor-pointer whitespace-nowrap"
            >
              المتجر
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'shop', category: 'women' })}
              className="hover:text-[#FFD84D] transition-colors cursor-pointer whitespace-nowrap"
            >
              نسائي
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'shop', category: 'men' })}
              className="hover:text-[#FFD84D] transition-colors cursor-pointer whitespace-nowrap"
            >
              رجالي
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'shop', category: 'accessories' })}
              className="hover:text-[#FFD84D] transition-colors cursor-pointer whitespace-nowrap"
            >
              إكسسوارات وأحذية
            </button>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-white/80">
          <p>© {new Date().getFullYear()} طلة للأزياء — جميع الحقوق محفوظة.</p>
          <p className="font-extrabold text-[#FFD84D]">تطوير أحمد ديجتل</p>
        </div>
      </div>
    </footer>
  );
};
