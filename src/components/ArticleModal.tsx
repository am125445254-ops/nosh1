import { ARTICLE_IMAGE } from '../data/store';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  open: boolean;
  onClose: () => void;
}

export function ArticleModal({ open, onClose }: ArticleModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-gutter-md bg-on-surface/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-surface rounded-xl border border-outline-variant shadow-xl flex flex-col">
        <div className="relative h-44 sm:h-56 shrink-0 bg-surface-container-low overflow-hidden">
          <SafeImage
            src={ARTICLE_IMAGE}
            alt="راهنمای انتخاب و دم‌آوری قهوه"
            className="w-full h-full object-cover"
            fallbackIcon="article"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن مقاله"
            className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 rounded-full bg-surface/90 text-primary flex items-center justify-center hover:bg-surface transition-colors duration-state-change shadow-sm"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-5 sm:p-gutter-xl flex flex-col gap-gutter-md text-right">
          <div className="flex items-center gap-gutter-sm font-label text-label-sm text-secondary">
            <span>وبلاگ نوشینو</span>
            <span aria-hidden="true">·</span>
            <span>زمان مطالعه: ۴ دقیقه</span>
          </div>

          <h2 id="article-modal-title" className="font-headline text-title-lg sm:text-headline-md text-primary">
            تفاوت قهوه گلد با اسپرسو فوری و روش درست آماده‌سازی
          </h2>

          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant">
            انتخاب بین قهوه فوری گلد و اسپرسو فوری بیشتر به ذائقه، میزان تلخی مطلوب و زمان شما
            بستگی دارد. شناخت این دو مدل کمک می‌کند در خانه بدون نیاز به دستگاه اسپرسوساز، یک فنجان
            باکیفیت و معطر آماده کنید.
          </p>

          <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
            <h3 className="font-title text-title-md text-primary">۱. تفاوت در فرآیند تولید و طعم</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              قهوه گلد معمولاً به روش خشک‌سازی انجمادی (Freeze-Dried) تهیه می‌شود و عطر طبیعی دانه
              را بهتر حفظ می‌کند. در مقابل، اسپرسو فوری برشته‌کاری تیره‌تری دارد، کافئین آن بالاتر
              است و طعم تلخ‌تر و متمرکزتری ارائه می‌دهد.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-primary">۲. دمای استاندارد آب (۸۵ تا ۹۰ درجه)</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              از ریختن آب کاملاً جوش روی پودر قهوه خودداری کنید؛ آب در حال جوش باعث سوختن ترکیبات
              معطر و ایجاد طعم گس می‌شود. پس از جوش آمدن کتری، حدود ۴۵ ثانیه صبر کنید تا دما به
              محدوده ۸۵ درجه برسد.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-primary">۳. راز داشتن فوم غلیظ در خانه</h3>
            <p className="font-body text-body-md text-on-surface-variant">
              ابتدا ۱ قاشق چای‌خوری قهوه را با ۲ قاشق آب ولرم درون فنجان کاملاً هم بزنید تا خمیر
              روشن و کرم‌رنگی شکل بگیرد؛ سپس آب داغ یا شیر گرم را به آرامی اضافه کنید تا لایه کرما
              روی نوشیدنی حفظ شود.
            </p>
          </div>

          <div className="pt-gutter-md flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-gutter-xl py-2.5 min-h-[44px] rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
            >
              بستن راهنما
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
