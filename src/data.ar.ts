import type { Category } from './data'

/**
 * Arabic copy for each product, keyed by product id.
 * `values` follow the same order as the product's `specs` in data.ts; labels come from SPEC_LABELS_AR.
 * In Arabic the qualifier follows the noun, so `prefix` is rendered after `name`.
 */
export interface ProductAr {
  name: string
  prefix?: string
  seasonText?: string
  values: string[]
  note?: string
}

export const SPEC_LABELS_AR: Record<string, string> = {
  Varieties: 'الأصناف',
  Weight: 'الوزن',
  Packaging: 'التعبئة',
  Size: 'المقاس',
  Type: 'النوع',
  'Also known as': 'يُعرف أيضًا باسم',
  Brix: 'نسبة السكر (بركس)',
  'Plastic bag carton': 'كرتون أكياس بلاستيك',
  'Punnet carton': 'كرتون علب (بانيت)',
}

export const CATEGORIES_AR: Record<'All' | Category, string> = {
  All: 'الكل',
  Citrus: 'الموالح',
  Fruits: 'الفاكهة',
  Grapes: 'العنب',
  Vegetables: 'الخضروات',
  'Dates & Nuts': 'التمور والمكسرات',
}

const SIZE_ONIONS = '(40–60)، (50–70)، (70–90)، (80–100) و(90–120)'
const BAG_CARTON = 'كرتون 5 كجم صافي يحتوي 10 أكياس × 500 جم · 3,400 كرتونة / 20 باليت (170 لكل باليت)'
const PUNNET_CARTON = 'كرتون 5 كجم صافي يحتوي 10 علب × 500 جم · 3,600 كرتونة / 20 باليت (180 لكل باليت)'
const NET_CARTON_100 = 'كراتين 10 كجم صافي · 100 كرتونة لكل باليت · 20 طن لكل حاوية'

export const PRODUCTS_AR: Record<string, ProductAr> = {
  strawberries: {
    name: 'فراولة',
    seasonText: 'من نوفمبر حتى مارس',
    values: ['سينسيشن، فورتونا وفستيفال', 'حسب طلب العميل'],
  },
  potatoes: {
    name: 'بطاطس',
    seasonText: 'العروة الشتوية: يناير – مايو · العروة الصيفية: مايو – يوليو',
    values: [
      'سبونتا، أنابيل، ليدي روزيتا ومونديال',
      'أجولة بلاستيك 10 كجم و25 كجم · جامبو باج 1,250 كجم',
      'بطاطس بيبي (20–40) · (40–60)، (50–70) و(+55 مم)',
    ],
  },
  'sweet-potatoes': {
    name: 'بطاطا',
    prefix: 'حلوة',
    seasonText: 'من يوليو حتى نوفمبر',
    values: [
      'بيلفيو وبوريجارد',
      'كراتين مفتوحة 6 كجم وكراتين بن، أو حسب طلب العميل',
      '150 جم – 850 جم (S، M، L1، L2 وXL)',
    ],
  },
  'red-onions': {
    name: 'بصل',
    prefix: 'أحمر',
    seasonText: 'من مايو حتى ديسمبر',
    values: ['أجولة شبك 5 كجم و10 كجم و25 كجم', SIZE_ONIONS],
  },
  'golden-onions': {
    name: 'بصل',
    prefix: 'ذهبي',
    seasonText: 'من فبراير حتى يونيو',
    values: ['أجولة شبك 5 كجم و10 كجم و25 كجم', SIZE_ONIONS],
  },
  garlic: {
    name: 'ثوم',
    prefix: 'أحمر وأبيض',
    seasonText: 'من فبراير حتى مايو',
    values: [
      'طازج ومجفف',
      'كرتون مفتوح، تلسكوبي، كرتون، أكياس شبك، أجولة شبك، صناديق بلاستيك وسلال بامبو · 2، 3، 4، 5، 6، 7، 8، 9، 10، 15، 20 كجم',
      '40، 45، 50، 55، 60، 65، 70، 75 و80 مم',
    ],
  },
  'navel-oranges': {
    name: 'برتقال',
    prefix: 'أبو سرة',
    seasonText: 'من ديسمبر حتى نهاية يناير',
    values: ['كراتين مفتوحة وتلسكوبية 15 كجم وصناديق بلاستيك', '30، 36، 40، 48، 56، 64، 72، 80 و88'],
  },
  'valencia-oranges': {
    name: 'برتقال',
    prefix: 'فالنسيا',
    seasonText: 'من يناير حتى مايو',
    values: [
      'كراتين مفتوحة وتلسكوبية 15 كجم · كراتين بن 600 كجم',
      '30، 36، 40، 48، 56، 64، 72، 80، 88، 100، 113 و125',
    ],
  },
  mandarin: {
    name: 'يوسفي',
    seasonText: 'من فبراير حتى أبريل',
    values: ['صناديق بلاستيك وكراتين مفتوحة 8 كجم و10 كجم', '36، 42، 48، 54، 60 (50 مم فأكثر)'],
  },
  lemon: {
    name: 'ليمون',
    seasonText: 'من سبتمبر حتى فبراير وأبريل',
    values: [
      'يوريكا A وB، ليمونيرا وبنزهير',
      'كراتين تلسكوبية 15 كجم وصناديق بلاستيك، أو حسب طلب العميل',
      '56، 64، 72، 80، 88، 100، 113، 125، 138 و150',
    ],
  },
  mango: {
    name: 'مانجو',
    seasonText: 'من يوليو حتى نوفمبر',
    values: [
      'عويسي، فونس، ناعومي، أوستن، شيلي، كنت، كيت، تومي أتكنز، فجر كلان وغيرها',
      'كراتين مفتوحة وصناديق بلاستيك 4 كجم و4.5 كجم، أو حسب طلب العميل',
      '6، 8، 10، 12، 14، 16 و18 (250 جم – 900 جم)',
    ],
  },
  pomegranate: {
    name: 'رمان',
    seasonText: 'من أغسطس حتى نوفمبر',
    values: [
      '116، بلدي ووندرفول',
      'كراتين مفتوحة وصناديق بلاستيك 4 كجم و4.5 كجم',
      '5، 6، 7، 8، 9، 10، 11، 12، 14، 16 و18 (250 جم – 900 جم)',
    ],
  },
  'custard-apple': {
    name: 'قشطة',
    seasonText: 'من نهاية سبتمبر حتى نوفمبر',
    values: ['أنونا، شيريمويا', 'كراتين مفتوحة 4.5 كجم', '6، 8، 10، 12 و14'],
    note: 'يُشحن جوًا فقط',
  },
  'prime-grapes': {
    name: 'عنب',
    prefix: 'برايم',
    seasonText: 'من مايو إلى أغسطس',
    values: [BAG_CARTON, PUNNET_CARTON, '+16', '16–22 مم'],
  },
  'starlight-grapes': {
    name: 'عنب',
    prefix: 'ستارلايت بدون بذور',
    seasonText: 'من مايو إلى يوليو',
    values: [BAG_CARTON, PUNNET_CARTON, '+16', '9–16 مم'],
  },
  'flame-grapes': {
    name: 'عنب',
    prefix: 'فليم',
    seasonText: 'من مايو حتى نهاية يونيو',
    values: ['كرتون 5 كجم يحتوي 8–9 أكياس × 500 جم · كرتون 5.5 كجم يحتوي 10 علب × 500 جم', '+18', '15–24 مم'],
  },
  plums: {
    name: 'برقوق',
    seasonText: 'من مايو حتى أغسطس',
    values: ['أسود وأحمر داكن', 'كرتون قياسي 5 كجم · 15 أو 18 أو 21 ثمرة في الكرتونة'],
    note: 'شحن جوي',
  },
  apricots: {
    name: 'مشمش',
    seasonText: 'من يونيو حتى أغسطس',
    values: ['حلو', 'كرتون قياسي 5 كجم، تعبئة سائبة', '15، 20، 25 و30 ثمرة في الكرتونة'],
    note: 'شحن جوي',
  },
  pears: {
    name: 'كمثرى',
    seasonText: 'من يونيو حتى نهاية سبتمبر',
    values: ['لي كونت', 'كرتون 5 كجم', '150 – 300 جم (10–20 ثمرة في الكرتونة)'],
  },
  dates: {
    name: 'تمور',
    seasonText: 'من منتصف سبتمبر حتى منتصف نوفمبر',
    values: ['مجدول، برحي، دقلة نور وزغلول', 'كراتين 250 جم، 500 جم، 1,000 جم، 5 كجم و10 كجم'],
  },
  peanuts: {
    name: 'فول سوداني',
    prefix: 'NC',
    seasonText: 'من أكتوبر حتى ديسمبر',
    values: ['جامبو باج 600 – 700 كجم وأكياس شبك', '(7/9)، (9/11)، (11/13) و(13/15)'],
  },
  broccoli: {
    name: 'بروكلي',
    values: [
      'لارسون RZ',
      'كراتين 10 كجم صافي · 64 كرتونة لكل باليت · 12.8 طن لكل حاوية',
      'مقاس الرأس (20–40) و(40–60) سم · طول الساق 3–5 سم',
    ],
  },
  'green-beans': {
    name: 'فاصوليا',
    prefix: 'خضراء',
    values: [
      'برونكو (مقطعة أو قرون)',
      NET_CARTON_100,
      'مقطعة 2 – 4 سم للقطعة · قرون 7 سم (3 بوصة) – 12.5 سم (5 بوصة) · السُمك 4 مم',
    ],
  },
  artichoke: {
    name: 'خرشوف',
    values: ['فيوليت', NET_CARTON_100, '(3–5) / (5–7) / (7–9) سم'],
  },
}
