import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AdminPage } from './components/AdminPage';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWorld } from './components/FloatingWorld';
import { FlyToCartOverlay } from './components/FlyToCartOverlay';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { MobileGlassNav } from './components/MobileGlassNav';
import { Navbar } from './components/Navbar';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ShopPage } from './components/ShopPage';
import {
  AppView,
  CartItem,
  FlyingItem,
  Order,
  OrderStatus,
  Product,
  ProductSize,
} from './types';
import {
  loadCart,
  loadOrders,
  loadProducts,
  resetDefaultProducts,
  saveCart,
  saveOrders,
  saveProducts,
} from './utils/format';

function parseViewFromPath(pathname: string): AppView {
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return { type: 'admin' };
  }
  if (pathname === '/shop') {
    return { type: 'shop', category: 'all' };
  }
  if (pathname.startsWith('/product/')) {
    const productId = pathname.replace('/product/', '').trim();
    if (productId) return { type: 'product', productId };
  }
  return { type: 'home' };
}

function viewToPath(view: AppView): string {
  switch (view.type) {
    case 'admin':
      return '/admin';
    case 'shop':
      return '/shop';
    case 'product':
      return `/product/${view.productId}`;
    case 'home':
    default:
      return '/';
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => loadProducts());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [view, setView] = useState<AppView>(() =>
    parseViewFromPath(window.location.pathname)
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBounceKey, setCartBounceKey] = useState(0);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    const onPopState = () => {
      setView(parseViewFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextView: AppView) => {
    const nextPath = viewToPath(nextView);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchFlyAnimation = (image: string, sourceRect?: DOMRect) => {
    if (!sourceRect) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-cart-target="true"]')
    );
    const visibleTarget = targets.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });

    if (!visibleTarget) return;
    const targetRect = visibleTarget.getBoundingClientRect();

    const id = Date.now() + Math.random();
    const fly: FlyingItem = {
      id,
      image,
      startX: sourceRect.left + sourceRect.width / 2 - 45,
      startY: sourceRect.top + sourceRect.height / 2 - 56,
      targetX: targetRect.left + targetRect.width / 2 - 16,
      targetY: targetRect.top + targetRect.height / 2 - 16,
    };

    setFlyingItems((prev) => [...prev, fly]);
    window.setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== id));
      setCartBounceKey((k) => k + 1);
    }, 640);
  };

  const handleAddToCart = (
    product: Product,
    size: ProductSize,
    quantity: number,
    sourceRect?: DOMRect
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          quantity,
        },
      ];
    });

    launchFlyAnimation(product.image, sourceRect);
    if (!sourceRect) {
      setCartBounceKey((k) => k + 1);
    }
  };

  const handleQuickAdd = (product: Product, sourceRect: DOMRect) => {
    handleAddToCart(product, 'M', 1, sourceRect);
  };

  const handleUpdateQuantity = (
    productId: string,
    size: ProductSize,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: ProductSize) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleSubmitOrder = (
    customerName: string,
    region: string,
    phone: string
  ): Order => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder: Order = {
      id: `#TL-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      region,
      phone,
      items: cart,
      total,
      status: 'قيد المراجعة',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handleAddProduct = (newProd: Omit<Product, 'id'>) => {
    const product: Product = {
      ...newProd,
      id: `p-${Date.now()}`,
    };
    setProducts((prev) => [product, ...prev]);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleResetProducts = () => {
    setProducts(resetDefaultProducts());
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const selectedProduct =
    view.type === 'product'
      ? products.find((p) => p.id === view.productId) ?? products[0]
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#FFF6E9] text-[#221454]">
        {/* Ambient 3D Floating World & Organic Blobs */}
        <FloatingWorld />

        {view.type !== 'admin' && (
          <Navbar
            currentView={view}
            cartCount={totalCartItems}
            cartBounceKey={cartBounceKey}
            onNavigate={navigate}
            onOpenCart={() => setCartOpen(true)}
          />
        )}

        <main className="flex-1 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={
                view.type === 'shop'
                  ? `shop-${view.category ?? 'all'}`
                  : view.type === 'product'
                    ? `product-${view.productId}`
                    : view.type
              }
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {view.type === 'home' && (
                <HomePage
                  products={products}
                  onNavigate={navigate}
                  onQuickAdd={handleQuickAdd}
                />
              )}

              {view.type === 'shop' && (
                <ShopPage
                  products={products}
                  initialCategory={view.category ?? 'all'}
                  onSelectCategory={(category) =>
                    navigate({ type: 'shop', category })
                  }
                  onSelectProduct={(productId) =>
                    navigate({ type: 'product', productId })
                  }
                  onQuickAdd={handleQuickAdd}
                />
              )}

              {view.type === 'product' && selectedProduct && (
                <ProductDetailPage
                  product={selectedProduct}
                  onBack={() =>
                    navigate({ type: 'shop', category: selectedProduct.category })
                  }
                  onAddToCart={handleAddToCart}
                />
              )}

              {view.type === 'admin' && (
                <AdminPage
                  products={products}
                  orders={orders}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onResetProducts={handleResetProducts}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onExitAdmin={() => navigate({ type: 'home' })}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {view.type !== 'admin' && <Footer onNavigate={navigate} />}

        {view.type !== 'admin' && (
          <MobileGlassNav
            currentView={view}
            cartCount={totalCartItems}
            cartBounceKey={cartBounceKey}
            onNavigate={navigate}
            onOpenCart={() => setCartOpen(true)}
          />
        )}

        <FlyToCartOverlay items={flyingItems} />

        <CartDrawer
          isOpen={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onSubmitOrder={handleSubmitOrder}
          onBrowseShop={() => navigate({ type: 'shop', category: 'all' })}
        />
      </div>
    </MotionConfig>
  );
}
