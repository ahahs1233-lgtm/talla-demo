import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Check, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { Product, ProductSize } from '../types';
import { formatIQD } from '../utils/format';
import { ResilientImage } from './ResilientImage';
import { TactileButton } from './TactileButton';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (
    product: Product,
    size: ProductSize,
    quantity: number,
    sourceRect?: DOMRect
  ) => void;
}

const SIZES: ProductSize[] = ['S', 'M', 'L', 'XL'];

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const imageBoxRef = useRef<HTMLDivElement>(null);

  // Interactive 3D tilt for the hero product photo
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!imageBoxRef.current) return;
    const rect = imageBoxRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleAdd = () => {
    const rect = imageBoxRef.current?.getBoundingClientRect();
    onAddToCart(product, selectedSize, quantity, rect);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-28">
      <TactileButton
        variant="cream"
        sheen={false}
        onClick={onBack}
        className="px-5 py-2.5 text-sm mb-8"
      >
        <ArrowRight className="h-4 w-4 text-[#FF4D8D]" />
        <span>العودة للمتجر</span>
      </TactileButton>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Large 3D Interactive Product Image */}
        <div className="lg:col-span-6" style={{ perspective: 1300 }}>
          <motion.div
            ref={imageBoxRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[24px] bg-white border-4 border-white shadow-[0_32px_64px_-16px_rgba(59,31,168,0.36)]"
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[20px]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                loading="eager"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 1.3 }}
              onClick={() => setLiked((prev) => !prev)}
              aria-label={liked ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
              className={`absolute top-5 left-5 h-12 w-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-colors ${
                liked
                  ? 'bg-[#FF4D8D] text-white'
                  : 'bg-white/90 text-[#3B1FA8] hover:bg-white'
              }`}
            >
              <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
            </motion.button>
          </motion.div>
        </div>

        {/* Contiguous Colorful Purchase Module */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:sticky lg:top-28 rounded-[24px] bg-white/92 backdrop-blur-md border-2 border-white p-6 sm:p-9 shadow-[0_24px_48px_-14px_rgba(59,31,168,0.2)] flex flex-col gap-6"
        >
          <div className="border-b border-[#3B1FA8]/10 pb-5">
            <span className="inline-block text-xs font-extrabold text-[#FF4D8D] mb-2">
              {CATEGORY_LABELS[product.category]}
            </span>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#221454] leading-snug mb-3">
              {product.name}
            </h1>
            <p className="tabular-nums text-3xl font-extrabold text-[#3B1FA8]">
              {formatIQD(product.price)}
            </p>
          </div>

          <p className="text-base sm:text-lg text-[#221454]/80 leading-[1.85]">
            {product.description}
          </p>

          {/* Animated Capsule Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-[#221454]">اختر القياس</span>
              <span className="text-xs font-bold text-[#3B1FA8]">
                القياس المحدد: {selectedSize}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <motion.button
                    key={size}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setSelectedSize(size)}
                    className={`relative h-12 rounded-full font-extrabold text-sm cursor-pointer transition-colors border-b-4 ${
                      active
                        ? 'text-white border-[#220F6B]'
                        : 'bg-[#FFF6E9] text-[#3B1FA8] border-[#E8D8BE] hover:bg-[#FFEBF3]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pdp-size-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-l from-[#3B1FA8] to-[#FF4D8D] shadow-[0_10px_20px_-6px_rgba(255,77,141,0.5)]"
                      />
                    )}
                    <span className="relative z-10">{size}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center justify-between py-2">
            <span className="text-sm font-bold text-[#221454]">الكمية</span>
            <div className="inline-flex items-center rounded-full bg-[#FFF6E9] border-2 border-[#3B1FA8]/15 p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="تقليل الكمية"
                className="h-10 w-10 rounded-full flex items-center justify-center text-[#3B1FA8] hover:bg-white transition-colors cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center tabular-nums font-extrabold text-[#221454]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="زيادة الكمية"
                className="h-10 w-10 rounded-full flex items-center justify-center text-[#3B1FA8] hover:bg-white transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Primary Tactile 3D Add to Cart CTA */}
          <TactileButton
            variant="pink"
            onClick={handleAdd}
            className="w-full py-4 px-6 text-base sm:text-lg"
          >
            {justAdded ? (
              <>
                <Check className="h-5 w-5" />
                <span>تمت الإضافة للسلة!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-5 w-5" />
                <span>أضف للسلة — {formatIQD(product.price * quantity)}</span>
              </>
            )}
          </TactileButton>

          <div className="rounded-[18px] bg-[#FFF6E9] p-4 text-xs sm:text-sm text-[#221454]/80 space-y-1.5 border border-[#FFD84D]/50">
            <p className="font-bold text-[#3B1FA8]">
              توصيل سريع إلى بغداد وكافة محافظات العراق
            </p>
            <p>الدفع نقداً عند الاستلام مع إمكانية المعاينة (طلب تجريبي).</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
