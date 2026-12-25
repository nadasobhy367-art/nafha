# نفحة — NAFHA

متجر عطور عربي (RTL) بواجهة داكنة وذهبية، مبني كمشروع عرض (portfolio demo) لواجهات React الحديثة.
An Arabic-first (RTL) perfume storefront with a dark and gold theme, built as a front-end portfolio demo.

**Live:** https://nadasobhy367-art.github.io/nafha/

## المميزات / Features

- صفحة رئيسية بهيرو متحرك (parallax) وبطاقة منتج مميزة — animated hero with parallax and a featured product card
- ١٢ عطراً في ثلاث مجموعات: شرقي، فرنسي، عود — 12 products across three collections
- بحث فوري بالاسم أو المكوّن + فلترة بالمجموعة + ترتيب بالسعر — live search, category filter, price sort
- سلة جانبية (side drawer) بالكميات والإجمالي وحد الشحن المجاني — cart drawer with quantities, totals and a free-shipping threshold
- صفحة تفاصيل لكل عطر: حجم ٥٠/١٠٠ مل، هرم المكوّنات، الكمية، ومنتجات مقترحة — product detail page with size pricing, notes pyramid, quantity and related products
- حركات عند التمرير وانتقالات ناعمة عبر Framer Motion — scroll reveals and transitions with Framer Motion
- تصميم متجاوب بالكامل، من ٣٩٠ بكسل للموبايل — fully responsive from 390px up
- واجهة عربية RTL بخط Amiri للعناوين و Tajawal للنصوص — Arabic RTL typography

## التقنيات / Stack

| الطبقة | التقنية |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS 3 |
| Components | shadcn/ui (Button, Input, Badge, Sheet) على Radix UI |
| Motion | Framer Motion |
| Icons | lucide-react |
| Routing | react-router (HashRouter) |
| State | React Context + localStorage للسلة |

## التشغيل محلياً / Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## النشر / Deployment

الموقع المنشور في مجلد `docs/` كملف `index.html` واحد (كل الـ CSS والـ JS والصور مضمّنة داخله)،
و GitHub Pages يقدّمه من `main` / `docs`، فيبقى الرابط كما هو.
The published site lives in `docs/index.html` as one self-contained file (CSS, JS and images inlined);
GitHub Pages serves it from `main` / `docs`, so the live URL stays the same.

لتحديث الموقع المنشور بعد أي تعديل / To refresh the published site after a change:

```bash
npm run build
# then rebuild the single-file version into docs/index.html
```

## ملاحظة / Note

هذا متجر تجريبي للعرض فقط: المنتجات والأسعار غير حقيقية ولا يتم أي دفع أو شحن.
This is a demo store: products and prices are fictional, and no real payment or shipping happens.

تصميم وتطوير: ندى صبحي — https://nadasobhy367-art.github.io/portfolio/
