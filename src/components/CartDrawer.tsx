import { useState, type FormEvent } from 'react';
import { formatToman, toPersianDigits, type CartItem } from '../data/store';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  couponApplied: boolean;
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onApplyCoupon: (code: string) => boolean;
  onCheckout: () => { orderId: string; total: number } | null;
}

export function CartDrawer({
  open,
  items,
  couponApplied,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyCoupon,
  onCheckout,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [completedOrder, setCompletedOrder] = useState<{ orderId: string; total: number } | null>(
    null
  );

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.discountPrice * item.qty, 0);
  const discountAmount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = subtotal - discountAmount;

  const handleCouponSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = onApplyCoupon(couponInput.trim());
    if (ok) setCouponInput('');
  };

  const handleCheckout = () => {
    const result = onCheckout();
    if (result) {
      setCompletedOrder(result);
    }
  };

  const handleClose = () => {
    setCompletedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-md bg-surface h-[100dvh] flex flex-col justify-between p-4 sm:p-gutter-lg shadow-xl border-r border-outline-variant">
        {/* Header */}
        <div className="flex items-center justify-between pb-gutter-md border-b border-outline-variant shrink-0">
          <h2 id="cart-drawer-title" className="font-title text-title-lg text-primary">
            سبد خرید شما
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد خرید"
            className="w-10 h-10 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Body */}
        {completedOrder ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-md py-gutter-xl">
            <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl" aria-hidden="true">
                check_circle
              </span>
            </div>
            <h3 className="font-headline text-headline-md text-primary">
              سفارش شما با موفقیت ثبت شد
            </h3>
            <p className="font-body text-body-md text-on-surface-variant max-w-xs">
              شماره پیگیری سفارش شما:{' '}
              <strong className="text-primary font-mono tabular-nums">
                {completedOrder.orderId}
              </strong>
            </p>
            <div className="w-full bg-warm-white border border-outline-variant rounded-xl p-gutter-md flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">مبلغ پرداخت‌شده:</span>
              <span className="font-title text-title-md text-primary tabular-nums">
                {formatToman(completedOrder.total)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full mt-gutter-sm py-3 min-h-[46px] rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              بازگشت به فروشگاه
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-gutter-md flex flex-col gap-3 sm:gap-gutter-md">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-gutter-md py-8">
                  <span
                    className="material-symbols-outlined text-5xl text-secondary/50"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    سبد خرید شما در حال حاضر خالی است.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-gutter-lg py-2.5 min-h-[42px] rounded-full bg-surface-container-low text-primary font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change"
                  >
                    مشاهده محصولات
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 sm:gap-gutter-sm bg-warm-white border border-outline-variant rounded-lg p-2.5 sm:p-gutter-sm"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-sm bg-surface-container-low shrink-0 p-1"
                      fallbackIcon="local_cafe"
                    />
                    <div className="flex-1 min-w-0 flex flex-col">
                      <span className="font-title text-body-md sm:text-title-md text-on-surface truncate">
                        {item.name}
                      </span>
                      <span className="font-body text-label-sm sm:text-body-md text-secondary tabular-nums">
                        {formatToman(item.discountPrice)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-gutter-xs shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`کاهش تعداد ${item.name}`}
                        className="w-8 h-8 rounded-full bg-surface-container-low text-primary font-label flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change"
                      >
                        -
                      </button>
                      <span className="font-label text-label-lg tabular-nums px-0.5 min-w-[20px] text-center">
                        {toPersianDigits(item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`افزایش تعداد ${item.name}`}
                        className="w-8 h-8 rounded-full bg-surface-container-low text-primary font-label flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`حذف ${item.name}`}
                        className="w-8 h-8 rounded-full text-on-surface-variant hover:text-error hover:bg-accent-soft flex items-center justify-center transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-3 sm:gap-gutter-md shrink-0">
              <form onSubmit={handleCouponSubmit} className="flex items-center gap-2 sm:gap-gutter-sm">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="کد تخفیف (مثلاً NOOSHINO10)"
                  dir="auto"
                  className="flex-1 min-w-0 rounded-full bg-warm-white border border-outline-variant text-base sm:text-body-md px-3.5 sm:px-gutter-md py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="px-4 sm:px-gutter-md py-2 min-h-[42px] rounded-full bg-secondary text-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-primary transition-colors duration-state-change"
                >
                  اعمال
                </button>
              </form>

              {couponApplied && (
                <div className="flex items-center justify-between text-success font-label text-label-sm">
                  <span>تخفیف ۱۰٪ (NOOSHINO10) اعمال شد</span>
                  <span className="tabular-nums">− {formatToman(discountAmount)}</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">
                  مبلغ قابل پرداخت:
                </span>
                <span className="font-title text-title-lg text-primary tabular-nums">
                  {formatToman(finalTotal)}
                </span>
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={handleCheckout}
                className="w-full py-3 min-h-[48px] rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-state-change"
              >
                ادامه و پرداخت با زرین‌پال
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
