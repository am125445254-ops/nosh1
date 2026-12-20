import { useState, useEffect } from 'react';
import { formatToman, toPersianDigits, type Product } from '../data/store';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-surface rounded-xl border border-outline-variant p-4 sm:p-gutter-lg md:p-gutter-xl shadow-xl grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-gutter-lg items-center relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن جزئیات محصول"
          className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 w-10 h-10 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            close
          </span>
        </button>

        <div className="md:col-span-5 bg-surface-container-low rounded-xl p-4 sm:p-gutter-lg flex items-center justify-center h-48 sm:h-64">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-36 h-36 sm:w-48 sm:h-48 object-contain"
            fallbackIcon="local_cafe"
          />
        </div>

        <div className="md:col-span-7 flex flex-col gap-3 sm:gap-gutter-md text-right">
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <span className="font-label text-label-sm text-secondary bg-surface-container-low px-gutter-sm py-1 rounded-full">
              {product.brand}
            </span>
            {product.discountPercent > 0 ? (
              <span className="font-label text-label-sm text-on-accent bg-accent px-gutter-sm py-1 rounded-full tabular-nums">
                ٪{toPersianDigits(product.discountPercent)} تخفیف
              </span>
            ) : (
              <span className="font-label text-label-sm text-on-success bg-success px-gutter-sm py-1 rounded-full">
                موجود
              </span>
            )}
          </div>

          <h2 id="product-modal-title" className="font-headline text-title-lg sm:text-headline-md text-primary">
            {product.name}
          </h2>

          <p className="font-body text-body-md text-on-surface-variant">{product.description}</p>

          <div className="border-t border-b border-outline-variant py-gutter-sm flex flex-col gap-1.5 text-body-md">
            <div className="flex items-center justify-between gap-2">
              <span className="text-on-surface-variant">وزن / حجم:</span>
              <span className="font-label text-primary tabular-nums">{product.weight}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-on-surface-variant">اصالت / کشور مبدا:</span>
              <span className="font-label text-primary text-left">{product.origin}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-on-surface-variant">امتیاز خریداران:</span>
              <span className="font-label text-primary tabular-nums">{product.rating} از ۵</span>
            </div>
          </div>

          <p className="font-body text-label-sm text-secondary bg-surface-container-low/70 rounded-lg p-gutter-sm">
            پیشنهاد سرو: {product.servingTip}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-gutter-md pt-1">
            <div className="flex flex-col">
              {product.discountPercent > 0 && (
                <span className="font-label text-label-sm text-on-surface-variant line-through tabular-nums">
                  {formatToman(product.price * qty)}
                </span>
              )}
              <span className="font-title text-title-lg text-primary tabular-nums">
                {formatToman(product.discountPrice * qty)}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-gutter-sm">
              <div className="flex items-center gap-2 bg-warm-white border border-outline-variant rounded-full px-2 py-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="کاهش تعداد"
                  className="w-8 h-8 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container"
                >
                  -
                </button>
                <span className="font-label text-label-lg tabular-nums min-w-[20px] text-center">
                  {toPersianDigits(qty)}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => prev + 1)}
                  aria-label="افزایش تعداد"
                  className="w-8 h-8 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, qty);
                  onClose();
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 min-h-[44px] rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span>افزودن به سبد</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
