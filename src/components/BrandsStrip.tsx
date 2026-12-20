import { BRANDS } from '../data/store';

interface BrandsStripProps {
  activeBrand: string | null;
  onSelectBrand: (brandKey: string) => void;
}

export function BrandsStrip({ activeBrand, onSelectBrand }: BrandsStripProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-10 sm:py-section">
      <div className="text-center mb-6 sm:mb-gutter-xl">
        <h2 className="font-headline text-title-lg sm:text-headline-md text-primary">
          برندهای محبوب در نوشینو
        </h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-gutter-md items-stretch">
        {BRANDS.map((brand) => {
          const isSelected = activeBrand === brand.filterKey;
          return (
            <button
              key={brand.label}
              type="button"
              onClick={() => onSelectBrand(brand.filterKey)}
              className={`rounded-xl py-4 sm:py-gutter-lg px-3 sm:px-gutter-md min-h-[56px] flex items-center justify-center font-title text-body-md sm:text-title-md transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isSelected
                  ? 'bg-primary text-on-primary border border-primary shadow-sm'
                  : 'bg-warm-white border border-outline-variant text-primary hover:bg-surface-container-low hover:border-secondary'
              }`}
              dir="ltr"
            >
              {brand.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
