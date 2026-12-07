import React, { useState } from 'react';
import {
  ArrowRight,
  Edit3,
  Package,
  Plus,
  RotateCcw,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { Order, OrderStatus, Product, ProductCategory } from '../types';
import { formatIQD } from '../utils/format';
import { ResilientImage } from './ResilientImage';
import { TactileButton } from './TactileButton';

interface AdminPageProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onResetProducts: () => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onExitAdmin: () => void;
}

type AdminTab = 'products' | 'orders';

const ORDER_STATUSES: OrderStatus[] = ['قيد المراجعة', 'تم التجهيز', 'تم التوصيل'];

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  orders,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetProducts,
  onUpdateOrderStatus,
  onExitAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('women');
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formError, setFormError] = useState('');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormPrice('');
    setFormCategory('women');
    setFormImage('');
    setFormDescription('');
    setFormFeatured(false);
    setFormError('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormPrice(String(product.price));
    setFormCategory(product.category);
    setFormImage(product.image);
    setFormDescription(product.description);
    setFormFeatured(Boolean(product.featured));
    setFormError('');
    setIsAddModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(formPrice);
    if (formName.trim().length < 2) {
      setFormError('يرجى إدخال اسم المنتج.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError('يرجى إدخال سعر صحيح بالدينار العراقي.');
      return;
    }
    if (!formImage.trim().startsWith('http')) {
      setFormError('يرجى إدخال رابط صورة صالح يبدأ بـ http أو https.');
      return;
    }

    setFormError('');
    if (editingProduct) {
      onUpdateProduct({
        ...editingProduct,
        name: formName.trim(),
        price: numericPrice,
        category: formCategory,
        image: formImage.trim(),
        description: formDescription.trim() || 'قطعة مختارة من تشكيلة طلة.',
        featured: formFeatured,
      });
    } else {
      onAddProduct({
        name: formName.trim(),
        price: numericPrice,
        category: formCategory,
        image: formImage.trim(),
        description: formDescription.trim() || 'قطعة مختارة من تشكيلة طلة.',
        featured: formFeatured,
      });
    }

    setIsAddModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-28 min-h-screen">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#3B1FA8]/10 pb-6 mb-8">
        <div>
          <span className="text-xs font-extrabold text-[#FF4D8D]">
            إدارة المتجر · وصول خاص
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#221454] mt-1">
            لوحة تحكم طلة
          </h1>
        </div>
        <TactileButton
          variant="cream"
          sheen={false}
          onClick={onExitAdmin}
          className="px-5 py-2.5 text-sm self-start sm:self-auto"
        >
          <ArrowRight className="h-4 w-4 text-[#FF4D8D]" />
          <span>العودة للمتجر</span>
        </TactileButton>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="rounded-[24px] bg-white border-2 border-white p-6 shadow-[0_18px_36px_-12px_rgba(59,31,168,0.18)]">
          <span className="text-xs font-bold text-[#3B1FA8]">عدد المنتجات</span>
          <p className="font-display text-3xl font-extrabold text-[#221454] tabular-nums mt-1">
            {products.length}
          </p>
        </div>
        <div className="rounded-[24px] bg-white border-2 border-white p-6 shadow-[0_18px_36px_-12px_rgba(255,77,141,0.2)]">
          <span className="text-xs font-bold text-[#FF4D8D]">الطلبات المسجلة</span>
          <p className="font-display text-3xl font-extrabold text-[#221454] tabular-nums mt-1">
            {orders.length}
          </p>
        </div>
        <div className="rounded-[24px] bg-gradient-to-l from-[#3B1FA8] to-[#FF4D8D] text-white p-6 shadow-[0_18px_36px_-12px_rgba(59,31,168,0.35)]">
          <span className="text-xs font-bold text-[#FFD84D]">إجمالي قيمة الطلبات</span>
          <p className="font-display text-3xl font-extrabold tabular-nums mt-1">
            {formatIQD(totalRevenue)}
          </p>
        </div>
      </div>

      {/* Tabs + Primary Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <TactileButton
            variant={activeTab === 'products' ? 'purple' : 'cream'}
            sheen={false}
            onClick={() => setActiveTab('products')}
            className="px-5 py-2.5 text-sm"
          >
            <Package className="h-4 w-4" />
            <span>المنتجات ({products.length})</span>
          </TactileButton>
          <TactileButton
            variant={activeTab === 'orders' ? 'purple' : 'cream'}
            sheen={false}
            onClick={() => setActiveTab('orders')}
            className="px-5 py-2.5 text-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>الطلبات ({orders.length})</span>
          </TactileButton>
        </div>

        {activeTab === 'products' && (
          <div className="flex flex-wrap items-center gap-3">
            {confirmReset ? (
              <div className="flex items-center gap-2 bg-white border-2 border-[#FF4D8D]/40 px-4 py-2 rounded-full text-xs shadow-sm">
                <span className="font-bold text-[#221454]">تأكيد استعادة الافتراضي؟</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProducts();
                    setConfirmReset(false);
                  }}
                  className="text-[#FF4D8D] font-extrabold hover:underline cursor-pointer"
                >
                  نعم
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-[#221454]/60 hover:text-[#221454] cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            ) : (
              <TactileButton
                variant="cream"
                sheen={false}
                onClick={() => setConfirmReset(true)}
                className="px-4 py-2 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#3B1FA8]" />
                <span>استعادة الافتراضي</span>
              </TactileButton>
            )}

            <TactileButton
              variant="pink"
              onClick={openAddModal}
              className="px-5 py-2.5 text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>إضافة منتج جديد</span>
            </TactileButton>
          </div>
        )}
      </div>

      {/* Products Table */}
      {activeTab === 'products' ? (
        <div className="overflow-x-auto rounded-[24px] border-2 border-white bg-white shadow-[0_24px_48px_-14px_rgba(59,31,168,0.18)]">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-[#3B1FA8]/10 bg-[#FFF6E9] text-xs font-bold text-[#3B1FA8]">
              <tr>
                <th className="py-4 px-5">المنتج</th>
                <th className="py-4 px-5">القسم</th>
                <th className="py-4 px-5">السعر</th>
                <th className="py-4 px-5">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3B1FA8]/8">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-[#FFF6E9]/60 transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-11 shrink-0 overflow-hidden rounded-[12px] bg-[#FFF6E9] border border-[#3B1FA8]/10">
                        <ResilientImage
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#221454] truncate">
                          {product.name}
                        </p>
                        {product.featured && (
                          <span className="text-[11px] font-bold text-[#FF4D8D]">
                            مختار بالرئيسية
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 font-medium text-[#221454]/75 whitespace-nowrap">
                    {CATEGORY_LABELS[product.category]}
                  </td>
                  <td className="py-3.5 px-5 tabular-nums font-extrabold text-[#3B1FA8] whitespace-nowrap">
                    {formatIQD(product.price)}
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-[#3B1FA8] bg-[#FFF6E9] hover:bg-[#FFD84D] rounded-full transition-colors cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>تعديل</span>
                      </button>

                      {confirmDeleteId === product.id ? (
                        <div className="inline-flex items-center gap-2 bg-red-100 border border-red-300 px-3 py-1 rounded-full text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteProduct(product.id);
                              setConfirmDeleteId(null);
                            }}
                            className="text-red-600 font-extrabold hover:underline cursor-pointer"
                          >
                            حذف
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-[#221454]/70 cursor-pointer"
                          >
                            إلغاء
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(product.id)}
                          aria-label={`حذف ${product.name}`}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-full transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>حذف</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Orders */
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="py-20 text-center rounded-[24px] border-2 border-white bg-white shadow-[0_20px_44px_-14px_rgba(59,31,168,0.16)]">
              <ShoppingCart className="h-12 w-12 text-[#FF4D8D]/50 mx-auto mb-3" />
              <p className="font-display text-xl font-extrabold text-[#221454] mb-1">
                لا توجد طلبات مسجلة حتى الآن
              </p>
              <p className="text-sm text-[#221454]/70">
                عند إرسال أي طلب تجريبي من السلة، سيظهر هنا بكامل تفاصيله.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="rounded-[24px] border-2 border-white bg-white p-5 sm:p-6 shadow-[0_18px_36px_-12px_rgba(59,31,168,0.16)] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#3B1FA8]/10 pb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="tabular-nums font-extrabold text-[#FF4D8D]">
                        {order.id}
                      </span>
                      <span className="text-xs text-[#221454]/60 tabular-nums">
                        {new Date(order.createdAt).toLocaleString('ar-IQ')}
                      </span>
                    </div>
                    <p className="font-bold text-[#221454] mt-1">
                      {order.customerName} — {order.region}
                    </p>
                    <p className="text-xs text-[#221454]/70 tabular-nums mt-0.5" dir="ltr">
                      {order.phone}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      aria-label={`حالة الطلب ${order.id}`}
                      className="rounded-full bg-[#FFF6E9] border-2 border-[#3B1FA8]/15 px-4 py-1.5 text-xs font-bold text-[#3B1FA8] focus:outline-none focus:border-[#FF4D8D] cursor-pointer"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <span className="tabular-nums text-base font-extrabold text-[#3B1FA8] whitespace-nowrap">
                      {formatIQD(order.total)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.productId}-${item.size}`}
                      className="flex items-center gap-3 rounded-[16px] bg-[#FFF6E9] p-2.5 border border-[#3B1FA8]/10"
                    >
                      <div className="h-12 w-10 shrink-0 overflow-hidden rounded-[10px]">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 text-xs">
                        <p className="font-bold text-[#221454] truncate">
                          {item.name}
                        </p>
                        <p className="text-[#3B1FA8] font-medium mt-0.5 tabular-nums">
                          القياس: {item.size} · الكمية: {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#221454]/50 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-[28px] bg-[#FFF6E9] border-4 border-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#3B1FA8]/10 bg-white px-6 py-4">
              <h2 className="font-display text-lg font-extrabold text-[#221454]">
                {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </h2>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="h-8 w-8 rounded-full bg-[#FFF6E9] flex items-center justify-center text-[#3B1FA8] hover:bg-[#FF4D8D] hover:text-white cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSaveProduct}
              className="p-6 space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <div>
                <label className="block text-xs font-bold text-[#3B1FA8] mb-1.5">
                  اسم المنتج
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-4 py-2.5 text-sm text-[#221454] focus:outline-none focus:border-[#FF4D8D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B1FA8] mb-1.5">
                    السعر (د.ع)
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    step={500}
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-4 py-2.5 text-sm text-[#221454] tabular-nums focus:outline-none focus:border-[#FF4D8D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#3B1FA8] mb-1.5">
                    القسم
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-4 py-2.5 text-sm text-[#221454] focus:outline-none focus:border-[#FF4D8D]"
                  >
                    <option value="women">نسائي</option>
                    <option value="men">رجالي</option>
                    <option value="accessories">إكسسوارات وأحذية</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1FA8] mb-1.5">
                  رابط الصورة
                </label>
                <input
                  type="url"
                  required
                  dir="ltr"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://images.pexels.com/..."
                  className="w-full rounded-full bg-white border-2 border-[#3B1FA8]/15 px-4 py-2.5 text-sm text-left text-[#221454] focus:outline-none focus:border-[#FF4D8D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B1FA8] mb-1.5">
                  وصف القطعة
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full rounded-[20px] bg-white border-2 border-[#3B1FA8]/15 px-4 py-2.5 text-sm text-[#221454] focus:outline-none focus:border-[#FF4D8D]"
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm font-bold text-[#221454] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#FF4D8D]"
                />
                <span>عرض في «قطع مختارة بعناية» بالصفحة الرئيسية</span>
              </label>

              {formError && (
                <p className="text-xs font-bold text-red-600 bg-red-100 border border-red-300 rounded-full px-4 py-2">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <TactileButton
                  variant="cream"
                  sheen={false}
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 text-xs"
                >
                  إلغاء
                </TactileButton>
                <TactileButton type="submit" variant="pink" className="px-6 py-2.5 text-sm">
                  {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}
                </TactileButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
