// ============================================================
//  اختيار البراند — التعديل هنا سطر واحد
//  غيّر ACTIVE_BRAND لـ 'noor' عشان تشوف براند تاني بنفس الكود.
//  (أو افتح الموقع بـ ?brand=noor للتجربة السريعة)
// ============================================================
import dema from './dema.v12262008.js';
import noor from './noor.v12262008.js';

export const ACTIVE_BRAND = 'dema';

const BRANDS = { dema, noor };

export function getBrand() {
  const q = new URLSearchParams(location.search).get('brand');
  return BRANDS[q] || BRANDS[ACTIVE_BRAND] || dema;
}

export const brand = getBrand();
export default brand;
