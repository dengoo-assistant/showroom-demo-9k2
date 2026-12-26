# Showroom demo — brand-config driven furniture storefront

Static storefront (no build step) built for **Dema Furniture (ديما فرنتشر)**, Damietta.
Design preview only: `noindex`, not the brand's official site.

## Swap the brand (one file, one line)

Every brand asset lives in a single config file:

```
assets/js/brand/dema.js      -> Dema Furniture (live brand)
assets/js/brand/noor.js      -> Dar El Nakheel (fictional demo brand)
assets/js/brand/index.js     -> export const ACTIVE_BRAND = 'dema';
```

Change `ACTIVE_BRAND` to `'noor'` (or open the site with `?brand=noor`) and the whole
store changes: name, logo, colours, fonts, copy, images, contact numbers, currency,
rooms, products and the measure-studio limits. No other file is touched.

## What is inside

- `index.html` — shell only (noindex, fonts, GSAP).
- `assets/css/app.css` — design system; all brand tokens are CSS variables set from the config.
- `assets/js/app.js` — router (hash), header/footer, hero rotation, reveal + parallax motion, cart badge.
- `assets/js/views.js` — home, rooms, room, product, cart, checkout, about, measure pages.
- `assets/js/measure.js` — the measure studio: draws the room to scale, places the piece, reports clearance.
- `assets/js/store.js` — cart state (localStorage) and the WhatsApp order text.
- `img/` — real photos from the brand's public Instagram (@dema_furniture1), cropped for the web.

## Notes

- Prices appear only where the brand published one (the console «أورا» at 11,000 EGP);
  everything else reads «السعر عند الطلب» so no price is invented for a real business.
- Checkout has no payment: cash-on-delivery request or a pre-filled WhatsApp order.
- Rooms without real photos (kitchens, kids) lead to the measure studio instead of fake products.
