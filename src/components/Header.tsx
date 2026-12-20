import { useState } from 'react';
import { toPersianDigits } from '../data/store';

export type NavSectionId = 'hero' | 'products' | 'wholesale' | 'articles';

interface HeaderProps {
  activeSection: NavSectionId;
  cartCount: number;
  userPhone: string | null;
  onNavigate: (section: NavSectionId) => void;
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; icon: string }[] = [
  { id: 'hero', label: 'خانه', icon: 'home' },
  { id: 'products', label: 'فروشگاه', icon: 'storefront' },
  { id: 'wholesale', label: 'پرداخت و سفارش', icon: 'receipt_long' },
  { id: 'articles', label: 'وبلاگ', icon: 'article' },
];

export function Header({
  activeSection,
  cartCount,
  userPhone,
  onNavigate,
  onOpenAuth,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <div className="sticky top-2 sm:top-4 z-40 w-full px-3 sm:px-gutter-lg">
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-30 bg-on-surface/20 backdrop-blur-[1px]"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <header className="relative z-40 max-w-7xl mx-auto rounded-full bg-surface-container-low/95 backdrop-blur-sm border border-secondary px-3 sm:px-gutter-lg py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-gutter-md shadow-sm">
        {/* Brand Logo (Right in RTL) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2 sm:gap-gutter-sm shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full"
        >
          <svg
            className="w-9 h-9 sm:w-10 sm:h-10 text-primary transition-transform duration-state-change group-hover:scale-105 shrink-0"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="24" cy="24" r="22" fill="#493329" />
            <path
              d="M16 20C16 17.7909 17.7909 16 20 16H28C30.2091 16 32 17.7909 32 20V26C32 30.4183 28.4183 34 24 34C19.5817 34 16 30.4183 16 26V20Z"
              fill="#EDE3D8"
            />
            <path
              d="M32 20H34C35.6569 20 37 21.3431 37 23C37 24.6569 35.6569 26 34 26H32"
              stroke="#EDE3D8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M21 12C21 10.5 22.5 9.5 22.5 8M26.5 12C26.5 10.5 28 9.5 28 8"
              stroke="#D7C3AD"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col leading-snug gap-0.5">
            <span className="font-title text-[15px] sm:text-title-md text-primary tracking-tight whitespace-nowrap">
              نوشینو
            </span>
            <span className="font-mono text-[10px] sm:text-mono-sm text-secondary whitespace-nowrap">
              NOOSHINO
            </span>
          </div>
        </a>

        {/* Center Navigation */}
        <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-gutter-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Left Actions: Account, Cart, Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            aria-label={userPhone ? `حساب کاربری (${userPhone})` : 'حساب کاربری'}
            onClick={onOpenAuth}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              userPhone
                ? 'bg-secondary text-on-secondary hover:bg-primary'
                : 'bg-primary text-on-primary hover:bg-secondary'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {userPhone ? 'verified_user' : 'person'}
            </span>
          </button>

          <button
            type="button"
            aria-label="سبد خرید"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary transition-colors duration-state-change hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span
              role="status"
              aria-live="polite"
              className="absolute -top-1 -left-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-accent text-on-accent font-label text-label-sm tabular-nums"
            >
              {toPersianDigits(cartCount)}
            </span>
          </button>

          <button
            type="button"
            aria-label="منوی موبایل"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-primary border border-outline-variant transition-colors duration-state-change hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="منوی موبایل"
          className="relative z-40 md:hidden max-w-7xl mx-auto mt-2 rounded-xl bg-surface-container-low border border-secondary p-2 shadow-lg flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`flex items-center gap-gutter-sm px-gutter-md py-3 min-h-[44px] rounded-lg font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}
