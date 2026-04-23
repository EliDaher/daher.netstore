'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
  buildQuoteUrl,
  copy,
  formatIsoDate,
  formatMoney,
  localizeText,
  navItems,
  siteConfig,
  whatsappBaseUrl,
} from '@/lib/store-content'
import type { StoreOffer, StoreProduct } from '@/types/store'

import { useLanguage } from './language-provider'

type StoreShellProps = {
  children: React.ReactNode
}

type PageHeroProps = {
  badge: string
  title: string
  description: string
  primaryHref: string
  primaryLabel: string
  secondaryHref: string
  secondaryLabel: string
}

type SectionHeadingProps = {
  title: string
  description: string
  kicker?: string
}

type ProductCardProps = {
  product: StoreProduct
  categoryLabel?: string
  brandLabel?: string
}

type OfferCardProps = {
  offer: StoreOffer
  linkedLabel?: string
}

type HeroActionLinkProps = {
  href: string
  label: string
  className: string
}

function isPathActive(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname.startsWith(href)
}

function HeroActionLink({ href, label, className }: HeroActionLinkProps) {
  const isExternal =
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('tel:') ||
    href.startsWith('mailto:')

  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {label}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  )
}

export function StoreShell({ children }: StoreShellProps) {
  const pathname = usePathname()
  const { locale, isArabic, toggleLocale } = useLanguage()
  const content = copy[locale]

  return (
    <main
      lang={locale}
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`site-shell store-platform ${isArabic ? 'font-arabic' : ''}`}
    >
      <a href="#main-content" className="skip-link">
        {content.common.skipToContent}
      </a>

      <div className="background-orb orb-a" />
      <div className="background-orb orb-b" />
      <div className="background-orb orb-c" />

      <header className="top-nav">
        <div className="container nav-inner">
          <Link href="/" className="brand">
            <Image
              src={siteConfig.logoPath}
              alt={`${siteConfig.brandName} logo`}
              width={40}
              height={40}
              priority
            />
            <span>{siteConfig.brandName}</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isPathActive(pathname, item.href)

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'active' : ''}
                >
                  {content.nav[item.key]}
                </Link>
              )
            })}
          </nav>

          <div className="nav-actions">
            <a href={`tel:${siteConfig.contact.call}`} className="secondary-btn compact-btn">
              {content.common.callNow}
            </a>
            <button type="button" className="lang-toggle" onClick={toggleLocale}>
              {content.common.languageSwitch}
            </button>
          </div>
        </div>
      </header>

      <div id="main-content" className="container page-main">
        {children}
      </div>

      <footer className="site-footer">
        <p>{content.footer}</p>
      </footer>

      <div className="quick-contact-dock" aria-label="Quick contact">
        <a
          href={whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn dock-whatsapp"
        >
          {content.common.chatWhatsApp}
        </a>
        <a href={`tel:${siteConfig.contact.call}`} className="dock-btn dock-call">
          {content.common.callNow}
        </a>
      </div>
    </main>
  )
}

export function PageHero({
  badge,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: PageHeroProps) {
  return (
    <section className="page-hero reveal">
      <span className="hero-badge">{badge}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="hero-actions">
        <HeroActionLink href={primaryHref} label={primaryLabel} className="primary-btn" />
        <HeroActionLink href={secondaryHref} label={secondaryLabel} className="secondary-btn" />
      </div>
    </section>
  )
}

export function SectionHeading({ title, description, kicker }: SectionHeadingProps) {
  return (
    <div className="section-head reveal">
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

export function LoadingState() {
  const { locale } = useLanguage()
  const content = copy[locale]

  return <div className="state-panel">{content.common.loading}</div>
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { locale } = useLanguage()
  const content = copy[locale]

  return (
    <div className="state-panel error-state">
      <p>{message}</p>
      <button type="button" className="secondary-btn" onClick={onRetry}>
        {content.common.retry}
      </button>
    </div>
  )
}

export function EmptyState() {
  const { locale } = useLanguage()
  const content = copy[locale]

  return (
    <div className="state-panel">
      <h3>{content.common.emptyTitle}</h3>
      <p>{content.common.emptyDescription}</p>
    </div>
  )
}

export function ProductCard({ product, categoryLabel, brandLabel }: ProductCardProps) {
  const { locale } = useLanguage()
  const content = copy[locale]

  const title = localizeText(product.name, locale)
  const description = localizeText(product.description, locale)
  const quoteUrl = buildQuoteUrl(locale, title)

  return (
    <article className={`store-card reveal ${product.isFeatured ? 'featured' : ''}`}>
      <div className="card-top">
        <span className="card-type">{product.type === 'service' ? content.nav.services : content.nav.products}</span>
        {product.isFeatured ? <span className="card-featured">{content.common.featured}</span> : null}
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="price-grid">
        <p>
          <span>{content.common.sellPrice}</span>
          <strong className="ltr-inline">{formatMoney(product.priceSell, locale)}</strong>
        </p>
        <p>
          <span>{content.common.wholesalePrice}</span>
          <strong className="ltr-inline">{formatMoney(product.priceWholesale, locale)}</strong>
        </p>
      </div>

      <div className="card-meta-list">
        {categoryLabel ? (
          <p>
            <span>{content.common.category}</span>
            <strong>{categoryLabel}</strong>
          </p>
        ) : null}
        {brandLabel ? (
          <p>
            <span>{content.common.brand}</span>
            <strong>{brandLabel}</strong>
          </p>
        ) : null}
        {product.type === 'product' ? (
          <p>
            <span>{content.common.stock}</span>
            <strong>{product.stock > 0 ? `${content.common.inStock} (${product.stock})` : content.common.outOfStock}</strong>
          </p>
        ) : null}
      </div>

      <div className="card-actions">
        <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="card-quote-btn">
          {content.common.getQuote}
        </a>
      </div>
    </article>
  )
}

export function OfferCard({ offer, linkedLabel }: OfferCardProps) {
  const { locale } = useLanguage()
  const content = copy[locale]

  const title = localizeText(offer.title, locale)
  const description = localizeText(offer.description, locale)

  return (
    <article className="store-card offer-card reveal">
      {offer.imageUrl ? <img src={offer.imageUrl} alt={title} className="offer-image" loading="lazy" /> : null}

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="card-meta-list">
        {offer.startsAt ? (
          <p>
            <span>{content.offers.startsAt}</span>
            <strong>{formatIsoDate(offer.startsAt, locale)}</strong>
          </p>
        ) : null}
        {offer.endsAt ? (
          <p>
            <span>{content.offers.validUntil}</span>
            <strong>{formatIsoDate(offer.endsAt, locale)}</strong>
          </p>
        ) : null}
        {linkedLabel ? (
          <p>
            <span>{content.offers.linkedTo}</span>
            <strong>{linkedLabel}</strong>
          </p>
        ) : null}
      </div>
    </article>
  )
}

export function ContactPanel() {
  const { locale } = useLanguage()
  const content = copy[locale]

  return (
    <section className="contact-panel reveal">
      <div className="contact-head">
        <h2>{content.contact.title}</h2>
        <p>{content.contact.description}</p>
      </div>

      <div className="contact-actions">
        <a href={whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="primary-btn">
          {content.common.chatWhatsApp}
        </a>
        <a href={`tel:${siteConfig.contact.call}`} className="secondary-btn">
          {content.common.callNow}
        </a>
      </div>

      <div className="contact-facts">
        <p>
          <span>{content.contact.locationLabel}</span>
          <strong>{localizeText(siteConfig.location, locale)}</strong>
        </p>
        <p>
          <span>{content.contact.hoursLabel}</span>
          <strong>{localizeText(siteConfig.hours, locale)}</strong>
        </p>
        <p>
          <span>{content.contact.whatsappLabel}</span>
          <strong className="ltr-inline">{siteConfig.contact.whatsapp}</strong>
        </p>
        <p>
          <span>{content.contact.callLabel}</span>
          <strong className="ltr-inline">{siteConfig.contact.call}</strong>
        </p>
      </div>
    </section>
  )
}

export function MetricsGrid({
  items,
}: {
  items: Array<{ key: string; label: string; value: number }>
}) {
  return (
    <section className="metrics-grid">
      {items.map((item) => (
        <article key={item.key} className="metric-card reveal">
          <p>{item.label}</p>
          <strong>{item.value}</strong>
        </article>
      ))}
    </section>
  )
}
