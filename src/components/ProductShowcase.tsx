import {
  formatToman,
  toPersianDigits,
  type CategoryFilter,
  type Product,
} from '../data/store';
import { SafeImage } from './SafeImage';

interface ProductShowcaseProps {
  products: Product[];
  activeFilter: CategoryFilter;
  activeBrand: string | null;
  onFilterChange: (filter: CategoryFilter) => void;
  onClearBrand: () => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'hot', label: 'نوشیدنی گرم' },
  { id: 'cold', label: 'نوشیدنی سرد' },
  { id: 'energy', label: 'انرژی‌زا' },
  { id: 'discount', label: 'تخفیف‌دار' },
];

export function ProductShowcase({
  products,
  activeFilter,
  activeBrand,
  onFilterChange,
  onClearBrand,
  onAddToCart,
  onSelectProduct,
}: ProductShowcaseProps) {
  return (
    <section id="products" className="bg-surface-container-low/50 py-10 sm:py-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-gutter-md mb-6 sm:mb-gutter-xl">
          <div>
            <h2 className="font-headline text-headline-md sm:text-headline-lg text-primary">
              منتخب محصولات نوشینو
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              جدیدترین، پرفروش‌ترین و پیشنهادهای ویژه با تخفیف اختصاصی
            </p>
          </div>

          {/* Filter Pills — Horizontal scroll on mobile */}
          <div
            className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap sm:overflow-visible items-center gap-2 sm:gap-gutter-sm"
            role="tablist"
            aria-label="فیلتر محصولات"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id && !activeBrand;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-gutter-md py-2 min-h-[40px] rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? 'bg-accent text-on-accent'
                      : 'bg-warm-white border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Brand Indicator */}
        {activeBrand && (
          <div className="mb-gutter-lg flex items-center justify-between gap-gutter-md bg-warm-white border border-outline-variant rounded-full px-gutter-md sm:px-gutter-lg py-2 w-full sm:w-auto sm:max-w-fit">
            <span className="font-body text-body-md text-on-surface truncate">
              نمایش محصولات برند <strong className="text-primary">{activeBrand}</strong>
            </span>
            <button
              type="button"
              onClick={onClearBrand}
              className="inline-flex items-center gap-1 font-label text-label-sm text-accent hover:text-accent-hover whitespace-nowrap shrink-0"
            >
              <span>حذف فیلتر</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}

        {products.length === 0 ? (
          <div className="bg-warm-white border border-outline-variant rounded-xl p-6 sm:p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span className="material-symbols-outlined text-4xl text-secondary" aria-hidden="true">
              inventory_2
            </span>
            <p className="font-body text-body-lg text-on-surface-variant">
              محصولی با این فیلتر پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="px-gutter-lg py-2.5 min-h-[42px] rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch">
            {products.map((product) => (
              <article
                key={product.id}
                className="group h-full bg-warm-white border border-outline-variant rounded-xl p-4 sm:p-gutter-md flex flex-col justify-between gap-4 sm:gap-gutter-md transition-all duration-surface-enter hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex flex-col gap-3 sm:gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-sm">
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
                  </header>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="bg-surface-container-low rounded-lg p-gutter-md flex items-center justify-center h-44 sm:h-52 overflow-hidden w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    aria-label={`مشاهده جزئیات ${product.name}`}
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-36 h-36 sm:w-44 sm:h-44 object-contain transition-transform duration-surface-enter group-hover:scale-105"
                      fallbackIcon={
                        product.category === 'energy'
                          ? 'bolt'
                          : product.category === 'cold'
                            ? 'ac_unit'
                            : 'local_cafe'
                      }
                    />
                  </button>

                  <div className="flex flex-col gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-right font-title text-title-md text-on-surface hover:text-accent transition-colors duration-state-change"
                    >
                      {product.name}
                    </button>
                    <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                      {product.weight} • امتیاز {product.rating}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                  <div className="flex flex-col min-w-0">
                    {product.discountPercent > 0 && (
                      <span className="font-label text-label-sm text-on-surface-variant line-through tabular-nums">
                        {formatToman(product.price)}
                      </span>
                    )}
                    <span className="font-title text-title-md text-primary tabular-nums truncate">
                      {formatToman(product.discountPrice)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 min-h-[42px] rounded-full bg-primary text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add_shopping_cart
                    </span>
                    <span>خرید</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
