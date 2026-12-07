import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownUp, Search } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { Product, ProductCategory, SortOption } from '../types';
import { TactileButton } from './TactileButton';
import { TiltProductCard } from './TiltProductCard';

interface ShopPageProps {
  products: Product[];
  initialCategory?: ProductCategory | 'all';
  onSelectCategory: (cat: ProductCategory | 'all') => void;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product, sourceRect: DOMRect) => void;
}

const CATEGORIES: Array<ProductCategory | 'all'> = ['all', 'women', 'men', 'accessories'];

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  initialCategory = 'all',
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCategory = initialCategory === 'all' || p.category === initialCategory;
      const matchesSearch =
        !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, initialCategory, sortBy, searchQuery]);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-28 min-h-[82vh]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col gap-2 border-b-2 border-[#3B1FA8]/10 pb-7 mb-8"
      >
        <span className="text-xs font-extrabold text-[#FF4D8D]">
          مجموعة طلة الكاملة
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#221454]">
            {CATEGORY_LABELS[initialCategory]}
          </h1>
          <span className="text-sm font-bold text-[#3B1FA8] tabular-nums">
            {filteredProducts.length} قطعة متوفرة
          </span>
        </div>
      </motion.div>

      {/* Controls Bar: Tactile Category Capsules + Sort + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
        <div
          className="flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="تصفية حسب القسم"
        >
          {CATEGORIES.map((cat) => {
            const active = initialCategory === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                whileTap={{ scale: 0.94 }}
                onClick={() => onSelectCategory(cat)}
                className={`relative px-5 py-2.5 text-xs sm:text-sm font-bold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-4 ${
                  active
                    ? 'text-white border-[#B6144F]'
                    : 'bg-white text-[#3B1FA8] border-[#DFD4FC] hover:bg-[#FFFDF8] shadow-sm'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="shop-cat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-l from-[#FF4D8D] to-[#3B1FA8] shadow-[0_10px_22px_-6px_rgba(255,77,141,0.5)]"
                  />
                )}
                <span className="relative z-10">{CATEGORY_LABELS[cat]}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Search & Price Sort */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#FF4D8D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن قطعة..."
              className="w-full sm:w-56 rounded-full bg-white border-2 border-[#3B1FA8]/15 pr-10 pl-4 py-2.5 text-sm text-[#221454] placeholder:text-[#221454]/45 focus:outline-none focus:border-[#FF4D8D] shadow-sm"
            />
          </div>

          <div className="relative flex items-center">
            <ArrowDownUp className="pointer-events-none absolute right-4 h-4 w-4 text-[#3B1FA8]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="ترتيب المنتجات حسب السعر"
              className="w-full sm:w-auto appearance-none rounded-full bg-white border-2 border-[#3B1FA8]/15 pr-10 pl-8 py-2.5 text-sm font-bold text-[#221454] focus:outline-none focus:border-[#FF4D8D] shadow-sm cursor-pointer"
            >
              <option value="featured">الترتيب الافتراضي</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center rounded-[24px] bg-white border-2 border-[#3B1FA8]/10 shadow-[0_20px_44px_-14px_rgba(59,31,168,0.18)]">
          <p className="font-display text-2xl font-extrabold text-[#221454] mb-2">
            لا توجد قطع مطابقة لبحثك
          </p>
          <p className="text-sm text-[#221454]/70 mb-6">
            جرّب تغيير كلمة البحث أو اختيار قسم آخر.
          </p>
          <TactileButton
            variant="pink"
            onClick={() => {
              setSearchQuery('');
              onSelectCategory('all');
            }}
            className="px-7 py-3 text-sm"
          >
            عرض جميع المنتجات
          </TactileButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
          {filteredProducts.map((product, idx) => (
            <TiltProductCard
              key={product.id}
              product={product}
              index={idx}
              onSelect={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
};
