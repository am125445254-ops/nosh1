import { useState, type FormEvent } from 'react';

interface WholesaleModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitted: (name: string) => void;
}

export function WholesaleModal({ open, onClose, onSubmitted }: WholesaleModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setDetails('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !details.trim()) return;
    setSubmitted(true);
    onSubmitted(name.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wholesale-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-surface rounded-xl border border-outline-variant p-5 sm:p-gutter-xl shadow-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <h2 id="wholesale-modal-title" className="font-title text-title-lg text-primary">
            ثبت درخواست قیمت عمده
          </h2>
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

        {submitted ? (
          <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-md">
            <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                check_circle
              </span>
            </div>
            <h3 className="font-title text-title-lg text-primary">
              درخواست استعلام شما ثبت شد
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              همکاران فروش عمده نوشینو حداکثر تا ۲ ساعت کاری آینده با شماره{' '}
              <span dir="ltr" className="font-mono text-primary">
                {phone}
              </span>{' '}
              تماس خواهند گرفت.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 min-h-[46px] rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              بستن پنجره
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="نام و نام خانوادگی یا نام مجموعه"
              className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="شماره تماس (مثلاً ۰۹۱۲۳۴۵۶۷۸۹)"
              className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <textarea
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="نام محصولات و تعداد تقریبی مورد نیاز..."
              className="rounded-lg bg-warm-white border border-outline-variant text-base sm:text-body-md px-gutter-md py-2.5 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              className="w-full py-3 min-h-[48px] rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              ثبت درخواست استعلام
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
