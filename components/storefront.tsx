'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'

import type { CatalogItem, Locale, SiteConfig } from '@/types/store'

type StorefrontProps = {
  catalog: CatalogItem[]
  siteConfig: SiteConfig
}

type Dictionary = {
  nav: {
    home: string
    products: string
    services: string
    security: string
    contact: string
  }
  heroBadge: string
  heroTitle: string
  heroSubtitle: string
  heroPrimaryCta: string
  heroSecondaryCta: string
  productsKicker: string
  productsTitle: string
  productsDescription: string
  servicesKicker: string
  servicesTitle: string
  servicesDescription: string
  securityKicker: string
  securityTitle: string
  securityDescription: string
  cardFeatured: string
  cardProduct: string
  cardService: string
  cardPriceLabel: string
  cardQuoteButton: string
  contactKicker: string
  contactTitle: string
  contactDescription: string
  contactWhatsApp: string
  contactCall: string
  contactLocationLabel: string
  contactHoursLabel: string
  footerText: string
}

const copy: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      services: 'Services',
      security: 'Security',
      contact: 'Contact',
    },
    heroBadge: 'Trusted Tech Partner',
    heroTitle: 'Build Strong Connectivity, Security, and Software with',
    heroSubtitle:
      'Daher.Net delivers networking hardware, modern security systems, and practical programming services for homes and businesses.',
    heroPrimaryCta: 'Browse Products',
    heroSecondaryCta: 'Contact Daher.Net',
    productsKicker: 'Networking Products',
    productsTitle: 'Routers, Repeaters, and Smart Network Gear',
    productsDescription:
      'Reliable internet infrastructure options designed for home and business performance.',
    servicesKicker: 'Programming Services',
    servicesTitle: 'Build and Automate Your Digital Workflow',
    servicesDescription:
      'From websites to custom internal systems, we design and ship software solutions that fit your business.',
    securityKicker: 'Security Systems',
    securityTitle: 'Protect Homes and Businesses with Modern Surveillance',
    securityDescription:
      'Camera bundles, recording systems, and on-site setup services to keep your environment secure.',
    cardFeatured: 'Featured',
    cardProduct: 'Product',
    cardService: 'Service',
    cardPriceLabel: 'Price Range',
    cardQuoteButton: 'Get Quote',
    contactKicker: 'Contact Daher.Net',
    contactTitle: 'Fast Response Through WhatsApp or Direct Call',
    contactDescription:
      'Send your requirements and get a tailored recommendation quickly.',
    contactWhatsApp: 'Chat on WhatsApp',
    contactCall: 'Call Now',
    contactLocationLabel: 'Location',
    contactHoursLabel: 'Working Hours',
    footerText: 'Daher.Net. Networking, Security, and Programming Solutions.',
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      products: 'المنتجات',
      services: 'الخدمات',
      security: 'الأمن والحماية',
      contact: 'تواصل معنا',
    },
    heroBadge: 'شريك تقني موثوق',
    heroTitle: 'حلول قوية للشبكات والأمن والبرمجيات مع',
    heroSubtitle:
      'تقدم Daher.Net أجهزة الشبكات، وأنظمة حماية حديثة، وخدمات برمجية عملية للمنازل والأعمال.',
    heroPrimaryCta: 'تصفح المنتجات',
    heroSecondaryCta: 'تواصل مع Daher.Net',
    productsKicker: 'منتجات الشبكات',
    productsTitle: 'راوترات ومقويات وأجهزة شبكة ذكية',
    productsDescription:
      'خيارات بنية تحتية إنترنت موثوقة مصممة لأداء ممتاز في المنزل والعمل.',
    servicesKicker: 'الخدمات البرمجية',
    servicesTitle: 'طور أعمالك رقمياً مع حلول برمجية مخصصة',
    servicesDescription:
      'من تطوير المواقع إلى الأنظمة الداخلية المخصصة، نقوم ببناء حلول تناسب احتياجك.',
    securityKicker: 'أنظمة الحماية',
    securityTitle: 'حماية المنازل والمنشآت بأنظمة مراقبة حديثة',
    securityDescription:
      'باقات كاميرات، وأنظمة تسجيل، وخدمات تركيب ميدانية للحفاظ على أمان موقعك.',
    cardFeatured: 'مميز',
    cardProduct: 'منتج',
    cardService: 'خدمة',
    cardPriceLabel: 'نطاق السعر',
    cardQuoteButton: 'اطلب عرض سعر',
    contactKicker: 'تواصل مع Daher.Net',
    contactTitle: 'استجابة سريعة عبر واتساب أو الاتصال المباشر',
    contactDescription:
      'أرسل طلبك الآن للحصول على توصية مناسبة لاحتياجك بأسرع وقت.',
    contactWhatsApp: 'تواصل عبر واتساب',
    contactCall: 'اتصل الآن',
    contactLocationLabel: 'الموقع',
    contactHoursLabel: 'ساعات العمل',
    footerText: 'Daher.Net. حلول شبكات وحماية وخدمات برمجية.',
  },
}

type SectionHeadingProps = {
  kicker: string
  title: string
  description: string
}

function SectionHeading({ kicker, title, description }: SectionHeadingProps) {
  return (
    <div className="section-head reveal">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

type CatalogCardProps = {
  item: CatalogItem
  index: number
  lang: Locale
  content: Dictionary
  whatsappBase: string
}

function CatalogCard({
  item,
  index,
  lang,
  content,
  whatsappBase,
}: CatalogCardProps) {
  const localizedName = item.name[lang]
  const localizedDescription = item.description[lang]
  const localizedPriceRange = item.priceRange[lang]
  const itemKind = item.kind === 'service' ? content.cardService : content.cardProduct

  const quoteMessage =
    lang === 'ar'
      ? `مرحباً Daher.Net، أريد عرض سعر لـ ${localizedName}`
      : `Hello Daher.Net, I want a quote for ${localizedName}`

  const quoteUrl = `${whatsappBase}?text=${encodeURIComponent(quoteMessage)}`

  return (
    <article
      className={`store-card reveal ${item.featured ? 'featured' : ''}`}
      style={{ animationDelay: `${0.08 + index * 0.1}s` }}
    >
      <div className="card-top">
        <span className="card-type">{itemKind}</span>
        {item.featured ? <span className="card-featured">{content.cardFeatured}</span> : null}
      </div>
      <h3>{localizedName}</h3>
      <p>{localizedDescription}</p>
      <div className="card-meta">
        <span>{content.cardPriceLabel}</span>
        <strong>{localizedPriceRange}</strong>
      </div>
      <a
        className="card-quote-btn"
        href={quoteUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content.cardQuoteButton}
      </a>
    </article>
  )
}

type ContactPanelProps = {
  content: Dictionary
  lang: Locale
  siteConfig: SiteConfig
  whatsappBase: string
}

function ContactPanel({ content, lang, siteConfig, whatsappBase }: ContactPanelProps) {
  return (
    <section id="contact" className="content-section">
      <SectionHeading
        kicker={content.contactKicker}
        title={content.contactTitle}
        description={content.contactDescription}
      />

      <div className="contact-panel reveal">
        <div className="contact-actions">
          <a href={whatsappBase} target="_blank" rel="noopener noreferrer" className="primary-btn">
            {content.contactWhatsApp}
          </a>
          <a href={`tel:${siteConfig.contact.call}`} className="secondary-btn">
            {content.contactCall}
          </a>
        </div>

        <div className="contact-facts">
          <p>
            <span>{content.contactLocationLabel}</span>
            <strong>{siteConfig.location[lang]}</strong>
          </p>
          <p>
            <span>{content.contactHoursLabel}</span>
            <strong>{siteConfig.hours[lang]}</strong>
          </p>
          <p>
            <span>WhatsApp</span>
            <strong>{siteConfig.contact.whatsapp}</strong>
          </p>
          <p>
            <span>Call</span>
            <strong>{siteConfig.contact.call}</strong>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Storefront({ catalog, siteConfig }: StorefrontProps) {
  const [lang, setLang] = useState<Locale>('en')
  const content = copy[lang]
  const isArabic = lang === 'ar'

  const whatsappBase = useMemo(() => {
    const digitsOnly = siteConfig.contact.whatsapp.replace(/\D/g, '')
    return `https://wa.me/${digitsOnly}`
  }, [siteConfig.contact.whatsapp])

  const networkProducts = useMemo(
    () => catalog.filter((item) => item.category === 'network' && item.kind === 'product'),
    [catalog]
  )

  const programmingServices = useMemo(
    () => catalog.filter((item) => item.category === 'programming'),
    [catalog]
  )

  const securityItems = useMemo(
    () => catalog.filter((item) => item.category === 'security'),
    [catalog]
  )

  return (
    <main lang={lang} dir={isArabic ? 'rtl' : 'ltr'} className={`site-shell ${isArabic ? 'font-arabic' : ''}`}>
      <div className="background-orb orb-a" />
      <div className="background-orb orb-b" />
      <div className="background-orb orb-c" />

      <header className="top-nav">
        <div className="container nav-inner">
          <a href="#home" className="brand">
            <Image src={siteConfig.logoPath} alt={`${siteConfig.brandName} logo`} width={44} height={44} />
            <span>{siteConfig.brandName}</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#home">{content.nav.home}</a>
            <a href="#products">{content.nav.products}</a>
            <a href="#services">{content.nav.services}</a>
            <a href="#security">{content.nav.security}</a>
            <a href="#contact">{content.nav.contact}</a>
          </nav>

          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang((current) => (current === 'en' ? 'ar' : 'en'))}
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
        </div>
      </header>

      <section id="home" className="hero container">
        <div className="hero-copy reveal">
          <span className="hero-badge">{content.heroBadge}</span>
          <h1>
            {content.heroTitle} <em>{siteConfig.brandName}</em>
          </h1>
          <p>{content.heroSubtitle}</p>
          <div className="hero-actions">
            <a href="#products" className="primary-btn">
              {content.heroPrimaryCta}
            </a>
            <a href="#contact" className="secondary-btn">
              {content.heroSecondaryCta}
            </a>
          </div>
        </div>

        <div className="hero-brand-card reveal">
          <Image
            src={siteConfig.logoPath}
            alt={`${siteConfig.brandName} brand mark`}
            width={220}
            height={220}
            priority
          />
        </div>
      </section>

      <section id="products" className="content-section container">
        <SectionHeading
          kicker={content.productsKicker}
          title={content.productsTitle}
          description={content.productsDescription}
        />
        <div className="card-grid">
          {networkProducts.map((item, index) => (
            <CatalogCard
              key={item.id}
              item={item}
              index={index}
              lang={lang}
              content={content}
              whatsappBase={whatsappBase}
            />
          ))}
        </div>
      </section>

      <section id="services" className="content-section container">
        <SectionHeading
          kicker={content.servicesKicker}
          title={content.servicesTitle}
          description={content.servicesDescription}
        />
        <div className="card-grid">
          {programmingServices.map((item, index) => (
            <CatalogCard
              key={item.id}
              item={item}
              index={index}
              lang={lang}
              content={content}
              whatsappBase={whatsappBase}
            />
          ))}
        </div>
      </section>

      <section id="security" className="content-section container">
        <SectionHeading
          kicker={content.securityKicker}
          title={content.securityTitle}
          description={content.securityDescription}
        />
        <div className="card-grid">
          {securityItems.map((item, index) => (
            <CatalogCard
              key={item.id}
              item={item}
              index={index}
              lang={lang}
              content={content}
              whatsappBase={whatsappBase}
            />
          ))}
        </div>
      </section>

      <div className="container">
        <ContactPanel
          content={content}
          lang={lang}
          siteConfig={siteConfig}
          whatsappBase={whatsappBase}
        />
      </div>

      <footer className="site-footer">
        <p>{content.footerText}</p>
      </footer>
    </main>
  )
}
