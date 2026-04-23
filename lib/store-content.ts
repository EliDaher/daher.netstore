import type { Locale, LocalizedText, SiteConfig } from '@/types/store'

export type NavKey = 'home' | 'products' | 'offers' | 'services' | 'contact'

export const navItems: Array<{ key: NavKey; href: string }> = [
  { key: 'home', href: '/' },
  { key: 'products', href: '/products' },
  { key: 'offers', href: '/offers' },
  { key: 'services', href: '/services' },
  { key: 'contact', href: '/contact' },
]

export const siteConfig: SiteConfig = {
  brandName: 'Daher.Net',
  location: {
    en: 'Hama / Mahardah',
    ar: 'حماة / محردة',
  },
  hours: {
    en: '24 hours',
    ar: '24 ساعة',
  },
  contact: {
    whatsapp: '+963947089514',
    call: '0947089514',
  },
  logoPath: '/branding/daher-logo.png',
}

const whatsappDigits = siteConfig.contact.whatsapp.replace(/\D/g, '')

export const whatsappBaseUrl = `https://wa.me/${whatsappDigits}`

export type StoreCopy = {
  nav: Record<NavKey, string>
  common: {
    languageSwitch: string
    retry: string
    loading: string
    emptyTitle: string
    emptyDescription: string
    getQuote: string
    callNow: string
    chatWhatsApp: string
    featured: string
    inStock: string
    outOfStock: string
    stock: string
    sellPrice: string
    wholesalePrice: string
    category: string
    brand: string
    clearFilters: string
    skipToContent: string
  }
  home: {
    badge: string
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    bannersTitle: string
    featuredProductsTitle: string
    featuredProductsDescription: string
    activeOffersTitle: string
    activeOffersDescription: string
    featuredServicesTitle: string
    featuredServicesDescription: string
    metricsProducts: string
    metricsOffers: string
    metricsCategories: string
    metricsBrands: string
  }
  products: {
    title: string
    description: string
    searchPlaceholder: string
    allCategories: string
    allBrands: string
  }
  offers: {
    title: string
    description: string
    validUntil: string
    startsAt: string
    linkedTo: string
  }
  services: {
    title: string
    description: string
    searchPlaceholder: string
  }
  contact: {
    title: string
    description: string
    locationLabel: string
    hoursLabel: string
    whatsappLabel: string
    callLabel: string
    quickTitle: string
    quickOne: string
    quickTwo: string
    quickThree: string
  }
  footer: string
}

export const copy: Record<Locale, StoreCopy> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      offers: 'Offers',
      services: 'Services',
      contact: 'Contact',
    },
    common: {
      languageSwitch: 'AR',
      retry: 'Try again',
      loading: 'Loading store data...',
      emptyTitle: 'No items yet',
      emptyDescription:
        'This section is currently empty. Add content from the Daher.Net dashboard and it will appear here.',
      getQuote: 'Get Quote',
      callNow: 'Call Now',
      chatWhatsApp: 'WhatsApp',
      featured: 'Featured',
      inStock: 'In stock',
      outOfStock: 'Out of stock',
      stock: 'Stock',
      sellPrice: 'Sell',
      wholesalePrice: 'Wholesale',
      category: 'Category',
      brand: 'Brand',
      clearFilters: 'Clear filters',
      skipToContent: 'Skip to content',
    },
    home: {
      badge: 'Professional Store Platform',
      title: 'Networking, Security, and Software Services by Daher.Net',
      subtitle:
        'A modern storefront connected directly to our backend so products, offers, and services stay synchronized and professionally managed.',
      primaryCta: 'Explore Products',
      secondaryCta: 'Contact Daher.Net',
      bannersTitle: 'Highlights',
      featuredProductsTitle: 'Featured Products',
      featuredProductsDescription:
        'Routers, repeaters, and networking devices ready for homes and businesses.',
      activeOffersTitle: 'Active Offers',
      activeOffersDescription:
        'Time-based offers are published from the dashboard and shown here automatically.',
      featuredServicesTitle: 'Programming Services',
      featuredServicesDescription:
        'Practical software services designed for your operations and growth.',
      metricsProducts: 'Published Products',
      metricsOffers: 'Active Offers',
      metricsCategories: 'Active Categories',
      metricsBrands: 'Active Brands',
    },
    products: {
      title: 'Store Products',
      description:
        'Browse published internet and security products with clear pricing and real-time stock from backend.',
      searchPlaceholder: 'Search products...',
      allCategories: 'All categories',
      allBrands: 'All brands',
    },
    offers: {
      title: 'Current Offers',
      description:
        'Promotions with active schedule windows, controlled from the admin dashboard.',
      validUntil: 'Valid until',
      startsAt: 'Starts',
      linkedTo: 'Linked to',
    },
    services: {
      title: 'Programming Services',
      description:
        'Software and automation services managed in the same product system for easier control.',
      searchPlaceholder: 'Search services...',
    },
    contact: {
      title: 'Contact Daher.Net',
      description:
        'Reach us anytime for pricing, project consultation, and installation requests.',
      locationLabel: 'Location',
      hoursLabel: 'Hours',
      whatsappLabel: 'WhatsApp',
      callLabel: 'Call',
      quickTitle: 'Fast Ways To Start',
      quickOne: 'Send product/service name on WhatsApp for instant quote.',
      quickTwo: 'Call directly for urgent installation or support.',
      quickThree: 'Share city and requirement to receive the best option quickly.',
    },
    footer: 'Daher.Net Store Platform - Networking, Security, Programming.',
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      products: 'المنتجات',
      offers: 'العروض',
      services: 'الخدمات',
      contact: 'تواصل',
    },
    common: {
      languageSwitch: 'EN',
      retry: 'إعادة المحاولة',
      loading: 'جارٍ تحميل بيانات المتجر...',
      emptyTitle: 'لا توجد عناصر حالياً',
      emptyDescription: 'هذا القسم فارغ حالياً. أضف البيانات من لوحة تحكم Daher.Net وستظهر هنا مباشرة.',
      getQuote: 'اطلب عرض سعر',
      callNow: 'اتصل الآن',
      chatWhatsApp: 'واتساب',
      featured: 'مميز',
      inStock: 'متوفر',
      outOfStock: 'غير متوفر',
      stock: 'المخزون',
      sellPrice: 'سعر البيع',
      wholesalePrice: 'سعر الجملة',
      category: 'التصنيف',
      brand: 'العلامة',
      clearFilters: 'مسح الفلاتر',
      skipToContent: 'تخطي إلى المحتوى',
    },
    home: {
      badge: 'منصة متجر احترافية',
      title: 'حلول الشبكات والحماية والبرمجة من Daher.Net',
      subtitle:
        'متجر حديث مرتبط مباشرة مع الخادم حتى تبقى المنتجات والعروض والخدمات متزامنة وتحت إدارة احترافية.',
      primaryCta: 'استعرض المنتجات',
      secondaryCta: 'تواصل الآن',
      bannersTitle: 'أبرز الإعلانات',
      featuredProductsTitle: 'المنتجات المميزة',
      featuredProductsDescription: 'راوترات، مقويات، وملحقات شبكات جاهزة للمنازل والأعمال.',
      activeOffersTitle: 'العروض الفعالة',
      activeOffersDescription: 'العروض الزمنية التي تُنشر من لوحة التحكم تظهر هنا تلقائياً.',
      featuredServicesTitle: 'الخدمات البرمجية',
      featuredServicesDescription: 'خدمات برمجية عملية لدعم التشغيل وتوسيع الأعمال.',
      metricsProducts: 'منتجات منشورة',
      metricsOffers: 'عروض فعالة',
      metricsCategories: 'تصنيفات فعالة',
      metricsBrands: 'علامات فعالة',
    },
    products: {
      title: 'منتجات المتجر',
      description: 'تصفح منتجات الإنترنت والحماية المنشورة مع أسعار واضحة ومخزون مباشر من الخادم.',
      searchPlaceholder: 'ابحث ضمن المنتجات...',
      allCategories: 'كل التصنيفات',
      allBrands: 'كل العلامات',
    },
    offers: {
      title: 'العروض الحالية',
      description: 'عروض ضمن فترات زمنية فعالة وتحت إدارة كاملة من لوحة التحكم.',
      validUntil: 'صالح حتى',
      startsAt: 'يبدأ',
      linkedTo: 'مرتبط بـ',
    },
    services: {
      title: 'الخدمات البرمجية',
      description: 'خدمات البرمجة والأتمتة تُدار عبر نفس نظام المنتجات لسهولة التحكم.',
      searchPlaceholder: 'ابحث ضمن الخدمات...',
    },
    contact: {
      title: 'تواصل مع Daher.Net',
      description: 'تواصل معنا في أي وقت للأسعار أو الاستشارات أو طلبات التركيب.',
      locationLabel: 'الموقع',
      hoursLabel: 'الأوقات',
      whatsappLabel: 'واتساب',
      callLabel: 'اتصال',
      quickTitle: 'طرق سريعة للبدء',
      quickOne: 'أرسل اسم المنتج أو الخدمة على واتساب لتحصل على عرض سريع.',
      quickTwo: 'اتصل مباشرة للحالات المستعجلة أو طلبات التركيب.',
      quickThree: 'شارك المدينة والاحتياج لنرسل أفضل خيار بسرعة.',
    },
    footer: 'منصة متجر Daher.Net - حلول شبكات وحماية وبرمجة.',
  },
}

export function localizeText(value: LocalizedText, locale: Locale) {
  return locale === 'ar' ? value.ar : value.en
}

export function formatMoney(value: number, locale: Locale) {
  const lang = locale === 'ar' ? 'ar-SY' : 'en-US'
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })

  return locale === 'ar'
    ? `${formatter.format(Number(value || 0))} دولار`
    : `${formatter.format(Number(value || 0))} USD`
}

export function formatIsoDate(value: string, locale: Locale) {
  if (!value) {
    return locale === 'ar' ? 'غير محدد' : 'Not set'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  const lang = locale === 'ar' ? 'ar-SY' : 'en-US'
  return new Intl.DateTimeFormat(lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function formatResultsCount(locale: Locale, count: number) {
  if (locale === 'ar') {
    if (count === 0) return 'لا نتائج'
    if (count === 1) return 'نتيجة واحدة'
    if (count === 2) return 'نتيجتان'
    return `${count} نتائج`
  }

  return `${count} result${count === 1 ? '' : 's'}`
}

export function buildQuoteUrl(locale: Locale, itemName: string) {
  const text =
    locale === 'ar'
      ? `مرحباً Daher.Net، أريد عرض سعر لـ ${itemName}`
      : `Hello Daher.Net, I want a quote for ${itemName}`

  return `${whatsappBaseUrl}?text=${encodeURIComponent(text)}`
}
