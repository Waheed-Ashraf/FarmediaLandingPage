export type Category = 'Citrus' | 'Fruits' | 'Grapes' | 'Vegetables' | 'Dates & Nuts'

export interface Spec {
  label: string
  value: string
}

export interface Product {
  id: string
  name: string
  prefix?: string
  category: Category
  image: string
  /** Months available, 1 = January. Empty when the catalogue gives no season. */
  months: number[]
  seasonText?: string
  specs: Spec[]
  note?: string
  comingSoon?: boolean
}

export const COMPANY = {
  name: 'FARMEDIA',
  tagline: 'Fresh from Egypt. Ready for the World.',
  founded: 2018,
  location: 'Sadat City, Egypt',
  owner: 'Ahmed Ashraf',
  role: 'Owner',
  email: 'ahmedashraf@farmedia.site',
  whatsappDisplay: '+20 105 552 2025',
  whatsappNumber: '201055522025',
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${COMPANY.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

const range = (from: number, to: number): number[] => {
  const out: number[] = []
  let m = from
  for (;;) {
    out.push(m)
    if (m === to) break
    m = m === 12 ? 1 : m + 1
  }
  return out
}

const img = (name: string) => `/images/${name}.webp`

export const PRODUCTS: Product[] = [
  {
    id: 'strawberries',
    name: 'Strawberries',
    category: 'Fruits',
    image: img('strawberries'),
    months: range(11, 3),
    seasonText: 'From November till March',
    specs: [
      { label: 'Varieties', value: 'Sensation, Fortuna & Festival' },
      { label: 'Weight', value: 'According to client requirements' },
    ],
  },
  {
    id: 'potatoes',
    name: 'Potatoes',
    category: 'Vegetables',
    image: img('potatoes'),
    months: range(1, 7),
    seasonText: 'Winter crop: January – May · Summer crop: May – July',
    specs: [
      { label: 'Varieties', value: 'Spunta, Annabelle, Lady Rosetta & Mondial' },
      { label: 'Packaging', value: '10 kg & 25 kg plastic sacks · Jumbo bags 1,250 kg' },
      { label: 'Size', value: 'Baby potatoes (20–40) · (40–60), (50–70) & (+55 mm)' },
    ],
  },
  {
    id: 'sweet-potatoes',
    name: 'Potatoes',
    prefix: 'Sweet',
    category: 'Vegetables',
    image: img('sweet-potatoes'),
    months: range(7, 11),
    seasonText: 'From July till November',
    specs: [
      { label: 'Varieties', value: 'Bellevue & Beauregard' },
      { label: 'Packaging', value: '6 kg open-top cartons & bin cartons, or according to client request' },
      { label: 'Size', value: '150 g – 850 g (S, M, L1, L2 & XL)' },
    ],
  },
  {
    id: 'red-onions',
    name: 'Onions',
    prefix: 'Red',
    category: 'Vegetables',
    image: img('red-onions'),
    months: range(5, 12),
    seasonText: 'From May till December',
    specs: [
      { label: 'Packaging', value: '5 kg, 10 kg & 25 kg mesh bags' },
      { label: 'Size', value: '(40–60), (50–70), (70–90), (80–100) & (90–120)' },
    ],
  },
  {
    id: 'golden-onions',
    name: 'Onions',
    prefix: 'Golden',
    category: 'Vegetables',
    image: img('golden-onions'),
    months: range(2, 6),
    seasonText: 'From February till June',
    specs: [
      { label: 'Packaging', value: '5 kg, 10 kg & 25 kg mesh bags' },
      { label: 'Size', value: '(40–60), (50–70), (70–90), (80–100) & (90–120)' },
    ],
  },
  {
    id: 'garlic',
    name: 'Garlic',
    prefix: 'Red & White',
    category: 'Vegetables',
    image: img('garlic'),
    months: range(2, 5),
    seasonText: 'From February till May',
    specs: [
      { label: 'Type', value: 'Fresh & Dry' },
      {
        label: 'Packaging',
        value:
          'Open top, telescopic, carton, net bag, mesh bag, plastic box and bamboo basket · 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20 kg',
      },
      { label: 'Size', value: '40, 45, 50, 55, 60, 65, 70, 75 & 80 mm' },
    ],
  },
  {
    id: 'navel-oranges',
    name: 'Oranges',
    prefix: 'Navel',
    category: 'Citrus',
    image: img('navel-oranges'),
    months: range(12, 1),
    seasonText: 'From December till end of January',
    specs: [
      { label: 'Packaging', value: '15 kg open-top & telescopic cartons and plastic boxes' },
      { label: 'Size', value: '30, 36, 40, 48, 56, 64, 72, 80 & 88' },
    ],
  },
  {
    id: 'valencia-oranges',
    name: 'Oranges',
    prefix: 'Valencia',
    category: 'Citrus',
    image: img('valencia-oranges'),
    months: range(1, 5),
    seasonText: 'From January till May',
    specs: [
      { label: 'Packaging', value: '15 kg open-top & telescopic cartons · Bin cartons 600 kg' },
      { label: 'Size', value: '30, 36, 40, 48, 56, 64, 72, 80, 88, 100, 113 & 125' },
    ],
  },
  {
    id: 'mandarin',
    name: 'Mandarin',
    category: 'Citrus',
    image: img('mandarin'),
    months: range(2, 4),
    seasonText: 'From February till April',
    specs: [
      { label: 'Packaging', value: '8 kg & 10 kg plastic boxes & open-top cartons' },
      { label: 'Size', value: '36, 42, 48, 54, 60 (50 mm+)' },
    ],
  },
  {
    id: 'lemon',
    name: 'Lemon',
    category: 'Citrus',
    image: img('lemon'),
    months: [...range(9, 2), 4],
    seasonText: 'From September till February & April',
    specs: [
      { label: 'Varieties', value: 'Eureka A & B, Limoneira & Banzahir' },
      { label: 'Packaging', value: '15 kg telescopic cartons & plastic boxes, or according to client request' },
      { label: 'Size', value: '56, 64, 72, 80, 88, 100, 113, 125, 138 & 150' },
    ],
  },
  {
    id: 'mango',
    name: 'Mango',
    category: 'Fruits',
    image: img('mango'),
    months: range(7, 11),
    seasonText: 'From July till November',
    specs: [
      {
        label: 'Varieties',
        value: 'Ewissi, Fons, Naomi, Osteen, Shelly, Kent, Keitt, Tommy Atkins, Fagr Kelan and more',
      },
      { label: 'Packaging', value: '4 kg & 4.5 kg open-top cartons & plastic boxes, or according to client request' },
      { label: 'Size', value: '6, 8, 10, 12, 14, 16 & 18 (250 g – 900 g)' },
    ],
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    category: 'Fruits',
    image: img('pomegranate'),
    months: range(8, 11),
    seasonText: 'From August till November',
    specs: [
      { label: 'Varieties', value: '116, Baladi & Wonderful' },
      { label: 'Packaging', value: '4 kg & 4.5 kg open-top cartons & plastic boxes' },
      { label: 'Size', value: '5, 6, 7, 8, 9, 10, 11, 12, 14, 16 & 18 (250 g – 900 g)' },
    ],
  },
  {
    id: 'custard-apple',
    name: 'Apple',
    prefix: 'Custard',
    category: 'Fruits',
    image: img('custard-apple'),
    months: range(9, 11),
    seasonText: 'From end of September till November',
    specs: [
      { label: 'Also known as', value: 'Annona, Cherimoya' },
      { label: 'Packaging', value: '4.5 kg open-top cartons' },
      { label: 'Size', value: '6, 8, 10, 12 & 14' },
    ],
    note: 'Ships by air only',
  },
  {
    id: 'prime-grapes',
    name: 'Grapes',
    prefix: 'Prime',
    category: 'Grapes',
    image: img('prime-grapes'),
    months: range(5, 8),
    seasonText: 'From May to August',
    specs: [
      {
        label: 'Plastic bag carton',
        value: '5 kg N.W. carton of 10 bags × 500 g · 3,400 cartons / 20 pallets (170 per pallet)',
      },
      {
        label: 'Punnet carton',
        value: '5 kg N.W. carton of 10 punnets × 500 g · 3,600 cartons / 20 pallets (180 per pallet)',
      },
      { label: 'Brix', value: '16+' },
      { label: 'Size', value: '16–22 mm' },
    ],
  },
  {
    id: 'starlight-grapes',
    name: 'Grapes',
    prefix: 'Starlight Seedless',
    category: 'Grapes',
    image: img('starlight-grapes'),
    months: range(5, 7),
    seasonText: 'From May to July',
    specs: [
      {
        label: 'Plastic bag carton',
        value: '5 kg N.W. carton of 10 bags × 500 g · 3,400 cartons / 20 pallets (170 per pallet)',
      },
      {
        label: 'Punnet carton',
        value: '5 kg N.W. carton of 10 punnets × 500 g · 3,600 cartons / 20 pallets (180 per pallet)',
      },
      { label: 'Brix', value: '16+' },
      { label: 'Size', value: '9–16 mm' },
    ],
  },
  {
    id: 'flame-grapes',
    name: 'Grapes',
    prefix: 'Flame',
    category: 'Grapes',
    image: img('flame-grapes'),
    months: range(5, 6),
    seasonText: 'From May to end of June',
    specs: [
      {
        label: 'Packaging',
        value: '5 kg carton of 8–9 bags × 500 g · 5.5 kg carton of 10 punnets × 500 g',
      },
      { label: 'Brix', value: '18+' },
      { label: 'Size', value: '15–24 mm' },
    ],
  },
  {
    id: 'plums',
    name: 'Plums',
    category: 'Fruits',
    image: img('plums'),
    months: range(5, 8),
    seasonText: 'From May till August',
    specs: [
      { label: 'Varieties', value: 'Black & Dark Red' },
      { label: 'Packaging', value: '5 kg standard carton · 15, 18 or 21 pieces per carton' },
    ],
    note: 'Air shipment',
  },
  {
    id: 'apricots',
    name: 'Apricots',
    category: 'Fruits',
    image: img('apricots'),
    months: range(6, 8),
    seasonText: 'From June till August',
    specs: [
      { label: 'Varieties', value: 'Sweet' },
      { label: 'Packaging', value: '5 kg standard carton, bulk packing' },
      { label: 'Size', value: '15, 20, 25 & 30 pieces per carton' },
    ],
    note: 'Air shipment',
  },
  {
    id: 'pears',
    name: 'Pears',
    category: 'Fruits',
    image: img('pears'),
    months: range(6, 9),
    seasonText: 'From June till end of September',
    specs: [
      { label: 'Varieties', value: 'Le-Conte' },
      { label: 'Packaging', value: '5 kg carton' },
      { label: 'Size', value: '150 – 300 g (10–20 pieces per carton)' },
    ],
  },
  {
    id: 'dates',
    name: 'Dates',
    category: 'Dates & Nuts',
    image: img('dates'),
    months: range(9, 11),
    seasonText: 'From mid-September till mid-November',
    specs: [
      { label: 'Varieties', value: 'Medjool, Barhi, Deglet Noor & Zaghloul' },
      { label: 'Packaging', value: '250 g, 500 g, 1,000 g, 5 kg & 10 kg cartons' },
    ],
  },
  {
    id: 'peanuts',
    name: 'Peanuts',
    prefix: 'NC',
    category: 'Dates & Nuts',
    image: img('peanuts'),
    months: range(10, 12),
    seasonText: 'From October till December',
    specs: [
      { label: 'Packaging', value: '600 – 700 kg jumbo bags and net bags' },
      { label: 'Size', value: '(7/9), (9/11), (11/13) & (13/15)' },
    ],
  },
  {
    id: 'broccoli',
    name: 'Broccoli',
    category: 'Vegetables',
    image: img('broccoli'),
    months: [],
    specs: [
      { label: 'Varieties', value: 'Larson RZ' },
      { label: 'Packaging', value: '10 kg net cartons · 64 cartons per pallet · 12.8 tons per container' },
      { label: 'Size', value: 'Head sizes (20–40) & (40–60) cm · Leg piece 3–5 cm' },
    ],
  },
  {
    id: 'green-beans',
    name: 'Beans',
    prefix: 'Green',
    category: 'Vegetables',
    image: img('green-beans'),
    months: [],
    specs: [
      { label: 'Varieties', value: 'Bronco (clipped or pods)' },
      { label: 'Packaging', value: '10 kg net cartons · 100 cartons per pallet · 20 tons per container' },
      {
        label: 'Size',
        value: 'Clipped 2 – 4 cm per piece · Pods 7 cm (3 in) – 12.5 cm (5 in) · Thickness 4 mm',
      },
    ],
  },
  {
    id: 'artichoke',
    name: 'Artichoke',
    category: 'Vegetables',
    image: img('artichoke'),
    months: [],
    specs: [
      { label: 'Varieties', value: 'Violet' },
      { label: 'Packaging', value: '10 kg net cartons · 100 cartons per pallet · 20 tons per container' },
      { label: 'Size', value: '(3–5) / (5–7) / (7–9) cm' },
    ],
  },
]

export const OLIVE_OIL = {
  name: 'Olive Oil',
  image: img('olive-oil'),
}

export const CATEGORIES: ('All' | Category)[] = ['All', 'Citrus', 'Fruits', 'Grapes', 'Vegetables', 'Dates & Nuts']

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const MONTHS_LONG = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export const fullName = (p: Pick<Product, 'name' | 'prefix'>) => (p.prefix ? `${p.prefix} ${p.name}` : p.name)
