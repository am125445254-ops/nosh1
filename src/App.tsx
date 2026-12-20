import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { AuthModal } from './components/AuthModal';
import { BrandsStrip } from './components/BrandsStrip';
import { CartDrawer } from './components/CartDrawer';
import { CategoriesSection } from './components/CategoriesSection';
import { Footer } from './components/Footer';
import { Header, type NavSectionId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductModal } from './components/ProductModal';
import { ProductShowcase } from './components/ProductShowcase';
import { ReviewsAndArticles } from './components/ReviewsAndArticles';
import { Toast } from './components/Toast';
import { WholesaleBanner } from './components/WholesaleBanner';
import { WholesaleModal } from './components/WholesaleModal';
import {
  PRODUCTS,
  type CartItem,
  type CategoryFilter,
  type Product,
  type SavedOrder,
} from './data/store';

const STORAGE_CART_KEY = 'nooshino_cart_v1';
const STORAGE_ORDERS_KEY = 'nooshino_orders_v1';
const STORAGE_USER_KEY = 'nooshino_user_phone_v1';

const DEFAULT_CART: CartItem[] = [
  { ...PRODUCTS[0], qty: 1 },
  { ...PRODUCTS[3], qty: 1 },
];

function loadCartFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return DEFAULT_CART;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_CART;
    const valid = parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as CartItem).id === 'number' &&
        typeof (item as CartItem).name === 'string' &&
        typeof (item as CartItem).discountPrice === 'number' &&
        typeof (item as CartItem).qty === 'number' &&
        (item as CartItem).qty > 0
    );
    return valid;
  } catch {
    return DEFAULT_CART;
  }
}

function loadOrdersFromStorage(): SavedOrder[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_ORDERS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (order): order is SavedOrder =>
        Boolean(order) &&
        typeof order === 'object' &&
        typeof (order as SavedOrder).id === 'string' &&
        typeof (order as SavedOrder).total === 'number'
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [couponApplied, setCouponApplied] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(loadCartFromStorage);
  const [orders, setOrders] = useState<SavedOrder[]>(loadOrdersFromStorage);
  const [userPhone, setUserPhone] = useState<string | null>(() => {
    try {
      const value = window.localStorage.getItem(STORAGE_USER_KEY);
      return value && value.trim() ? value : null;
    } catch {
      return null;
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wholesaleOpen, setWholesaleOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [articleOpen, setArticleOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (userPhone) {
        window.localStorage.setItem(STORAGE_USER_KEY, userPhone);
      } else {
        window.localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [userPhone]);

  // Close open drawers/modals on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (selectedProduct) setSelectedProduct(null);
      else if (articleOpen) setArticleOpen(false);
      else if (wholesaleOpen) setWholesaleOpen(false);
      else if (authOpen) setAuthOpen(false);
      else if (cartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, articleOpen, wholesaleOpen, authOpen, cartOpen]);

  // Update active header link on scroll
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds: NavSectionId[] = ['hero', 'products', 'wholesale', 'articles'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeBrand) {
        return product.brand === activeBrand;
      }
      if (activeFilter === 'all') return true;
      if (activeFilter === 'discount') return product.discountPercent > 0;
      return product.category === activeFilter;
    });
  }, [activeFilter, activeBrand]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const handleFilterChange = useCallback((filter: CategoryFilter) => {
    setActiveBrand(null);
    setActiveFilter(filter);
  }, []);

  const handleSelectCategory = useCallback(
    (filter: CategoryFilter) => {
      setActiveBrand(null);
      setActiveFilter(filter);
      scrollToSection('products');
    },
    [scrollToSection]
  );

  const handleSelectBrand = useCallback(
    (brandKey: string) => {
      if (activeBrand === brandKey) {
        setActiveBrand(null);
        return;
      }
      setActiveBrand(brandKey);
      setActiveFilter('all');
      scrollToSection('products');
    },
    [activeBrand, scrollToSection]
  );

  const handleAddToCart = useCallback(
    (product: Product, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + qty } : item
          );
        }
        return [...prev, { ...product, qty }];
      });
      showToast('محصول به سبد خرید اضافه شد');
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === productId ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback(
    (productId: number) => {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      showToast('محصول از سبد خرید حذف شد');
    },
    [showToast]
  );

  const handleApplyCoupon = useCallback(
    (code: string): boolean => {
      if (code.toUpperCase() === 'NOOSHINO10') {
        setCouponApplied(true);
        showToast('کد تخفیف ۱۰٪ با موفقیت اعمال شد');
        return true;
      }
      showToast('کد تخفیف معتبر نیست (نمونه: NOOSHINO10)');
      return false;
    },
    [showToast]
  );

  const handleCheckout = useCallback((): { orderId: string; total: number } | null => {
    if (cart.length === 0) {
      showToast('سبد خرید خالی است');
      return null;
    }
    const subtotal = cart.reduce((sum, item) => sum + item.discountPrice * item.qty, 0);
    const total = couponApplied ? Math.round(subtotal * 0.9) : subtotal;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const orderId = `NSH-${Math.floor(100000 + Math.random() * 900000)}`;
    const today = new Intl.DateTimeFormat('fa-IR').format(new Date());

    setOrders((prev) => [{ id: orderId, date: today, total, itemCount, couponApplied }, ...prev]);
    setCart([]);
    setCouponApplied(false);
    showToast('سفارش شما با موفقیت ثبت شد');
    return { orderId, total };
  }, [cart, couponApplied, showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        activeSection={activeSection}
        cartCount={cartCount}
        userPhone={userPhone}
        onNavigate={(section) => {
          setActiveSection(section);
          scrollToSection(section);
        }}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onShopNow={() => scrollToSection('products')}
          onWholesale={() => scrollToSection('wholesale')}
        />

        <CategoriesSection onSelectCategory={handleSelectCategory} />

        <ProductShowcase
          products={filteredProducts}
          activeFilter={activeFilter}
          activeBrand={activeBrand}
          onFilterChange={handleFilterChange}
          onClearBrand={() => setActiveBrand(null)}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        <BrandsStrip activeBrand={activeBrand} onSelectBrand={handleSelectBrand} />

        <WholesaleBanner onOpenModal={() => setWholesaleOpen(true)} />

        <ReviewsAndArticles onOpenArticle={() => setArticleOpen(true)} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        couponApplied={couponApplied}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onApplyCoupon={handleApplyCoupon}
        onCheckout={handleCheckout}
      />

      <WholesaleModal
        open={wholesaleOpen}
        onClose={() => setWholesaleOpen(false)}
        onSubmitted={() => showToast('درخواست قیمت عمده شما با موفقیت ثبت شد')}
      />

      <AuthModal
        open={authOpen}
        userPhone={userPhone}
        orders={orders}
        onClose={() => setAuthOpen(false)}
        onPhoneSubmitted={() => showToast('کد تایید برای شماره شما ارسال شد')}
        onVerified={(phone) => {
          setUserPhone(phone);
          showToast('به پنل کاربری نوشینو خوش آمدید');
        }}
        onLogout={() => {
          setUserPhone(null);
          showToast('از حساب کاربری خارج شدید');
        }}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ArticleModal open={articleOpen} onClose={() => setArticleOpen(false)} />

      <Toast message={toastMessage} />
    </div>
  );
}
