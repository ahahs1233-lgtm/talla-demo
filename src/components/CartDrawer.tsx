import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Order } from '../types';
import { formatIQD } from '../utils/format';
import { ResilientImage } from './ResilientImage';
import { TactileButton } from './TactileButton';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: CartItem['size'], delta: number) => void;
  onRemoveItem: (productId: string, size: CartItem['size']) => void;
  onSubmitOrder: (customerName: string, region: string, phone: string) => Order;
  onBrowseShop: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'success';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onSubmitOrder,
  onBrowseShop,
}) => {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [region, setRegion] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      if (step === 'success') {
        setStep('cart');
        setConfirmedOrder(null);
      }
      setErrorMsg('');
    }, 300);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedRegion = region.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('يرجى إدخال الاسم الكامل.');
      return;
    }
    if (trimmedRegion.length < 3) {
      setErrorMsg('يرجى إدخال المحافظة والمنطقة.');
      return;
    }
    if (trimmedPhone.replace(/\s+/g, '').length < 8) {
      setErrorMsg('يرجى إدخال رقم هاتف صحيح للتواصل.');
      return;
    }

    setErrorMsg('');
    const order = onSubmitOrder(trimmedName, trimmedRegion, trimmedPhone);
    setConfirmedOrder(order);
    setCustomerName('');
    setRegion('');
    setPhone('');
    setStep('success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#221454]/45 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF6E9] border-r-4 border-white shadow-[0_24px_60px_rgba(59,31,168,0.35)]"
            aria-label="سلة التسوق"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#3B1FA8]/10 bg-white/75 backdrop-blur-md px-6 py-5">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      setErrorMsg('');
                    }}
                    className="p-1.5 rounded-full bg-[#FFF6E9] text-[#3B1FA8] hover:text-[#FF4D8D] cursor-pointer"
                    aria-label="رجوع للسلة"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <h2 className="font-display text-lg font-extrabold text-[#221454]">
                  {step === 'cart' && 'سلة التسوق'}
                  {step === 'checkout' && 'معلومات التوصيل'}
                  {step === 'success' && 'تأكيد الطلب'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="h-9 w-9 rounded-full bg-[#FFF6E9] flex items-center justify-center text-[#3B1FA8] hover:bg-[#FF4D8D] hover:text-white transition-colors cursor-pointer"
                aria-label="إغلاق السلة"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === 'success' && confirmedOrder ? (
                <div className="flex flex-col items-center text-center py-8">
                  <div className="h-16 w-16 rounded-full bg-[#FFD84D] flex items-center justify-center shadow-[0_14px_28px_rgba(255,216,77,0.5)] mb-4">
                    <CheckCircle2 className="h-9 w-9 text-[#3B1FA8]" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-[#221454] mb-2">
                    تم استلام طلبك التجريبي!
                  </h3>
                  <p className="text-sm text-[#221454]/75 leading-relaxed mb-6">
                    شكراً لاختيارك «طلة». هذا طلب تجريبي بدون دفع حقيقي، وتم حفظه في سجل المتجر بنجاح.
                  </p>

                  <div className="w-full rounded-[24px] bg-white border-2 border-[#3B1FA8]/10 p-5 text-right space-y-3 text-sm mb-8 shadow-[0_16px_32px_-12px_rgba(59,31,168,0.18)]">
                    <div className="flex justify-between">
                      <span className="text-[#221454]/65">رقم الطلب</span>
                      <span className="tabular-nums font-extrabold text-[#FF4D8D]">
                        {confirmedOrder.id}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#221454]/65">الاسم</span>
                      <span className="font-bold text-[#221454]">
                        {confirmedOrder.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#221454]/65">المنطقة</span>
                      <span className="font-bold text-[#221454]">
                        {confirmedOrder.region}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#221454]/65">الهاتف</span>
                      <span className="tabular-nums font-bold text-[#221454]" dir="ltr">
                        {confirmedOrder.phone}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#3B1FA8]/10 pt-3">
                      <span className="font-extrabold text-[#221454]">المجموع</span>
                      <span className="tabular-nums font-extrabold text-[#3B1FA8]">
                        {formatIQD(confirmedOrder.total)}
                      </span>
                    </div>
                  </div>

                  <TactileButton
                    variant="purple"
                    onClick={() => {
                      handleClose();
                      onBrowseShop();
                    }}
                    className="w-full py-3.5 text-sm"
                  >
                    مواصلة التسوق
                  </TactileButton>
                </div>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20">
                  <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center shadow-[0_14px_28px_rgba(59,31,168,0.15)] mb-4">
                    <ShoppingBag className="h-8 w-8 text-[#FF4D8D]" />
                  </div>
                  <p className="font-display text-xl font-extrabold text-[#221454] mb-2">
                    سلتك فارغة حالياً
                  </p>
                  <p className="text-sm text-[#221454]/70 mb-6">
                    اكتشف القطع المميزة في متجر طلة وأضف ما يعجبك.
                  </p>
                  <TactileButton
                    variant="pink"
                    onClick={() => {
                      handleClose();
                      onBrowseShop();
                    }}
                    className="px-7 py-3 text-sm"
                  >
                    تصفح المتجر
                  </TactileButton>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 rounded-[20px] bg-white p-3.5 border border-[#3B1FA8]/10 shadow-[0_10px_24px_-10px_rgba(59,31,168,0.16)]"
                    >
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-[16px] bg-[#FFF6E9]">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-sm font-bold text-[#221454] truncate">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.productId, item.size)}
                              aria-label={`حذف ${item.name}`}
                              className="text-[#221454]/45 hover:text-[#FF4D8D] transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-xs font-bold text-[#FF4D8D] mt-1">
                            القياس: {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-full bg-[#FFF6E9] border border-[#3B1FA8]/15 p-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.size, -1)
                              }
                              aria-label="تقليل الكمية"
                              className="h-7 w-7 rounded-full flex items-center justify-center text-[#3B1FA8] hover:bg-white cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums font-extrabold text-[#221454]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.size, 1)
                              }
                              aria-label="زيادة الكمية"
                              className="h-7 w-7 rounded-full flex items-center justify-center text-[#3B1FA8] hover:bg-white cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="tabular-nums text-sm font-extrabold text-[#3B1FA8]">
                            {formatIQD(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form
                  id="talla-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-4"
                >
                  <div className="rounded-[18px] bg-[#FFD84D]/35 border border-[#FFD84D] p-4 text-xs font-bold text-[#221454] leading-relaxed">
                    هذا الطلب تجريبي بالكامل بدون دفع إلكتروني، لتجربة مسار الطلب وحفظه في المتجر.
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-sm font-bold text-[#221454] mb-1.5"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="مثال: نور الهدى كريم"
                      className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-5 py-3 text-sm text-[#221454] placeholder:text-[#221454]/40 focus:outline-none focus:border-[#FF4D8D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-region"
                      className="block text-sm font-bold text-[#221454] mb-1.5"
                    >
                      المحافظة والمنطقة
                    </label>
                    <input
                      id="checkout-region"
                      type="text"
                      required
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      placeholder="مثال: بغداد — الكرادة"
                      className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-5 py-3 text-sm text-[#221454] placeholder:text-[#221454]/40 focus:outline-none focus:border-[#FF4D8D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-sm font-bold text-[#221454] mb-1.5"
                    >
                      رقم الهاتف
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0770 123 4567"
                      className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-5 py-3 text-sm text-right text-[#221454] placeholder:text-[#221454]/40 focus:outline-none focus:border-[#FF4D8D]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-bold text-red-600 bg-red-100 border border-red-300 rounded-full px-4 py-2">
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && step !== 'success' && (
              <div className="border-t border-[#3B1FA8]/10 bg-white/90 backdrop-blur-md px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-base">
                  <span className="font-bold text-[#221454]/75">المجموع الكلي</span>
                  <span className="tabular-nums text-xl font-extrabold text-[#3B1FA8]">
                    {formatIQD(subtotal)}
                  </span>
                </div>

                {step === 'cart' ? (
                  <TactileButton
                    variant="pink"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 text-sm"
                  >
                    إتمام الطلب
                  </TactileButton>
                ) : (
                  <TactileButton
                    type="submit"
                    form="talla-checkout-form"
                    variant="pink"
                    className="w-full py-3.5 text-sm"
                  >
                    تأكيد الطلب التجريبي
                  </TactileButton>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
