import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CATEGORIES_AR, PRODUCTS_AR, SPEC_LABELS_AR } from './data.ar'
import { COMPANY, MONTHS, MONTHS_LONG, PRODUCTS, type Category, type Product } from './data'

export type Lang = 'en' | 'ar'

const STORAGE_KEY = 'farmedia-lang'

const en = {
  meta: {
    title: 'FARMEDIA | Fresh Fruits & Vegetables from Egypt',
    description:
      'FARMEDIA supplies and exports fresh Egyptian fruits and vegetables from Sadat City, Egypt. Citrus, grapes, strawberries, potatoes, onions, mango, dates and more.',
  },
  company: {
    tagline: COMPANY.tagline,
    location: COMPANY.location,
    owner: COMPANY.owner,
    role: COMPANY.role,
  },
  brandSub: 'Fresh fruits & vegetables',
  lang: { switchTo: 'العربية', switchLabel: 'التبديل إلى العربية' },
  nav: {
    links: { about: 'About', products: 'Products', seasons: 'Seasons', process: 'How we work', contact: 'Contact' },
    home: 'FARMEDIA home',
    quote: 'Request a quote',
    quoteMsg: 'Hello FARMEDIA, I would like to request a quote.',
    chat: 'Chat on WhatsApp',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    fab: 'Chat with FARMEDIA on WhatsApp',
  },
  hero: {
    eyebrow: 'Supplier & exporter',
    headline: ['Fresh', 'from', 'Egypt.', 'Ready', 'for', 'the', 'World.'],
    breakAfter: 2,
    accentFrom: 3,
    lead: (year: number) =>
      `Since ${year}, FARMEDIA has supplied and exported carefully selected Egyptian fruits and vegetables, with flexible packaging and reliable delivery schedules for importers worldwide.`,
    explore: 'Explore our products',
    talk: 'Talk to us',
    established: 'Established',
    products: 'Products',
    months: 'Months of supply',
    mainAlt: 'Fresh strawberries in an Egyptian field',
    ring: 'FRESH FROM EGYPT · READY FOR THE WORLD · FRESH FROM EGYPT · READY FOR THE WORLD ·',
    inSeason: 'In season',
    seeCalendar: 'See full calendar',
    scrollDown: 'Scroll down',
  },
  marquee: 'Product range',
  about: {
    eyebrow: 'About us',
    title: ['Egyptian produce, ', 'prepared for export', ' with care.'],
    p1: (year: number, location: string) =>
      `Established in ${year} and based in ${location}, FARMEDIA supplies and exports fresh fruits and vegetables. We focus on product quality, careful selection and preparation to meet our clients’ requirements.`,
    p2: 'We aim to build long-term partnerships by providing fresh Egyptian produce, flexible packaging options and reliable delivery schedules.',
    est: 'EST.',
    backAlt: 'Mandarins on the tree',
    frontAlt: 'Pomegranates ripening',
    values: [
      { title: 'Product quality', text: 'Every shipment is built around consistent, export-grade quality.' },
      { title: 'Careful selection', text: 'Produce is selected and prepared to match each client’s requirements.' },
      { title: 'Flexible packaging', text: 'Cartons, punnets, mesh bags, jumbo bags or your own specification.' },
      { title: 'Reliable schedules', text: 'Delivery plans you can build your season around.' },
    ],
  },
  products: {
    eyebrow: 'Our products',
    title: ['A full basket of ', 'Egyptian', ' harvests.'],
    lead: 'Citrus, grapes, stone fruit, potatoes, onions, dates and more. Select any product to see varieties, season, packaging and sizing.',
    filterLabel: 'Filter products',
    viewDetails: (name: string) => `View details for ${name}`,
    noSeason: 'Contact us for availability',
    viewSpecs: 'View specs',
    air: 'Air',
    comingSoon: 'Coming soon',
    oliveOil: 'Olive Oil',
    oliveOilText: 'Joining our range soon',
    close: 'Close',
    season: (text: string) => `Season: ${text}`,
    shipping: 'Shipping',
    quoteFor: (name: string) => `Request a quote for ${name}`,
    quoteMsg: (name: string) =>
      `Hello FARMEDIA, I'm interested in ${name}. Could you share availability and a quote?`,
  },
  seasons: {
    eyebrow: 'Harvest calendar',
    title: ['Something fresh, ', 'every month', ' of the year.'],
    lead: 'Plan your orders around Egypt’s harvest. Hover or tap a month to see what is available.',
    count: (n: number, month: string) => `${n} products in ${month}.`,
    tableLabel: 'Product availability by month',
    product: 'Product',
    now: 'now',
    available: (name: string, month: string) => `${name} available in ${month}`,
    note: 'Broccoli, green beans & artichoke: contact us for availability.',
  },
  process: {
    eyebrow: 'How we work',
    title: ['From Egyptian fields ', 'to your port', '.'],
    steps: [
      {
        title: 'Careful selection',
        text: 'We source Egyptian produce by variety and season, choosing what fits your market and specification.',
      },
      {
        title: 'Preparation & grading',
        text: 'Produce is prepared and graded to your size range, from count sizes for citrus to millimetre bands for onions, garlic and grapes.',
      },
      {
        title: 'Flexible packaging',
        text: 'Open-top and telescopic cartons, punnets, plastic boxes, mesh and net bags, jumbo bags, or according to client request.',
      },
      {
        title: 'Reliable delivery',
        text: 'Palletised, container-ready loads on agreed schedules, with air shipment for delicate fruit such as custard apples, plums and apricots.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact us',
    title: ['Let’s plan your ', 'next shipment', '.'],
    lead: 'Tell us what you need: product, variety, size and packaging. We’ll come back with availability and a quote.',
    email: 'Email',
    whatsapp: 'WhatsApp',
    location: 'Location',
    formTitle: 'Send an inquiry',
    name: 'Your name *',
    company: 'Company',
    country: 'Country',
    product: 'Product *',
    choose: 'Choose a product',
    several: 'Several products',
    details: 'Details',
    detailsPlaceholder: 'Variety, size, packaging, quantity, destination port…',
    error: 'Please add your name and choose a product.',
    sendWhatsApp: 'Send via WhatsApp',
    sendEmail: 'Send via email',
    msg: {
      hello: 'Hello FARMEDIA,',
      name: 'Name',
      company: 'Company',
      country: 'Country',
      product: 'Product',
      subject: 'Inquiry',
    },
  },
  footer: {
    explore: 'Explore',
    links: {
      about: 'About us',
      products: 'Products',
      seasons: 'Harvest calendar',
      process: 'How we work',
      contact: 'Contact',
    },
    products: 'Products',
    touch: 'Get in touch',
    rights: 'All rights reserved.',
    established: 'Established',
  },
  months: MONTHS,
  monthsLong: MONTHS_LONG,
  monthsInitial: MONTHS.map((m) => m[0]),
}

type Dict = typeof en

const ar: Dict = {
  meta: {
    title: 'FARMEDIA | فاكهة وخضروات طازجة من مصر',
    description:
      'FARMEDIA تورّد وتصدّر الفاكهة والخضروات المصرية الطازجة من مدينة السادات، مصر. موالح، عنب، فراولة، بطاطس، بصل، مانجو، تمور والمزيد.',
  },
  company: {
    tagline: 'طازج من مصر. جاهز للعالم.',
    location: 'مدينة السادات، مصر',
    owner: 'أحمد أشرف',
    role: 'المالك',
  },
  brandSub: 'فاكهة وخضروات طازجة',
  lang: { switchTo: 'English', switchLabel: 'Switch to English' },
  nav: {
    links: { about: 'من نحن', products: 'المنتجات', seasons: 'المواسم', process: 'طريقة عملنا', contact: 'تواصل معنا' },
    home: 'الصفحة الرئيسية لـ FARMEDIA',
    quote: 'اطلب عرض سعر',
    quoteMsg: 'مرحبًا FARMEDIA، أرغب في طلب عرض سعر.',
    chat: 'تواصل عبر واتساب',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    fab: 'تواصل مع FARMEDIA عبر واتساب',
  },
  hero: {
    eyebrow: 'مورّد ومصدّر',
    headline: ['طازج', 'من', 'مصر.', 'جاهز', 'للعالم.'],
    breakAfter: 2,
    accentFrom: 3,
    lead: (year: number) =>
      `منذ عام ${year}، تورّد FARMEDIA وتصدّر فاكهة وخضروات مصرية مختارة بعناية، مع خيارات تعبئة مرنة ومواعيد تسليم موثوقة للمستوردين حول العالم.`,
    explore: 'تصفّح منتجاتنا',
    talk: 'تحدّث معنا',
    established: 'سنة التأسيس',
    products: 'منتج',
    months: 'أشهر التوريد',
    mainAlt: 'فراولة طازجة في حقل مصري',
    ring: 'طازج من مصر · جاهز للعالم · '.repeat(4),
    inSeason: 'في الموسم',
    seeCalendar: 'عرض التقويم الكامل',
    scrollDown: 'مرّر للأسفل',
  },
  marquee: 'مجموعة المنتجات',
  about: {
    eyebrow: 'من نحن',
    title: ['منتجات مصرية، ', 'مُجهّزة للتصدير', ' بعناية.'],
    p1: (year: number, location: string) =>
      `تأسست FARMEDIA عام ${year} ومقرها ${location}، وتعمل في توريد وتصدير الفاكهة والخضروات الطازجة. نركّز على جودة المنتج والاختيار الدقيق والتجهيز بما يلبّي متطلبات عملائنا.`,
    p2: 'نسعى إلى بناء شراكات طويلة الأمد من خلال توفير منتجات مصرية طازجة وخيارات تعبئة مرنة ومواعيد تسليم موثوقة.',
    est: 'تأسست',
    backAlt: 'يوسفي على الشجرة',
    frontAlt: 'رمان في مرحلة النضج',
    values: [
      { title: 'جودة المنتج', text: 'كل شحنة مبنية على جودة تصديرية ثابتة.' },
      { title: 'اختيار دقيق', text: 'يتم اختيار المنتجات وتجهيزها بما يناسب متطلبات كل عميل.' },
      { title: 'تعبئة مرنة', text: 'كراتين، علب، أجولة شبك، جامبو باج أو حسب مواصفاتك.' },
      { title: 'مواعيد موثوقة', text: 'خطط تسليم يمكنك بناء موسمك عليها.' },
    ],
  },
  products: {
    eyebrow: 'منتجاتنا',
    title: ['سلّة كاملة من ', 'المحاصيل المصرية', '.'],
    lead: 'موالح، عنب، فاكهة ذات نواة، بطاطس، بصل، تمور والمزيد. اختر أي منتج لعرض الأصناف والموسم والتعبئة والمقاسات.',
    filterLabel: 'تصفية المنتجات',
    viewDetails: (name: string) => `عرض تفاصيل ${name}`,
    noSeason: 'تواصل معنا لمعرفة التوفر',
    viewSpecs: 'عرض المواصفات',
    air: 'جوي',
    comingSoon: 'قريبًا',
    oliveOil: 'زيت الزيتون',
    oliveOilText: 'ينضم إلى منتجاتنا قريبًا',
    close: 'إغلاق',
    season: (text: string) => `الموسم: ${text}`,
    shipping: 'الشحن',
    quoteFor: (name: string) => `اطلب عرض سعر لـ ${name}`,
    quoteMsg: (name: string) => `مرحبًا FARMEDIA، أنا مهتم بـ ${name}. هل يمكنكم مشاركة التوفر وعرض السعر؟`,
  },
  seasons: {
    eyebrow: 'تقويم الحصاد',
    title: ['منتج طازج ', 'في كل شهر', ' من السنة.'],
    lead: 'خطّط لطلباتك وفق مواسم الحصاد في مصر. مرّر المؤشر أو اضغط على شهر لمعرفة المتاح.',
    count: (n: number, month: string) => `${arabicCount(n)} في ${month}.`,
    tableLabel: 'توفر المنتجات حسب الشهر',
    product: 'المنتج',
    now: 'الآن',
    available: (name: string, month: string) => `${name} متاح في ${month}`,
    note: 'البروكلي والفاصوليا الخضراء والخرشوف: تواصل معنا لمعرفة التوفر.',
  },
  process: {
    eyebrow: 'طريقة عملنا',
    title: ['من الحقول المصرية ', 'إلى مينائك', '.'],
    steps: [
      {
        title: 'اختيار دقيق',
        text: 'نختار المنتجات المصرية حسب الصنف والموسم، بما يناسب سوقك ومواصفاتك.',
      },
      {
        title: 'التجهيز والفرز',
        text: 'يتم تجهيز المنتجات وفرزها حسب المقاسات المطلوبة، من أعداد الموالح إلى فئات المليمتر للبصل والثوم والعنب.',
      },
      {
        title: 'تعبئة مرنة',
        text: 'كراتين مفتوحة وتلسكوبية، علب، صناديق بلاستيك، أجولة وأكياس شبك، جامبو باج، أو حسب طلب العميل.',
      },
      {
        title: 'تسليم موثوق',
        text: 'شحنات على باليتات جاهزة للحاويات وفق مواعيد متفق عليها، مع الشحن الجوي للفاكهة الحساسة مثل القشطة والبرقوق والمشمش.',
      },
    ],
  },
  contact: {
    eyebrow: 'تواصل معنا',
    title: ['لنخطّط معًا ', 'لشحنتك القادمة', '.'],
    lead: 'أخبرنا بما تحتاجه: المنتج والصنف والمقاس والتعبئة، وسنعود إليك بالتوفر وعرض السعر.',
    email: 'البريد الإلكتروني',
    whatsapp: 'واتساب',
    location: 'الموقع',
    formTitle: 'أرسل استفسارًا',
    name: 'الاسم *',
    company: 'الشركة',
    country: 'الدولة',
    product: 'المنتج *',
    choose: 'اختر منتجًا',
    several: 'عدة منتجات',
    details: 'التفاصيل',
    detailsPlaceholder: 'الصنف، المقاس، التعبئة، الكمية، ميناء الوصول…',
    error: 'يرجى إدخال اسمك واختيار منتج.',
    sendWhatsApp: 'إرسال عبر واتساب',
    sendEmail: 'إرسال عبر البريد',
    msg: {
      hello: 'مرحبًا FARMEDIA،',
      name: 'الاسم',
      company: 'الشركة',
      country: 'الدولة',
      product: 'المنتج',
      subject: 'استفسار',
    },
  },
  footer: {
    explore: 'استكشف',
    links: {
      about: 'من نحن',
      products: 'المنتجات',
      seasons: 'تقويم الحصاد',
      process: 'طريقة عملنا',
      contact: 'تواصل معنا',
    },
    products: 'المنتجات',
    touch: 'تواصل معنا',
    rights: 'جميع الحقوق محفوظة.',
    established: 'تأسست عام',
  },
  months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  monthsLong: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
  // Arabic month names share first letters, so the mini calendar shows month numbers instead.
  monthsInitial: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
}

/** Arabic noun agreement for "N products". */
function arabicCount(n: number) {
  if (n === 0) return 'لا توجد منتجات'
  if (n === 1) return 'منتج واحد'
  if (n === 2) return 'منتجان'
  if (n <= 10) return `${n} منتجات`
  return `${n} منتجًا`
}

const DICTS: Record<Lang, Dict> = { en, ar }

const localize = (p: Product, lang: Lang): Product => {
  if (lang === 'en') return p
  const a = PRODUCTS_AR[p.id]
  if (!a) return p
  return {
    ...p,
    name: a.name,
    prefix: a.prefix,
    seasonText: a.seasonText,
    note: a.note,
    specs: p.specs.map((s, i) => ({ label: SPEC_LABELS_AR[s.label] ?? s.label, value: a.values[i] ?? s.value })),
  }
}

interface I18n {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: Dict
  setLang: (l: Lang) => void
  toggleLang: () => void
  products: Product[]
  fullName: (p: Pick<Product, 'name' | 'prefix'>) => string
  categoryLabel: (c: 'All' | Category) => string
}

const Ctx = createContext<I18n | null>(null)

const initialLang = (): Lang => {
  if (typeof window === 'undefined') return 'en'
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'ar' || param === 'en') return param
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'ar' || stored === 'en') return stored
  return navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      window.localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* storage unavailable: keep the choice for this visit only */
    }
  }, [])

  const t = DICTS[lang]
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, dir, t])

  const value = useMemo<I18n>(
    () => ({
      lang,
      dir,
      t,
      setLang,
      toggleLang: () => setLang(lang === 'en' ? 'ar' : 'en'),
      products: PRODUCTS.map((p) => localize(p, lang)),
      fullName: (p) => (p.prefix ? (lang === 'ar' ? `${p.name} ${p.prefix}` : `${p.prefix} ${p.name}`) : p.name),
      categoryLabel: (c) => (lang === 'ar' ? CATEGORIES_AR[c] : c),
    }),
    [lang, dir, t, setLang],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n must be used inside <LangProvider>')
  return ctx
}
