import { HERO_IMAGE } from '../data/store';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onShopNow: () => void;
  onWholesale: () => void;
}

export function HeroSection({ onShopNow, onWholesale }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-surface-container-low/70 pt-6 pb-10 sm:pt-10 sm:pb-16"
    >
      {/* Subtle Decorative Coffee Bean Line Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="coffee-pattern" width="120" height="120" patternUnits="userSpaceOnUse">
            <ellipse
              cx="30"
              cy="30"
              rx="10"
              ry="14"
              transform="rotate(25 30 30)"
              fill="none"
              stroke="#6B4938"
              strokeWidth="1.5"
            />
            <path d="M26 18C29 25 31 35 34 42" stroke="#6B4938" strokeWidth="1.2" fill="none" />
            <circle cx="90" cy="80" r="11" fill="none" stroke="#A88B72" strokeWidth="1.5" />
            <path d="M84 80H96" stroke="#A88B72" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#coffee-pattern)" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-gutter-xl">
        {/* Right Column: Headline, Description, CTAs */}
        <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-gutter-lg text-right">
          <div className="inline-flex items-center gap-gutter-xs self-start px-3 sm:px-gutter-md py-1.5 rounded-full bg-surface border border-outline-variant max-w-full">
            <span
              className="material-symbols-outlined text-accent text-title-md shrink-0"
              aria-hidden="true"
            >
              verified
            </span>
            <span className="font-label text-[11px] sm:text-label-sm text-secondary leading-relaxed">
              هر لحظه، یک طعم تازه — ضمانت اصالت کالا
            </span>
          </div>

          <h1 className="font-display text-[26px] leading-[44px] font-black sm:text-display-lg-mobile sm:leading-[50px] md:text-display-lg md:leading-[76px] text-primary text-balance">
            دنیایی از <span className="text-accent">طعم‌های جذاب</span>
            <br />
            از نوشیدنی‌های گرم تا خنک‌ترین طعم‌ها
          </h1>

          <p className="font-body text-body-md leading-[28px] sm:text-body-lg sm:leading-[32px] text-on-surface-variant text-pretty max-w-prose">
            در نوشینو، بهترین نوشیدنی‌ها را از برندهای محبوب با قیمت مناسب، بسته‌بندی استاندارد و
            ارسال سریع در سراسر ایران تهیه کنید.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-gutter-md pt-gutter-xs">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                onShopNow();
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 min-h-[48px] rounded-full bg-accent text-on-accent font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>مشاهده و خرید محصولات</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
            </a>

            <a
              href="#wholesale"
              onClick={(e) => {
                e.preventDefault();
                onWholesale();
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 min-h-[48px] rounded-full bg-warm-white border border-secondary text-primary font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>سفارش عمده محصولات</span>
            </a>
          </div>
        </div>

        {/* Left Column: Circular Beige Backdrop + Floating Product Composition */}
        <div className="lg:col-span-6 flex items-center justify-center mt-2 lg:mt-0">
          <div className="relative w-64 h-64 min-[400px]:w-72 min-[400px]:h-72 sm:w-[420px] sm:h-[420px] rounded-full bg-surface-container-high ring-4 ring-accent/20 flex items-center justify-center p-4 sm:p-gutter-lg shadow-lg">
            <SafeImage
              src={HERO_IMAGE}
              alt="ترکیب محصولات منتخب نوشینو شامل قهوه گلد، کاپوچینو و اسپرسو"
              className="w-full h-full object-cover rounded-full hero-float shadow-md"
              fallbackIcon="local_cafe"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
