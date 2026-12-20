interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { id: 'products', label: 'فروشگاه محصولات' },
    { id: 'categories', label: 'دسته‌بندی‌ها' },
    { id: 'wholesale', label: 'سفارش عمده' },
    { id: 'articles', label: 'وبلاگ و راهنما' },
  ];

  return (
    <footer id="footer" className="bg-primary text-on-primary pt-10 sm:pt-section pb-12 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-gutter-xl pb-8 sm:pb-gutter-xl border-b border-secondary">
        <div className="sm:col-span-2 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-headline text-title-lg sm:text-headline-md text-on-primary">
              NOOSHINO | نوشینو
            </span>
          </div>
          <p className="font-body text-body-md text-surface-container-high max-w-prose">
            «هر لحظه، یک طعم تازه» — فروشگاه تخصصی نوشیدنی‌های گرم، سرد و انرژی‌زا با تضمین اصالت
            کالا، ارسال سریع و فروش عمده در سراسر کشور.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-primary">دسترسی سریع</h3>
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="font-body text-body-md text-surface-container-high hover:text-on-primary py-0.5 transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-on-primary">تماس و پشتیبانی</h3>
          <p className="font-body text-body-md text-surface-container-high tabular-nums">
            تلفن: ۰۲۱-۸۸۴۵۱۲۳۰
          </p>
          <p className="font-body text-body-md text-surface-container-high">
            تهران، خیابان ولیعصر، برج نوشینو
          </p>
          <p className="font-body text-body-md text-surface-container-high">
            پاسخگویی: همه‌روزه ۹ تا ۲۱
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg pt-gutter-lg flex flex-col sm:flex-row items-center justify-between text-center sm:text-right gap-2 sm:gap-gutter-md">
        <p className="font-label text-label-sm text-surface-container-high">
          © ۱۴۰۵ تمامی حقوق برای فروشگاه اینترنتی نوشینو (NOOSHINO) محفوظ است.
        </p>
        <p className="font-label text-label-sm text-surface-container-high">
          پرداخت امن از طریق درگاه زرین‌پال
        </p>
      </div>
    </footer>
  );
}
