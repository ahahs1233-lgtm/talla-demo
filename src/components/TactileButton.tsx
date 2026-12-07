import React, { useState } from 'react';
import { motion } from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export type TactileVariant = 'pink' | 'purple' | 'lemon' | 'cream';

interface TactileButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TactileVariant;
  pulse?: boolean;
  sheen?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<TactileVariant, string> = {
  pink: 'bg-gradient-to-l from-[#FF4D8D] to-[#FF2A75] text-white border-b-[5px] border-[#B6144F] shadow-[0_14px_30px_-6px_rgba(255,77,141,0.55)] hover:brightness-105',
  purple: 'bg-gradient-to-l from-[#3B1FA8] to-[#5B3DF5] text-white border-b-[5px] border-[#220F6B] shadow-[0_14px_30px_-6px_rgba(59,31,168,0.45)] hover:brightness-105',
  lemon: 'bg-gradient-to-l from-[#FFD84D] to-[#FFC31F] text-[#221454] border-b-[5px] border-[#C98F00] shadow-[0_14px_28px_-6px_rgba(255,216,77,0.55)] hover:brightness-105',
  cream: 'bg-white text-[#3B1FA8] border border-[#3B1FA8]/15 border-b-[4px] border-b-[#D7CCFB] shadow-[0_10px_24px_-8px_rgba(59,31,168,0.2)] hover:bg-[#FFFDF9]',
};

export const TactileButton: React.FC<TactileButtonProps> = ({
  variant = 'pink',
  pulse = false,
  sheen = true,
  className = '',
  onClick,
  children,
  type = 'button',
  disabled,
  ...rest
}) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.65;
    const x = e.clientX ? e.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
    const y = e.clientY ? e.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;
    const newRipple = { id: Date.now() + Math.random(), x, y, size };

    setRipples((prev) => [...prev.slice(-3), newRipple]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    onClick?.(e);
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
      whileTap={disabled ? undefined : { y: 3, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 480, damping: 22 }}
      onClick={handleClick}
      className={`relative overflow-hidden rounded-full font-bold inline-flex items-center justify-center gap-2.5 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD84D]/70 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${pulse ? 'animate-cta-pulse' : ''} ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {/* Continuous diagonal sheen */}
      {sheen && !disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-sheen"
        />
      )}

      {/* Touch / Click Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full bg-white/45 animate-ripple"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}

      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </motion.button>
  );
};
