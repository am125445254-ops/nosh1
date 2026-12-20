export type CategoryFilter = 'all' | 'hot' | 'cold' | 'energy' | 'discount';

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: 'hot' | 'cold' | 'energy';
  weight: string;
  price: number;
  discountPrice: number;
  discountPercent: number;
  rating: string;
  stock: boolean;
  image: string;
  description: string;
  origin: string;
  servingTip: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface SavedOrder {
  id: string;
  date: string;
  total: number;
  itemCount: number;
  couponApplied: boolean;
}

export interface CategoryInfo {
  id: 'hot' | 'cold' | 'energy';
  title: string;
  icon: string;
  description: string;
  image: string;
  alt: string;
}

export interface BrandItem {
  label: string;
  filterKey: string;
}

export interface ReviewItem {
  id: number;
  author: string;
  city: string;
  badge: string;
  quote: string;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrC1bPsy5ggKlLmAtD_uBBGQlawEXxwU8RTOxnilYrc8EO2LmCm-_k4nQL233Yydc6RysOT_-DSUvTuGinwV5MfS94_N1271qUKGWXsit4it4LP0dNurilRQ7_vXRkVHYBEA8SmsQdn616iFtKX8FeRYn9lBBoN4eb8W10THYhXpUmwjfeeT0BJVVnQ7a3RFrzGXVT1c6HlttilvY0jdjsRZNCBiIwjNG6vCGcEynK2P0foeCwksoYU';

export const WHOLESALE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrA3VVhl-nktL9yFuIXYPH2K7Ok1063iiyF1Bq3qTfx2gfxpaWxLIqBiBUM4O0hW4yAj6b1OSHehkvUlU82_dJJjaL928S4-oCBp8TnGF_KwZjuOjt6lFteOjeBSFeqXTqMO1xrlSMVC6SOiww8-F6GTg5yfS_gcFRJ4eqPUR-7ibjgObzHtS8h5cLwAsvExiT9yUxEHf0WDix3KJIVpIJyWoM5MQZR5NqdCe1kNzXdWlq_IYu-Ss1SXiQ';

export const ARTICLE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBDhoISSznDJXILiUpjZZOlujeP9YO2pc4NfA32XbVFNqSrYcWFOpFAG04ljv1eABv2Km0slNyZ3oOGJgVOwYTfrdQDdXabWZgFfbn2hhf-FoPGNOFHVMPiKXov8zbgwLaRjpon7XL0l-Q8r3zggSjZjNmLQM7j4PGUHnmhetlaVTi_m-NSlDpVkb3GJSb_VpjrCa2iUKve-uRMz5MB0YhS6ns8lh5FVpk_s-C8jqGjKCPkKnr9sQDVoYGb';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'hot',
    title: 'نوشیدنی‌های گرم',
    icon: 'local_cafe',
    description: 'کاپوچینو، نسکافه گلد، قهوه فوری، هات‌چاکلت، لاته، موکا و کافی‌میکس',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCF-t9qm84vzaCPtNlo3fHp0lxj5goSGXqNCJ9kL8Hjrb4bHx8SqaLWvYFo6K4RmofIxRIIHQjnLi-MIVH9wgm1COchbq_vquaBmJgEgghxWyB12UXwKO9OXxXa-AwZllC7LdiINN7X5zv-qfDM2RSz3FG-9AAeiImG5C286l-kLUCv3DFXnR2cRDLahWC0gZ765Rd4lVMq61Fgzl88HEEC_sgb3s28Fdt1FIayDbimqokl3vNaaOk',
    alt: 'نوشیدنی‌های گرم نوشینو',
  },
  {
    id: 'cold',
    title: 'نوشیدنی‌های سرد',
    icon: 'ac_unit',
    description: 'آیس‌کافی، آیس‌کاپوچینو، قهوه سرد آماده، نوشیدنی‌های میوه‌ای و خنک',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMudekmU-2wQxqWbKWoPG_Q5qLiLg5NJnmrxTdYmn4w6VbvHEWRBBWQy_0MQKtg7_XrHtimV7hEk1XRgtLPAYOoe4mfkFD6rGeOC9tiaUwEeCzYNDK80Sk22rkCidp_JKpashAaYUJKQYswxCVXXZIKp1QVPuyGG5pPMsRlkYuxfYLG_0PA1KQtO3fuMAHVm_V1laLcxMnKjh3z3_nOPMNRDALfIMK2Ulynb-kEXZN_AD1lg2MJ2e3pg',
    alt: 'نوشیدنی‌های سرد نوشینو',
  },
  {
    id: 'energy',
    title: 'نوشیدنی‌های انرژی‌زا',
    icon: 'bolt',
    description: 'ردبول، هایپ، طعم‌های متنوع انرژی‌زا و بسته‌های چندتایی اقتصادی',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCws75XfIocOHbrkFLSkL8cH4GQh9BKRdYnzlsv4hH6mbyPhblT_lr_4gYnSFNXO9bkqtcZEtb7PUXRKnBYLCtaeNWEdZ7OxD3XZ9aIB37KTYwMxGIUeWENapyjTTXH6h6BNIpoHgoFqitPQSGnBUqXHj719E6sXPJzjH-SjQuuYioRmo2TWMuXBLdRE1tqkJ7BiGmQxhWacFy-1cZbduigOEDX_Z1QFMr1kbNN2n0ttGTm9leRcymoBUWp',
    alt: 'نوشیدنی‌های انرژی‌زا نوشینو',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'نسکافه گلد شیشه‌ای ۲۰۰ گرمی',
    brand: 'Nescafé',
    category: 'hot',
    weight: '۲۰۰ گرم',
    price: 460000,
    discountPrice: 391000,
    discountPercent: 15,
    rating: '۴.۹',
    stock: true,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCQKZfHp4kT9OGbhB5-TqFfGA6tVtwEsWq9KTRHf0HQIzwQtqPfaCrNjY76OupP3XqDeUNAFGY4y8itFN4xvboRgK8W7x0sOOAuYEXadV3woz1YTZkPOn6S_2Q11hxmQGFOhOKMH6I5ILGe0u2HX1_BdLCaxfBLt6MCQRoVJal8AgV5Km_cV5SQqgTf2jLRKyJ2fKjj7Zm4XnqarV1aStEm6h5p6m_A2Il1JbLjwWYW-98TmW_PhE2db0MF',
    description:
      'قهوه فوری خشک‌شده به روش انجمادی با ترکیب دانه‌های برشته‌شده عربیکا و روبوستا؛ عطر متعادل و طعم ملایم بدون تلخی آزاردهنده.',
    origin: 'آلمان / بسته‌بندی اصلی',
    servingTip: '۱ تا ۲ قاشق چای‌خوری در ۱۵۰ میلی‌لیتر آب داغ با دمای ۸۵ درجه سانتی‌گراد.',
  },
  {
    id: 2,
    name: 'کاپوچینو تورابیکا بسته ۲۰ عددی',
    brand: 'Torabika',
    category: 'hot',
    weight: '۵۰۰ گرم (۲۰ ساشه)',
    price: 285000,
    discountPrice: 245000,
    discountPercent: 14,
    rating: '۴.۸',
    stock: true,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDSofF6l91UAaW4nf-y4O9iZ4k3rIi1PoKOQSHwAVNz-7cSqd1m_tpc2r65xo0DiYGL7YehrkNmFB0kSZD9T96KptjY5zmytDQuc7mYHKyinjB4YkcaiKn3nivZgWA_M7EHFr4EiH6xaQK66gIvBcBorrFnX7LxAQ7nMgGi29dEqSNFvtmJpfUjLlgKA-P02Rgryzj_RrdRyC1HUzmkOr4fZVBXw1F6BboocsStLn788rJ9zSDaKQvFR9bdg-_hUCrS',
    description:
      'کاپوچینو کلاسیک با فوم غلیظ و پودر شکلات جداگانه روی هر ساشه؛ آماده شدن در کمتر از یک دقیقه با طعمی شبیه کافه.',
    origin: 'اندونزی',
    servingTip: 'محتوای یک ساشه را با ۱۵۰ میلی‌لیتر آب جوش مخلوط کرده و پودر شکلات را روی فوم بریزید.',
  },
  {
    id: 3,
    name: 'هات‌چاکلت کلاسیک سوئیس میس',
    brand: 'Swiss Miss',
    category: 'hot',
    weight: '۳۵۰ گرم',
    price: 340000,
    discountPrice: 340000,
    discountPercent: 0,
    rating: '۴.۷',
    stock: true,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBndJJCfSxZ7PsVQEFqDLceKcr7t9WZzaOoran4eNNJOx264gkqbO0hsmZq7DwvxGKwG2pQzJWKghHXa46e-_6DeCu31f5aRHRoiRQs9WIc8qfM4YnGJb_EdDNOXa6xDhl3EtfIM4wt3-MzIpHp73H64MvKYo0LDrnb3Yvke0zWsw7JV8p6lGUFOln2R8ekywqouW90jgkWl_EJtKzCZR3IUT2BsutT6KdR7ZAP34jHVJ3eSF7Y3oWdQHdSfJFvLUKd',
    description:
      'نوشیدنی شکلات داغ تهیه‌شده از کاکائو مرغوب و شیر تازه؛ بافت خامه‌ای و شیرینی متعادل مناسب روزهای سرد.',
    origin: 'ایالات متحده',
    servingTip: 'با شیر داغ یا آب داغ به خوبی هم بزنید و در صورت تمایل با کمی دارچین سرو کنید.',
  },
  {
    id: 4,
    name: 'نوشیدنی انرژی‌زا ردبول کلاسیک',
    brand: 'Red Bull',
    category: 'energy',
    weight: '۲۵۰ میلی‌لیتر',
    price: 115000,
    discountPrice: 98000,
    discountPercent: 15,
    rating: '۴.۹',
    stock: true,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrClKAPD6zT-1XWcKip7dN7ndhBomhUQMMnLgkLM0G_YvoKGxkTap54ZKOv_q7TS_5swfMqMvJTa9loMpU6PnI8Oi2mKJsGMO5ioJPYbj_chg5gH02qNzZ6cHr-OhXONDQGhr7LSDqb0tNwTqF9DyJO1_FyXhc0t3RNsXMY50pRD0yXJKTtSyGUJrnZuYtNjaWYS1JvYHXW5_CZa9aIGMcN76lgPxiE-XT-8ibolRBt9YkH6d0-UJJubvjQp3d0e',
    description:
      'نوشیدنی انرژی‌زا گازدار اصلی حاوی کافئین، تورین و ویتامین‌های گروه B برای افزایش تمرکز و انرژی روزانه.',
    origin: 'اتریش',
    servingTip: 'برای بهترین طعم و حس تازگی، به صورت کاملاً خنک (۴ تا ۶ درجه سانتی‌گراد) مصرف شود.',
  },
  {
    id: 5,
    name: 'نوشیدنی انرژی‌زا هایپ مشکی MFP',
    brand: 'Hype',
    category: 'energy',
    weight: '۲۵۰ میلی‌لیتر',
    price: 78000,
    discountPrice: 69000,
    discountPercent: 12,
    rating: '۴.۶',
    stock: true,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCLr8vpUB9g_vNOpWhOQz7P04DUQvjV_Uic_ALHOQQTltWWVFL3a31vm_pYLpiBPzBqQemfbuETxVfvdKpNh5zcKqsWDNqmQNEEi4Sq7MKaLSY3ijaV_m07YTDR_wXMrOzJr6wCXLwAdLLdLUE7yMjC3kcMQ5rsf2fS8NCyyOpzmngObAqFhu_NzWp_oXBDhy3FMFbJBJM-1yp704J0Cz2b6fGKa-unXHKqs5qbqhCw9AGcVztys3_wRbI',
    description:
      'طعم کلاسیک و پرقدرت هایپ مشکی مناسب ورزشکاران، کارهای طولانی‌مدت و رانندگی با قیمت اقتصادی.',
    origin: 'اسپانیا / تحت لیسانس',
    servingTip: 'پیش از مصرف در یخچال نگهداری کنید تا گاز و طراوت آن حفظ شود.',
  },
  {
    id: 6,
    name: 'آیس موکا بطری شیشه‌ای آماده',
    brand: 'Lavazza',
    category: 'cold',
    weight: '۲۷۵ میلی‌لیتر',
    price: 145000,
    discountPrice: 129000,
    discountPercent: 11,
    rating: '۴.۸',
    stock: true,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDrk7UjpAXj2XCybFFRqGxjR7M7ndvGDpkqixBzbVdwA6bnESTbvjNRtELgWWYdfiLoGQsq8SkFbquq7CS8HjYQYEpLOV6f1h7qqYFtdGsUcYWt7xEk9dKh91dIaBxaNHQPa1Jxmqyb5lTPD9Ct431yYax1ES5ZXbKyJ3AcsQggRshbKYX_bWUDGbUGGSIMDwcBOrKLHNJHXy_C8DZuCPNVkEjbJHV_N1ZTtj-iGPdAA3FnK2tyB_2oYR_GbIl0Gw',
    description:
      'ترکیب خنک اسپرسو لاواتزا با شیر و شکلات در بطری شیشه‌ای آماده؛ گزینه‌ای سریع و باکیفیت برای میان‌وعده.',
    origin: 'ایتالیا',
    servingTip: 'پیش از باز کردن به آرامی تکان دهید و همراه با تکه‌های یخ یا مستقیم از بطری خنک بنوشید.',
  },
];

export const BRANDS: BrandItem[] = [
  { label: 'NESCAFÉ', filterKey: 'Nescafé' },
  { label: 'TORABIKA', filterKey: 'Torabika' },
  { label: 'Red Bull', filterKey: 'Red Bull' },
  { label: 'HYPE', filterKey: 'Hype' },
  { label: 'Swiss Miss', filterKey: 'Swiss Miss' },
  { label: 'LAVAZZA', filterKey: 'Lavazza' },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 1,
    author: 'سارا محمدی',
    city: 'تهران',
    badge: 'خرید تایید شده',
    quote:
      '«نسکافه گلد و کاپوچینو تورابیکا رو از نوشینو سفارش دادم؛ تاریخ انقضا کاملاً جدید بود و بسته‌بندی خیلی مرتب و شیک به دستم رسید.»',
  },
  {
    id: 2,
    author: 'امیرحسین رضایی',
    city: 'اصفهان',
    badge: 'خرید عمده',
    quote:
      '«برای کافه‌مون بسته ۲۴ عددی ردبول و هایپ خریدیم. قیمت عمده بسیار مناسب بود و ارسال با باربری سر وقت انجام شد.»',
  },
];

export function formatToman(num: number): string {
  return `${num.toLocaleString('fa-IR')} تومان`;
}

export function toPersianDigits(num: number): string {
  return num.toLocaleString('fa-IR');
}
