# imoon — فروشگاه آنلاین محصولات ترکیه (React)

نسخه React فروشگاه imoon؛ بازطراحی کامل سایت استاتیک قدیمی ریپو (HTML/CSS/JS خام) با
تمام قابلیت‌های یک فروشگاه کامل و رابط کاربری مطابق ماکاپ طراحی.

## اجرا

```bash
cd app
npm install
npm run dev        # توسعه → http://localhost:5173
npm run build      # خروجی production در app/dist
npm run preview    # پیش‌نمایش خروجی build
```

## قابلیت‌ها

- **صفحه اصلی**: اسلایدر Hero (خودکار/دستی/لمسی)، چیپ‌های دسته‌بندی، محصولات ویژه،
  تخفیف‌ها، نوار مزایا و پیش‌نمایش بلاگ
- **فروشگاه**: جستجو (`?q=`)، فیلتر دسته‌بندی (`?category=`)، فقط تخفیف‌دار (`?discount=1`)،
  مرتب‌سازی (قیمت/امتیاز/تخفیف) — همه از URL قابل اشتراک‌گذاری
- **صفحه محصول**: گالری، امتیاز، تعداد، افزودن به سبد، علاقه‌مندی، مشخصات،
  ثبت و نمایش نظرات، محصولات مرتبط، حالت «یافت نشد»
- **سبد خرید**: تغییر تعداد/حذف/جمع کل، خلاصه سفارش، تسویه حساب (نیازمند ورود)
- **علاقه‌مندی‌ها**: ذخیره‌سازی دائمی
- **پروفایل**: ورود/ثبت نام با اعتبارسنجی، آمار، لیست سفارش‌ها (Mock — بدون بک‌اند)
- **بلاگ**: ۳ مقاله کامل + صفحه هر مقاله
- **درباره ما / تماس با ما (فرم با اعتبارسنجی) / قوانین و مقررات / ۴۰۴**
- **ناوبری موبایل**: منوی همبرگری، BottomNav ثابت، طراحی RTL کامل
- **Persistence**: سبد، علاقه‌مندی، نظرات، کاربر و سفارش‌ها در `localStorage`

## معماری

```
app/
├── index.html            # lang="fa" dir="rtl" — بدون محدودیت zoom (اصلاح a11y)
├── vite.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx          # Router + StoreProvider
    ├── App.jsx           # مسیرها + ScrollToTop + skip-link
    ├── data/
    │   ├── products.js   # ★ منبع واحد محصولات (types درست: inStock boolean، discount number)
    │   └── posts.js      # محتوای بلاگ
    ├── context/StoreContext.jsx  # reducer + localStorage (سبد/علاقه/کاربر/نظر/سفارش)
    ├── components/       # Header, Footer, BottomNav, HeroSlider, ProductCard,
    │                     # CategoryChips, Icon (SVG inline), Logo, Toasts
    ├── pages/            # 12 صفحه (Home, Shop, Product, Cart, Favorites, Profile,
    │                     # About, Contact, Blog, BlogPost, Terms, NotFound)
    └── styles/           # base / layout / components / pages (CSS با design tokens)
```

## نکات فنی

- **Vite + React 19 + React Router 7** — بدون TypeScript عمدی (هم‌سان با پروژه اصلی)
- **آیکون‌ها**: SVG inline (`Icon.jsx`) — جایگزین فونت ۶ مگابایتی icofont
- **بدون XSS**: خروجی JSX escape می‌شود؛ خبری از `insertAdjacentHTML` با رشته‌سازی نیست
- **اسلایدر اصلاح‌شده**: بدون خواندن فراتر از آرایه، cleanup هنگام unmount، توقف در hover
- **دسترس‌پذیری**: skip-link، `aria-*`، focus-visible، زوم بدون محدودیت، alt واقعی تصاویر
- **فونت**: Shabnam (OFL) از پوشه `Font-shabnam/` ریشه ریپو

## تفاوت با سایت قدیمی

سایت استاتیک (`index.html` ریشه) دست‌نخورده باقی مانده و به‌عنوان legacy شناخته می‌شود؛
این اپ مستقل در `app/` است. باگ‌های شناسایی‌شده در review (کرش `productInfo.html`،
داده‌های دوگانه محصولات، اسلایدر خراب، لینک‌های مرده، `../index.html` نادرست و…)
در این بازنویسی وجود ندارند.
