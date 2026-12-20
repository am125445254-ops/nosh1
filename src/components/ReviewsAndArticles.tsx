import { ARTICLE_IMAGE, REVIEWS } from '../data/store';
import { SafeImage } from './SafeImage';

interface ReviewsAndArticlesProps {
  onOpenArticle: () => void;
}

export function ReviewsAndArticles({ onOpenArticle }: ReviewsAndArticlesProps) {
  return (
    <section
      id="articles"
      className="max-w-7xl mx-auto px-4 sm:px-gutter-lg pb-10 sm:pb-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-stretch"
    >
      {/* Reviews (Right 6 cols) */}
      <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-gutter-lg">
        <h2 className="font-headline text-title-lg sm:text-headline-md text-primary">
          دیدگاه مشتریان نوشینو
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:gap-gutter-md">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-warm-white border border-outline-variant rounded-xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
            >
              <header className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-title text-title-md text-on-surface">
                  {review.author} — {review.city}
                </h3>
                <span className="font-label text-label-sm text-success shrink-0">
                  {review.badge}
                </span>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">{review.quote}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Featured Article (Left 6 cols) */}
      <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-gutter-lg">
        <h2 className="font-headline text-title-lg sm:text-headline-md text-primary">
          مقالات و راهنمای نوشیدنی
        </h2>
        <article className="flex-1 bg-warm-white border border-outline-variant rounded-xl overflow-hidden flex flex-col">
          <div className="h-44 sm:h-52 overflow-hidden bg-surface-container-low">
            <SafeImage
              src={ARTICLE_IMAGE}
              alt="راهنمای انتخاب و دم‌آوری قهوه"
              className="w-full h-full object-cover"
              fallbackIcon="article"
            />
          </div>
          <div className="p-4 sm:p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
            <div>
              <h3 className="font-title text-title-md sm:text-title-lg text-primary mb-gutter-xs">
                تفاوت قهوه گلد با اسپرسو فوری و روش درست آماده‌سازی
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                آشنایی با دمای استاندارد آب، نسبت پودر به آب و رازهای داشتن فوم غلیظ در خانه بدون
                دستگاه اسپرسوساز.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenArticle}
              className="self-start font-label text-label-lg text-accent hover:text-accent-hover inline-flex items-center gap-gutter-xs min-h-[40px] transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-full px-1"
            >
              <span>مطالعه راهنما</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
