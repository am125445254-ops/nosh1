import { useState, type FormEvent } from 'react';
import { formatToman, toPersianDigits, type SavedOrder } from '../data/store';

interface AuthModalProps {
  open: boolean;
  userPhone: string | null;
  orders: SavedOrder[];
  onClose: () => void;
  onPhoneSubmitted: (phone: string) => void;
  onVerified: (phone: string) => void;
  onLogout: () => void;
}

export function AuthModal({
  open,
  userPhone,
  orders,
  onClose,
  onPhoneSubmitted,
  onVerified,
  onLogout,
}: AuthModalProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');

  if (!open) return null;

  const handleClose = () => {
    setStep('phone');
    setOtpInput('');
    onClose();
  };

  const handlePhoneStep = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = phoneInput.trim();
    if (!/^09[0-9]{9}$/.test(cleaned)) return;
    setStep('otp');
    onPhoneSubmitted(cleaned);
  };

  const handleOtpStep = (e: FormEvent) => {
    e.preventDefault();
    if (otpInput.trim().length < 4) return;
    onVerified(phoneInput.trim());
    setStep('phone');
    setOtpInput('');
    setPhoneInput('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-surface rounded-xl border border-outline-variant p-5 sm:p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-accent text-headline-md shrink-0" aria-hidden="true">
              {userPhone ? 'verified_user' : 'person'}
            </span>
            <h2 id="auth-modal-title" className="font-title text-title-lg text-primary truncate">
              {userPhone ? 'پنل کاربری نوشینو' : 'ورود به حساب کاربری'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن"
            className="w-10 h-10 shrink-0 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {userPhone ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="bg-warm-white border border-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-on-surface-variant">شماره موبایل:</span>
              <span dir="ltr" className="font-mono text-title-md text-primary tabular-nums">
                {userPhone}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-primary">سفارش‌های اخیر</h3>
              {orders.length === 0 ? (
                <p className="font-body text-body-md text-on-surface-variant bg-warm-white border border-outline-variant rounded-lg p-gutter-md text-center">
                  هنوز سفارشی ثبت نکرده‌اید.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm max-h-48 overflow-y-auto">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-warm-white border border-outline-variant rounded-lg p-gutter-sm flex items-center justify-between gap-gutter-sm"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="font-mono text-label-sm text-primary tabular-nums truncate">
                          {order.id}
                        </span>
                        <span className="font-body text-label-sm text-on-surface-variant">
                          {order.date} · {toPersianDigits(order.itemCount)} کالا
                        </span>
                      </div>
                      <span className="font-title text-label-lg text-success tabular-nums shrink-0">
                        {formatToman(order.total)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onLogout();
                handleClose();
              }}
              className="w-full py-2.5 min-h-[44px] rounded-full bg-warm-white border border-error text-error font-label text-label-lg hover:bg-accent-soft transition-colors duration-state-change"
            >
              خروج از حساب کاربری
            </button>
          </div>
        ) : step === 'phone' ? (
          <form onSubmit={handlePhoneStep} className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant">
              برای ورود یا ثبت‌نام در نوشینو، شماره موبایل خود را وارد کنید.
            </p>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="auth-phone-input" className="font-label text-label-sm text-on-surface">
                شماره موبایل
              </label>
              <input
                id="auth-phone-input"
                type="tel"
                dir="ltr"
                inputMode="numeric"
                pattern="09[0-9]{9}"
                maxLength={11}
                required
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="09123456789"
                className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md text-left px-gutter-md py-2.5 tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 min-h-[48px] rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change"
            >
              دریافت کد تایید
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpStep} className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-on-surface-variant">
              کد تایید ۵ رقمی به شماره{' '}
              <span dir="ltr" className="font-mono text-primary">
                {phoneInput}
              </span>{' '}
              ارسال شد.
            </p>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="auth-otp-input" className="font-label text-label-sm text-on-surface">
                کد تایید ۵ رقمی
              </label>
              <input
                id="auth-otp-input"
                type="text"
                dir="ltr"
                inputMode="numeric"
                maxLength={5}
                required
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="- - - - -"
                className="rounded-lg bg-warm-white border border-outline-variant text-title-md text-center tracking-widest px-gutter-md py-2.5 tabular-nums focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setOtpInput('');
                }}
                className="px-4 sm:px-gutter-lg py-3 min-h-[46px] rounded-full bg-warm-white border border-secondary text-primary font-label text-label-lg hover:bg-surface-container-low whitespace-nowrap transition-colors duration-state-change"
              >
                تغییر شماره
              </button>
              <button
                type="submit"
                className="flex-1 py-3 min-h-[46px] rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change"
              >
                تایید و ورود
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
