import baklava from '../assets/products/baklava.jpg'
import chocolateDark from '../assets/products/chocolate-dark.jpg'
import chocolateMilk from '../assets/products/chocolate-milk.jpg'
import lokum from '../assets/products/lokum.jpg'
import chocolateSpread from '../assets/products/chocolate-spread.jpg'
import teaBlack from '../assets/products/tea-black.jpg'
import turkishCoffee from '../assets/products/turkish-coffee.jpg'
import herbalTea from '../assets/products/herbal-tea.jpg'
import oliveSoap from '../assets/products/olive-soap.jpg'
import handCream from '../assets/products/hand-cream.jpg'
import toothpaste from '../assets/products/toothpaste.jpg'
import shampoo from '../assets/products/shampoo.jpg'

/**
 * Single source of truth for the catalog.
 * - `inStock` is a real boolean (legacy site mixed icon-class strings with booleans)
 * - `discount` is a number percent (legacy site used strings like '5%')
 * - `rating` / `reviewCount` power the cards shown in the design mockup
 */
export const CATEGORIES = [
  { id: 'all', label: 'همه', icon: 'grid' },
  { id: 'chocolate', label: 'شکلات و شیرینی', icon: 'package' },
  { id: 'tea', label: 'چای و قهوه', icon: 'headset' },
  { id: 'care', label: 'مراقبتی و بهداشتی', icon: 'shield' },
]

export const PRODUCTS = [
  // ── شکلات و شیرینی ──────────────────────────────────────────────
  {
    id: 1,
    name: 'باقلوا سری حافظ مخصوص',
    category: 'chocolate',
    price: 285000,
    discount: 0,
    rating: 4.9,
    reviewCount: 148,
    inStock: true,
    image: baklava,
    brand: 'حافظ',
    weight: '500 گرم',
    short: 'قهوه ترک مهمت افتادی',
    description:
      'باقلوا سنتی ترکیه با پسته تازه و خمیر نازک لایه‌ای، تهیه‌شده در کارگاه‌های اصیل استانبول. مناسب پذیرایی و هدیه، با بسته‌بندی شکیل و تاریخ تولید روز.',
    featured: true,
  },
  {
    id: 2,
    name: 'شکلات تلخ اولکر ۷۰٪',
    category: 'chocolate',
    price: 142000,
    discount: 15,
    rating: 4.6,
    reviewCount: 86,
    inStock: true,
    image: chocolateDark,
    brand: 'Ülker',
    weight: '80 گرم',
    short: 'درصد کاکائو بالا، طعم تلخ خالص',
    description:
      'شکلات تلخ اولکر با ۷۰ درصد کاکائو؛ تلخی متعادل و بافت صاف که همراه قهوه ترکی بی‌نظیر است. مناسب علاقه‌مندان به شکلات‌های باکیفیت.',
    featured: true,
  },
  {
    id: 3,
    name: 'شکلات شیری اولکر',
    category: 'chocolate',
    price: 128000,
    discount: 0,
    rating: 4.5,
    reviewCount: 64,
    inStock: true,
    image: chocolateMilk,
    brand: 'Ülker',
    weight: '80 گرم',
    short: 'طعم ملایم و کلاسیک',
    description:
      'شکلات شیری محبوب ترکیه با طعم ملایم شیر و کاکائو؛ انتخابی عالی برای کودکان و دوست‌داران شکلات‌های نرم و کلاسیک.',
    featured: false,
  },
  {
    id: 4,
    name: 'راحت الحلقوم پسته‌ای',
    category: 'chocolate',
    price: 195000,
    discount: 10,
    rating: 4.7,
    reviewCount: 92,
    inStock: true,
    image: lokum,
    brand: 'Hacı Şerif',
    weight: '400 گرم',
    short: 'لوکوم پسته‌ای اصیل',
    description:
      'لوکوم (راحت الحلقوم) پسته‌ای با بافت نرم و عطر گل رز، تهیه‌شده با پسته واقعی. سوغاتی کلاسیک ترکیه در قوطی فلزی زیبا.',
    featured: true,
  },
  {
    id: 5,
    name: 'کرم شکلات فندقی',
    category: 'chocolate',
    price: 175000,
    discount: 0,
    rating: 4.8,
    reviewCount: 75,
    inStock: false,
    image: chocolateSpread,
    brand: 'Ülker',
    weight: '350 گرم',
    short: 'با فندق کامل و کاکائو',
    description:
      'کرم شکلات فندقی با دانه‌های فندق کامل و کاکائوی تازه؛ روی نان تست، وافل یا به‌تنهایی لذت‌بخش است. فعلاً ناموجود — به‌زودی موجود می‌شود.',
    featured: false,
  },

  // ── چای و قهوه ──────────────────────────────────────────────────
  {
    id: 6,
    name: 'چای ریزه چایکور',
    category: 'tea',
    price: 197000,
    discount: 0,
    rating: 4.8,
    reviewCount: 148,
    inStock: true,
    image: teaBlack,
    brand: 'Çaykur',
    weight: '500 گرم',
    short: 'چای سیاه خالص درجه یک',
    description:
      'چای سیاه ریزه چایکور از باغات کارادنیز ترکیه؛ رنگ قرمز پر، عطر کامل و بدون تلخی اضافه. بهترین انتخاب برای چای صبحانه ترکی.',
    featured: true,
  },
  {
    id: 7,
    name: 'قهوه ترکی میداس',
    category: 'tea',
    price: 210000,
    discount: 12,
    rating: 4.6,
    reviewCount: 57,
    inStock: true,
    image: turkishCoffee,
    brand: 'Midas',
    weight: '250 گرم',
    short: 'آسیاب ریز برای جوشیدن',
    description:
      'قهوه ترکی با آسیاب بسیار ریز، مناسب دم‌آوری روی اجاق یا جوشان. عطر قوی و کرمی طبیعی؛ سنت قهوه‌خوانی ترکیه در خانه شما.',
    featured: true,
  },
  {
    id: 8,
    name: 'دمنوش گیاهی کوهی',
    category: 'tea',
    price: 155000,
    discount: 0,
    rating: 4.4,
    reviewCount: 33,
    inStock: true,
    image: herbalTea,
    brand: 'Doğadan',
    weight: '20 تی‌بگ',
    short: 'ترکیب گیاهان کوهی',
    description:
      'دمنوش گیاهی با ترکیب گل‌های کوهی و نعنا؛ بدون کافئین، مناسب شب و آرامش. طعم ملایم و دلپذیر برای استراحت روزانه.',
    featured: false,
  },

  // ── مراقبتی و بهداشتی ───────────────────────────────────────────
  {
    id: 9,
    name: 'صابون زیتون ترکی',
    category: 'care',
    price: 98000,
    discount: 20,
    rating: 4.5,
    reviewCount: 41,
    inStock: true,
    image: oliveSoap,
    brand: 'Koç',
    weight: '150 گرم',
    short: 'روغن زیتون خالص',
    description:
      'صابون سنتی ترکی ساخته‌شده با روغن زیتون خالص؛ برای پوست‌های حساس و خشک، بدون افزودنی‌های مصنوعی. مناسب صورت و بدن.',
    featured: false,
  },
  {
    id: 10,
    name: 'کرم دست زیتون',
    category: 'care',
    price: 135000,
    discount: 0,
    rating: 4.3,
    reviewCount: 28,
    inStock: true,
    image: handCream,
    brand: 'Bebak',
    weight: '75 میلی‌لیتر',
    short: 'ترمیم‌کننده پوست خشک',
    description:
      'کرم دست با عصاره زیتون و گلیسیرین؛ سریع جذب می‌شود و پوست خشک دست را نرم و ترمیم می‌کند. مناسب استفاده روزانه.',
    featured: false,
  },
  {
    id: 11,
    name: 'خمیر دندان کودک',
    category: 'care',
    price: 89000,
    discount: 0,
    rating: 4.7,
    reviewCount: 52,
    inStock: true,
    image: toothpaste,
    brand: 'Nurdent',
    weight: '75 میلی‌لیتر',
    short: 'طعم میوه‌ای بدون فلوراید',
    description:
      'خمیر دندان کودکان با طعم میوه‌ای ملایم و بدون فلوراید اضافه؛ محافظت ملایم از دندان‌های شیری کودکان از ۲ سالگی.',
    featured: false,
  },
  {
    id: 12,
    name: 'شامپو بچه گیاهی',
    category: 'care',
    price: 165000,
    discount: 8,
    rating: 4.6,
    reviewCount: 37,
    inStock: true,
    image: shampoo,
    brand: 'Sebamed',
    weight: '200 میلی‌لیتر',
    short: 'بدون اشک، pH سازگار',
    description:
      'شامپوی ملایم کودکان با فرمول بدون اشک و pH سازگار با پوست حساس؛ مناسب نوزادان از بدو تولد با عطر ملایم گیاهی.',
    featured: false,
  },
]

/** Look up a product by id (string or number). Returns undefined when missing. */
export function getProduct(id) {
  const numericId = Number(id)
  if (!Number.isFinite(numericId)) return undefined
  return PRODUCTS.find((p) => p.id === numericId)
}

/** Price after discount, rounded to whole toman. */
export function finalPrice(product) {
  const ratio = 1 - product.discount / 100
  return Math.round(product.price * ratio)
}

/** Categories excluding the synthetic 'all' entry. */
export const REAL_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'all')
