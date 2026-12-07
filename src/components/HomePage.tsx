import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ShoppingBag, Sparkles } from 'lucide-react';
import { ATMOSPHERE_IMAGES } from '../data/catalog';
import { AppView, Product } from '../types';
import { ResilientImage } from './ResilientImage';
import { TactileButton } from './TactileButton';
import { TiltProductCard } from './TiltProductCard';

interface HomePageProps {
  products: Product[];
  onNavigate: (view: AppView) => void;
  onQuickAdd: (product: Product, sourceRect: DOMRect) => void;
}

const MARQUEE_PHRASES = [
  'توصيل لكل العراق',
  'خصومات موسمية',
  'وصل حديثاً',
  'دفع عند الاستلام',
  'تشكيلة طلة الجديدة',
  'خامات عالمية بروح عراقية',
];

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onNavigate,
  onQuickAdd,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroColsY = useTransform(heroScroll, [0, 1], ['0%', '14%']);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '-10%']);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });
  const storyImgY = useTransform(storyScroll, [0, 1], ['-8%', '8%']);
  const storyTextY = useTransform(storyScroll, [0, 1], ['4%', '-4%']);

  // Distribute distinct product images + #26 heroMain across 3 animated hero columns
  const col1Items = [
    { id: 'hero-main', image: ATMOSPHERE_IMAGES.heroMain, alt: 'طلة — إطلالة رئيسية', productId: null as string | null },
    ...products.slice(1, 4).map((p) => ({ id: p.id, image: p.image, alt: p.name, productId: p.id })),
  ];
  const col2Items = products
    .slice(4, 8)
    .map((p) => ({ id: p.id, image: p.image, alt: p.name, productId: p.id }));
  const col3Items = products
    .slice(11, 15)
    .map((p) => ({ id: p.id, image: p.image, alt: p.name, productId: p.id }));

  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const displayFeatured =
    featuredProducts.length >= 6 ? featuredProducts : products.slice(0, 6);

  return (
    <div className="relative z-10 overflow-x-hidden">
      {/* 1. Vibrant Animated 3-Column Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[92svh] flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Text & Animated Letter-by-Letter Title */}
            <motion.div
              style={{ y: heroTextY }}
              className="lg:col-span-6 relative z-20 flex flex-col items-start text-right"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 mb-4 text-sm font-extrabold text-[#3B1FA8]"
              >
                <Sparkles className="h-4 w-4 text-[#FF4D8D]" />
                <span>موسم الأناقة الحيوية · بغداد</span>
              </motion.div>

              {/* Letter-by-letter RTL calligraphic reveal for "طلة" */}
              <div className="relative mb-3">
                <motion.h1
                  initial={{ clipPath: 'inset(0 0 0 100%)', scale: 0.92 }}
                  animate={{
                    clipPath: [
                      'inset(0 0 0 100%)',
                      'inset(0 0 0 62%)',
                      'inset(0 0 0 28%)',
                      'inset(0 0 0 0%)',
                    ],
                    scale: [0.92, 1.04, 1.02, 1],
                  }}
                  transition={{
                    duration: 1.15,
                    times: [0, 0.35, 0.7, 1],
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-none bg-gradient-to-l from-[#3B1FA8] via-[#FF4D8D] to-[#FF7B3B] bg-clip-text text-transparent pb-2"
                >
                  طلة
                </motion.h1>

                {/* Staggered floating sparkle dots popping per letter beat */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="absolute -top-2 right-0 h-3.5 w-3.5 rounded-full bg-[#FFD84D] shadow-[0_4px_12px_rgba(255,216,77,0.8)]"
                />
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                  transition={{ delay: 0.65, duration: 0.4 }}
                  className="absolute -bottom-1 right-16 h-3 w-3 rounded-full bg-[#FF4D8D] shadow-[0_4px_12px_rgba(255,77,141,0.8)]"
                />
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.3, 1], opacity: 1 }}
                  transition={{ delay: 0.95, duration: 0.4 }}
                  className="absolute top-2 -left-4 h-3.5 w-3.5 rounded-full bg-[#3B1FA8] shadow-[0_4px_12px_rgba(59,31,168,0.6)]"
                />
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#221454] leading-[1.35] text-balance mb-5"
              >
                ستايل يمشي على إيقاعك، من شوارع بغداد لكل المحافظات
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#221454]/80 leading-relaxed max-w-xl mb-8"
              >
                اكتشف تشكيلة نابضة بالحياة من الفساتين، العبايات العصرية، البدلات، والستريت ستايل مع توصيل سريع لجميع مناطق العراق.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.85, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4"
              >
                <TactileButton
                  variant="pink"
                  pulse
                  onClick={() => onNavigate({ type: 'shop', category: 'all' })}
                  className="px-9 py-4 text-base sm:text-lg"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>تسوّق هسه</span>
                  <ArrowLeft className="h-5 w-5" />
                </TactileButton>

                <TactileButton
                  variant="lemon"
                  sheen={false}
                  onClick={() => onNavigate({ type: 'shop', category: 'women' })}
                  className="px-6 py-3.5 text-sm sm:text-base"
                >
                  <span>وصل حديثاً</span>
                </TactileButton>
              </motion.div>
            </motion.div>

            {/* 3 Animated Continuous Scrolling Photo Columns with 3D Perspective */}
            <motion.div
              style={{ y: heroColsY, perspective: 1400 }}
              className="lg:col-span-6 relative h-[430px] sm:h-[540px] lg:h-[620px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3B1FA8]/12 via-[#FF4D8D]/12 to-[#FFD84D]/20 p-3 sm:p-4 border-2 border-white/80 shadow-[0_32px_64px_-16px_rgba(59,31,168,0.28)]"
            >
              {/* Soft Top/Bottom Fade Masks */}
              <div className="pointer-events-none absolute top-0 inset-x-0 h-14 z-10 bg-gradient-to-b from-[#FFF6E9]/90 to-transparent" />
              <div className="pointer-events-none absolute bottom-0 inset-x-0 h-14 z-10 bg-gradient-to-t from-[#FFF6E9]/90 to-transparent" />

              <div
                className="grid grid-cols-3 gap-3 sm:gap-4 h-full"
                style={{ transform: 'rotateY(-4deg) rotateX(2deg)' }}
              >
                {/* Column 1 - Up Slow */}
                <div className="overflow-hidden h-full">
                  <div className="flex flex-col gap-3 sm:gap-4 animate-col-up-slow">
                    {[...col1Items, ...col1Items].map((item, idx) => (
                      <button
                        key={`c1-${item.id}-${idx}`}
                        type="button"
                        onClick={() =>
                          item.productId
                            ? onNavigate({ type: 'product', productId: item.productId })
                            : onNavigate({ type: 'shop', category: 'all' })
                        }
                        className="group relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-[24px] shadow-[0_14px_28px_-8px_rgba(59,31,168,0.32)] border-2 border-white cursor-pointer"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.alt}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Column 2 - Down Medium */}
                <div className="overflow-hidden h-full">
                  <div className="flex flex-col gap-3 sm:gap-4 animate-col-down-med">
                    {[...col2Items, ...col2Items].map((item, idx) => (
                      <button
                        key={`c2-${item.id}-${idx}`}
                        type="button"
                        onClick={() =>
                          onNavigate({ type: 'product', productId: item.productId })
                        }
                        className="group relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-[24px] shadow-[0_14px_28px_-8px_rgba(255,77,141,0.34)] border-2 border-white cursor-pointer"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.alt}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Column 3 - Up Fast */}
                <div className="overflow-hidden h-full">
                  <div className="flex flex-col gap-3 sm:gap-4 animate-col-up-fast">
                    {[...col3Items, ...col3Items].map((item, idx) => (
                      <button
                        key={`c3-${item.id}-${idx}`}
                        type="button"
                        onClick={() =>
                          onNavigate({ type: 'product', productId: item.productId })
                        }
                        className="group relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-[24px] shadow-[0_14px_28px_-8px_rgba(255,200,0,0.4)] border-2 border-white cursor-pointer"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.alt}
                          loading="eager"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Continuous Animated Marquee Strip */}
      <div className="relative overflow-hidden bg-gradient-to-l from-[#3B1FA8] via-[#5E2FD4] to-[#FF4D8D] py-3.5 border-y-4 border-[#FFD84D] shadow-[0_12px_30px_rgba(59,31,168,0.25)]">
        <div className="flex w-max animate-marquee-rtl">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 px-4">
              {MARQUEE_PHRASES.map((phrase, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center gap-8">
                  <span className="font-display text-sm sm:text-base font-bold text-white whitespace-nowrap">
                    {phrase}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full bg-[#FFD84D] shrink-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Departments as 3D Rounded Cards (24px corners + deep colored shadows) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-sm font-bold text-[#FF4D8D] block mb-1">
              اختيارات ملونة لكل يوم
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#221454]">
              أقسام طلة
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#221454]/75 max-w-md">
            اضغط على أي قسم لاستكشاف القطع المصممة بحيوية وجودة عالية.
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8"
          style={{ perspective: 1200 }}
        >
          {/* Women 3D Card (#28) */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, rotateY: 4, rotateX: 3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => onNavigate({ type: 'shop', category: 'women' })}
            className="group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-white text-right border-4 border-white shadow-[0_24px_48px_-12px_rgba(255,77,141,0.42)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF4D8D]/60"
          >
            <ResilientImage
              src={ATMOSPHERE_IMAGES.womenBanner}
              alt="قسم الأزياء النسائية"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B1FA8]/90 via-[#3B1FA8]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
              <span className="text-xs font-bold text-[#FFD84D] block mb-1">
                11 قطعة مميزة
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                نسائي
              </h3>
              <p className="text-sm text-white/90 mb-4">
                فساتين سهرة وعبايات مطرزة بألوان جريئة.
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FF4D8D] px-4 py-2 text-xs font-bold text-white border-b-4 border-[#B6144F] shadow-lg">
                <span>تصفح القسم</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.button>

          {/* Men 3D Card (#29) */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, rotateY: -4, rotateX: 3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => onNavigate({ type: 'shop', category: 'men' })}
            className="group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-white text-right border-4 border-white shadow-[0_24px_48px_-12px_rgba(59,31,168,0.42)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3B1FA8]/60"
          >
            <ResilientImage
              src={ATMOSPHERE_IMAGES.menBanner}
              alt="قسم الأزياء الرجالية"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#221454]/92 via-[#221454]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
              <span className="text-xs font-bold text-[#FFD84D] block mb-1">
                7 قطع مميزة
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                رجالي
              </h3>
              <p className="text-sm text-white/90 mb-4">
                بدلات شبابية وهوديز ستريت ستايل مريحة.
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD84D] px-4 py-2 text-xs font-bold text-[#221454] border-b-4 border-[#C98F00] shadow-lg">
                <span>تصفح القسم</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.button>

          {/* Accessories & Shoes Vibrant 3D Card (Custom 3D SVG Visual — zero duplicate product images) */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, rotateY: 4, rotateX: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => onNavigate({ type: 'shop', category: 'accessories' })}
            className="group relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#3B1FA8] via-[#6F32D6] to-[#FF4D8D] text-right border-4 border-white shadow-[0_24px_48px_-12px_rgba(255,200,0,0.48)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD84D]/70"
          >
            <div className="absolute inset-0 flex items-center justify-center p-8 pb-28">
              <svg
                viewBox="0 0 220 220"
                className="h-48 w-48 animate-float-spin drop-shadow-[0_22px_32px_rgba(0,0,0,0.28)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="accBag" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2A6" />
                    <stop offset="100%" stopColor="#FFD84D" />
                  </linearGradient>
                </defs>
                <circle cx="110" cy="110" r="88" fill="#FFFFFF" fillOpacity="0.14" />
                <path
                  d="M78 86V68C78 50 92 38 110 38C128 38 142 50 142 68V86"
                  fill="none"
                  stroke="#FFF6E9"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <rect
                  x="48"
                  y="82"
                  width="124"
                  height="102"
                  rx="24"
                  fill="url(#accBag)"
                />
                <circle cx="84" cy="112" r="7" fill="#3B1FA8" />
                <circle cx="136" cy="112" r="7" fill="#3B1FA8" />
                <path
                  d="M92 142C98 152 122 152 128 142"
                  fill="none"
                  stroke="#FF4D8D"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
              <span className="text-xs font-bold text-[#FFD84D] block mb-1">
                7 قطع مميزة
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                إكسسوارات وأحذية
              </h3>
              <p className="text-sm text-white/95 mb-4">
                سنيكرز وحقائب جلدية تكمل طلتك اليومية.
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#3B1FA8] border-b-4 border-[#D7CCFB] shadow-lg">
                <span>تصفح القسم</span>
                <ArrowLeft className="h-3.5 w-3.5 text-[#FF4D8D]" />
              </span>
            </div>
          </motion.button>
        </div>
      </section>

      {/* 4. Featured Products Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-sm font-bold text-[#3B1FA8] block mb-1">
              الأكثر طلباً هذا الأسبوع
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#221454]">
              قطع مختارة بعناية
            </h2>
          </div>

          <TactileButton
            variant="purple"
            onClick={() => onNavigate({ type: 'shop', category: 'all' })}
            className="px-6 py-3 text-sm self-start sm:self-auto"
          >
            <span>عرض كل التشكيلة</span>
            <ArrowLeft className="h-4 w-4" />
          </TactileButton>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
          {displayFeatured.map((product, idx) => (
            <TiltProductCard
              key={product.id}
              product={product}
              index={idx}
              onSelect={(productId) => onNavigate({ type: 'product', productId })}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* 5. Brand Story Section (#27 with Multi-layer Parallax) */}
      <section
        ref={storyRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24"
      >
        <div className="relative rounded-[32px] bg-gradient-to-bl from-[#3B1FA8] via-[#4D26C9] to-[#FF4D8D] p-6 sm:p-10 lg:p-14 text-white shadow-[0_32px_64px_-16px_rgba(59,31,168,0.45)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              style={{ y: storyImgY }}
              className="lg:col-span-5 relative aspect-[3/4] overflow-hidden rounded-[24px] border-4 border-[#FFD84D] shadow-[0_24px_48px_rgba(0,0,0,0.3)]"
            >
              <ResilientImage
                src={ATMOSPHERE_IMAGES.brandStory}
                alt="قصة متجر طلة"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div style={{ y: storyTextY }} className="lg:col-span-7 space-y-6">
              <span className="inline-block rounded-full bg-[#FFD84D] px-4 py-1.5 text-xs font-extrabold text-[#221454]">
                حكاية طلة
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.3] text-balance">
                أزياء وُلدت من طاقة بغداد، بتصميم يسبق الموضة
              </h2>
              <p className="text-base sm:text-lg text-white/90 leading-[1.85]">
                في «طلة» نحب الألوان الجريئة، التفاصيل الدقيقة، والإطلالة اللي تخطف الأنظار من أول لحظة. نختار لك قطعاً تجمع بين راحة الاستخدام اليومي وأناقة المناسبات، مع توصيل سريع يغطي بغداد وجميع المحافظات العراقية.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFD84D] tabular-nums">
                    25+
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 mt-1">قطعة منتقاة</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFD84D] tabular-nums">
                    18
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 mt-1">محافظة توصيل</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFD84D]">
                    100%
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 mt-1">دفع عند الاستلام</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
