import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpLeft, Heart, ShoppingBag } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { Product } from '../types';
import { formatIQD } from '../utils/format';
import { ResilientImage } from './ResilientImage';
import { TactileButton } from './TactileButton';

interface TiltProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onQuickAdd?: (product: Product, sourceRect: DOMRect) => void;
  index?: number;
}

const SHADOW_PALETTES = [
  'shadow-[0_22px_42px_-12px_rgba(59,31,168,0.28)] hover:shadow-[0_28px_52px_-10px_rgba(255,77,141,0.42)]',
  'shadow-[0_22px_42px_-12px_rgba(255,77,141,0.28)] hover:shadow-[0_28px_52px_-10px_rgba(59,31,168,0.42)]',
  'shadow-[0_22px_42px_-12px_rgba(255,196,0,0.34)] hover:shadow-[0_28px_52px_-10px_rgba(255,77,141,0.42)]',
];

export const TiltProductCard: React.FC<TiltProductCardProps> = ({
  product,
  onSelect,
  onQuickAdd,
  index = 0,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [liked, setLiked] = useState(false);
  const [popping, setPopping] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 240,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 240,
    damping: 20,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCardPress = () => {
    setPopping(true);
    window.setTimeout(() => {
      onSelect(product.id);
    }, 140);
  };

  const shadowClass = SHADOW_PALETTES[index % SHADOW_PALETTES.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1100 }}
      className="group"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleCardPress}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardPress();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`${product.name} — ${formatIQD(product.price)}`}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={{ scale: 0.98 }}
        className={`relative flex flex-col cursor-pointer rounded-[24px] bg-white border-2 border-[#3B1FA8]/10 transition-shadow duration-300 ${shadowClass} focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF4D8D]/50`}
      >
        {/* Image Frame (24px rounded top + Z-pop on click) */}
        <div
          ref={imgRef}
          style={{
            transform: popping ? 'translateZ(48px) scale(1.06)' : 'translateZ(18px)',
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] m-0 bg-[#FFF6E9]"
        >
          <ResilientImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />

          {/* Soft Gradient Overlay at Bottom */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#221454]/45 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

          {/* Floating Heart Favorite Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 1.3 }}
            onClick={(e) => {
              e.stopPropagation();
              setLiked((prev) => !prev);
            }}
            aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
            className={`absolute top-3.5 left-3.5 h-10 w-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-md ${
              liked
                ? 'bg-[#FF4D8D] text-white'
                : 'bg-white/85 text-[#3B1FA8] hover:bg-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
          </motion.button>

          {/* Quick View / Add Action Bar on Hover */}
          <div className="absolute bottom-3.5 inset-x-3.5 flex items-center justify-between gap-2">
            {onQuickAdd && (
              <TactileButton
                variant="lemon"
                sheen={false}
                onClick={(e) => {
                  e.stopPropagation();
                  const rect = imgRef.current?.getBoundingClientRect();
                  if (rect) onQuickAdd(product, rect);
                }}
                className="px-3.5 py-2 text-xs"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>أضف سريعاً</span>
              </TactileButton>
            )}

            <span className="mr-auto inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-[#3B1FA8] shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
              <span>التفاصيل</span>
              <ArrowUpLeft className="h-3.5 w-3.5 text-[#FF4D8D]" />
            </span>
          </div>
        </div>

        {/* Clean Colorful Metadata */}
        <div
          className="flex flex-col gap-1.5 px-5 py-4"
          style={{ transform: 'translateZ(24px)' }}
        >
          <span className="text-xs font-bold text-[#FF4D8D]">
            {CATEGORY_LABELS[product.category]}
          </span>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base font-bold text-[#221454] group-hover:text-[#3B1FA8] transition-colors truncate">
              {product.name}
            </h3>
            <span className="tabular-nums text-sm font-extrabold text-[#3B1FA8] whitespace-nowrap shrink-0">
              {formatIQD(product.price)}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};
