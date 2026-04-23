'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'

import { copy, formatResultsCount, localizeText, siteConfig, whatsappBaseUrl } from '@/lib/store-content'
import {
  fetchBanners,
  fetchBrands,
  fetchCategories,
  fetchOffers,
  fetchProducts,
  fetchStoreHomePayload,
} from '@/lib/store-api'
import type {
  StoreBanner,
  StoreBrand,
  StoreCategory,
  StoreHomePayload,
  StoreOffer,
  StoreProduct,
} from '@/types/store'

import { useLanguage } from './language-provider'
import {
  ContactPanel,
  EmptyState,
  ErrorState,
  LoadingState,
  MetricsGrid,
  OfferCard,
  PageHero,
  ProductCard,
  SectionHeading,
  StoreShell,
} from './site-shell'

type AsyncState<T> = {
  data: T
  loading: boolean
  error: string | null
  reload: () => Promise<void>
}

function useAsyncData<T>(loader: () => Promise<T>, initialValue: T): AsyncState<T> {
  const [data, setData] = useState<T>(initialValue)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const next = await loader()
      setData(next)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [loader])

  useEffect(() => {
    void reload()
  }, [reload])

  return { data, loading, error, reload }
}

type HomeCardsProps = {
  products: StoreProduct[]
  categories: StoreCategory[]
  brands: StoreBrand[]
}

function ProductCardsSection({ products, categories, brands }: HomeCardsProps) {
  const { locale } = useLanguage()

  const categoryById = useMemo(() => {
    const map = new Map<string, StoreCategory>()
    for (const category of categories) {
      map.set(category.id, category)
    }
    return map
  }, [categories])

  const brandById = useMemo(() => {
    const map = new Map<string, StoreBrand>()
    for (const brand of brands) {
      map.set(brand.id, brand)
    }
    return map
  }, [brands])

  return (
    <div className="card-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          categoryLabel={
            product.categoryId ? localizeText(categoryById.get(product.categoryId)?.label || { ar: '', en: '' }, locale) : ''
          }
          brandLabel={product.brandId ? brandById.get(product.brandId)?.name || '' : ''}
        />
      ))}
    </div>
  )
}

function BannerSection({ banners }: { banners: StoreBanner[] }) {
  const { locale } = useLanguage()

  return (
    <div className="banner-grid">
      {banners.map((banner) => {
        const title = localizeText(banner.title, locale)
        const subtitle = localizeText(banner.subtitle, locale)

        if (!banner.linkUrl) {
          return (
            <article key={banner.id} className="banner-card reveal">
              {banner.imageUrl ? <img src={banner.imageUrl} alt={title} loading="lazy" /> : null}
              <div className="banner-content">
                <h3>{title}</h3>
                {subtitle ? <p>{subtitle}</p> : null}
              </div>
            </article>
          )
        }

        return (
          <a key={banner.id} href={banner.linkUrl} target="_blank" rel="noopener noreferrer" className="banner-link">
            <article className="banner-card reveal">
              {banner.imageUrl ? <img src={banner.imageUrl} alt={title} loading="lazy" /> : null}
              <div className="banner-content">
                <h3>{title}</h3>
                {subtitle ? <p>{subtitle}</p> : null}
              </div>
            </article>
          </a>
        )
      })}
    </div>
  )
}

export function StoreHomePage() {
  const { locale } = useLanguage()
  const content = copy[locale]

  const initialHomePayload: StoreHomePayload = {
    products: [],
    offers: [],
    categories: [],
    brands: [],
    banners: [],
  }

  const loader = useCallback(() => fetchStoreHomePayload(), [])
  const { data, loading, error, reload } = useAsyncData<StoreHomePayload>(loader, initialHomePayload)

  const featuredProducts = useMemo(() => {
    const list = data.products.filter((item) => item.type === 'product' && item.isPublished)
    const featured = list.filter((item) => item.isFeatured)
    return (featured.length > 0 ? featured : list).slice(0, 6)
  }, [data.products])

  const featuredServices = useMemo(() => {
    const list = data.products.filter((item) => item.type === 'service' && item.isPublished)
    const featured = list.filter((item) => item.isFeatured)
    return (featured.length > 0 ? featured : list).slice(0, 4)
  }, [data.products])

  const metrics = useMemo(
    () => [
      {
        key: 'products' as const,
        label: content.home.metricsProducts,
        value: data.products.filter((item) => item.isPublished && item.type === 'product').length,
      },
      {
        key: 'offers' as const,
        label: content.home.metricsOffers,
        value: data.offers.length,
      },
      {
        key: 'categories',
        label: content.home.metricsCategories,
        value: data.categories.length,
      },
      {
        key: 'brands',
        label: content.home.metricsBrands,
        value: data.brands.length,
      },
    ],
    [content.home.metricsBrands, content.home.metricsCategories, content.home.metricsOffers, content.home.metricsProducts, data.brands.length, data.categories.length, data.offers.length, data.products],
  )

  return (
    <StoreShell>
      <PageHero
        badge={content.home.badge}
        title={content.home.title}
        description={content.home.subtitle}
        primaryHref="/products"
        primaryLabel={content.home.primaryCta}
        secondaryHref="/contact"
        secondaryLabel={content.home.secondaryCta}
      />

      <MetricsGrid items={metrics} />

      <section className="content-section">
        <SectionHeading
          title={content.home.bannersTitle}
          description={content.home.activeOffersDescription}
        />
        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && data.banners.length === 0 ? <EmptyState /> : null}
        {!loading && !error && data.banners.length > 0 ? <BannerSection banners={data.banners} /> : null}
      </section>

      <section className="content-section">
        <SectionHeading
          title={content.home.featuredProductsTitle}
          description={content.home.featuredProductsDescription}
        />
        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && featuredProducts.length === 0 ? <EmptyState /> : null}
        {!loading && !error && featuredProducts.length > 0 ? (
          <ProductCardsSection
            products={featuredProducts}
            categories={data.categories}
            brands={data.brands}
          />
        ) : null}
      </section>

      <section className="content-section">
        <SectionHeading title={content.home.activeOffersTitle} description={content.home.activeOffersDescription} />
        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && data.offers.length === 0 ? <EmptyState /> : null}
        {!loading && !error && data.offers.length > 0 ? (
          <div className="card-grid">
            {data.offers.slice(0, 4).map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        ) : null}
      </section>

      <section className="content-section">
        <SectionHeading
          title={content.home.featuredServicesTitle}
          description={content.home.featuredServicesDescription}
        />
        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && featuredServices.length === 0 ? <EmptyState /> : null}
        {!loading && !error && featuredServices.length > 0 ? (
          <ProductCardsSection
            products={featuredServices}
            categories={data.categories}
            brands={data.brands}
          />
        ) : null}
      </section>

      <ContactPanel />
    </StoreShell>
  )
}

export function StoreProductsPage() {
  const { locale } = useLanguage()
  const content = copy[locale]

  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [brandId, setBrandId] = useState('')

  const loader = useCallback(async () => {
    const [products, categories, brands] = await Promise.all([
      fetchProducts({ isPublished: true, type: 'product' }),
      fetchCategories({ isActive: true }),
      fetchBrands({ isActive: true }),
    ])

    return {
      products,
      categories,
      brands,
    }
  }, [])

  const { data, loading, error, reload } = useAsyncData(loader, {
    products: [] as StoreProduct[],
    categories: [] as StoreCategory[],
    brands: [] as StoreBrand[],
  })

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()

    return data.products
      .filter((product) => product.type === 'product' && product.isPublished)
      .filter((product) => {
        if (categoryId && product.categoryId !== categoryId) {
          return false
        }

        if (brandId && product.brandId !== brandId) {
          return false
        }

        if (!term) {
          return true
        }

        const text = `${product.name.ar} ${product.name.en} ${product.description.ar} ${product.description.en}`.toLowerCase()
        return text.includes(term)
      })
  }, [brandId, categoryId, data.products, search])

  const categoryMap = useMemo(() => {
    const map = new Map<string, StoreCategory>()
    for (const category of data.categories) {
      map.set(category.id, category)
    }
    return map
  }, [data.categories])

  const brandMap = useMemo(() => {
    const map = new Map<string, StoreBrand>()
    for (const brand of data.brands) {
      map.set(brand.id, brand)
    }
    return map
  }, [data.brands])

  return (
    <StoreShell>
      <PageHero
        badge={content.nav.products}
        title={content.products.title}
        description={content.products.description}
        primaryHref="/offers"
        primaryLabel={content.nav.offers}
        secondaryHref="/contact"
        secondaryLabel={content.common.getQuote}
      />

      <section className="content-section">
        <div className="filters-row reveal">
          <input
            className="text-input"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={content.products.searchPlaceholder}
          />

          <select className="select-input" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="">{content.products.allCategories}</option>
            {data.categories.map((category) => (
              <option key={category.id} value={category.id}>
                {localizeText(category.label, locale)}
              </option>
            ))}
          </select>

          <select className="select-input" value={brandId} onChange={(event) => setBrandId(event.target.value)}>
            <option value="">{content.products.allBrands}</option>
            {data.brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setSearch('')
              setCategoryId('')
              setBrandId('')
            }}
          >
            {content.common.clearFilters}
          </button>
        </div>

        {!loading && !error ? (
          <p className="results-meta">{formatResultsCount(locale, filteredProducts.length)}</p>
        ) : null}

        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && filteredProducts.length === 0 ? <EmptyState /> : null}

        {!loading && !error && filteredProducts.length > 0 ? (
          <div className="card-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={
                  product.categoryId
                    ? localizeText(categoryMap.get(product.categoryId)?.label || { ar: '', en: '' }, locale)
                    : ''
                }
                brandLabel={product.brandId ? brandMap.get(product.brandId)?.name || '' : ''}
              />
            ))}
          </div>
        ) : null}
      </section>

      <ContactPanel />
    </StoreShell>
  )
}

export function StoreOffersPage() {
  const { locale } = useLanguage()
  const content = copy[locale]

  const loader = useCallback(async () => {
    const [offers, products, categories] = await Promise.all([
      fetchOffers({ isActive: true, validNow: true }),
      fetchProducts({ isPublished: true }),
      fetchCategories({ isActive: true }),
    ])

    return {
      offers,
      products,
      categories,
    }
  }, [])

  const { data, loading, error, reload } = useAsyncData(loader, {
    offers: [] as StoreOffer[],
    products: [] as StoreProduct[],
    categories: [] as StoreCategory[],
  })

  const productMap = useMemo(() => {
    const map = new Map<string, StoreProduct>()
    for (const product of data.products) {
      map.set(product.id, product)
    }
    return map
  }, [data.products])

  const categoryMap = useMemo(() => {
    const map = new Map<string, StoreCategory>()
    for (const category of data.categories) {
      map.set(category.id, category)
    }
    return map
  }, [data.categories])

  return (
    <StoreShell>
      <PageHero
        badge={content.nav.offers}
        title={content.offers.title}
        description={content.offers.description}
        primaryHref="/products"
        primaryLabel={content.nav.products}
        secondaryHref="/contact"
        secondaryLabel={content.common.getQuote}
      />

      <section className="content-section">
        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && data.offers.length === 0 ? <EmptyState /> : null}

        {!loading && !error && data.offers.length > 0 ? (
          <div className="card-grid">
            {data.offers.map((offer) => {
              let linkedLabel = ''

              if (offer.productId && productMap.has(offer.productId)) {
                linkedLabel = localizeText(productMap.get(offer.productId)!.name, locale)
              } else if (offer.categoryId && categoryMap.has(offer.categoryId)) {
                linkedLabel = localizeText(categoryMap.get(offer.categoryId)!.label, locale)
              }

              return <OfferCard key={offer.id} offer={offer} linkedLabel={linkedLabel} />
            })}
          </div>
        ) : null}
      </section>

      <ContactPanel />
    </StoreShell>
  )
}

export function StoreServicesPage() {
  const { locale } = useLanguage()
  const content = copy[locale]
  const [search, setSearch] = useState('')

  const loader = useCallback(async () => {
    const [products, categories, brands] = await Promise.all([
      fetchProducts({ isPublished: true, type: 'service' }),
      fetchCategories({ isActive: true }),
      fetchBrands({ isActive: true }),
    ])

    return {
      services: products,
      categories,
      brands,
    }
  }, [])

  const { data, loading, error, reload } = useAsyncData(loader, {
    services: [] as StoreProduct[],
    categories: [] as StoreCategory[],
    brands: [] as StoreBrand[],
  })

  const filteredServices = useMemo(() => {
    const term = search.trim().toLowerCase()

    return data.services
      .filter((item) => item.type === 'service' && item.isPublished)
      .filter((service) => {
        if (!term) {
          return true
        }

        const text = `${service.name.ar} ${service.name.en} ${service.description.ar} ${service.description.en}`.toLowerCase()
        return text.includes(term)
      })
  }, [data.services, search])

  const categoryMap = useMemo(() => {
    const map = new Map<string, StoreCategory>()
    for (const category of data.categories) {
      map.set(category.id, category)
    }
    return map
  }, [data.categories])

  const brandMap = useMemo(() => {
    const map = new Map<string, StoreBrand>()
    for (const brand of data.brands) {
      map.set(brand.id, brand)
    }
    return map
  }, [data.brands])

  return (
    <StoreShell>
      <PageHero
        badge={content.nav.services}
        title={content.services.title}
        description={content.services.description}
        primaryHref="/contact"
        primaryLabel={content.common.getQuote}
        secondaryHref="/products"
        secondaryLabel={content.nav.products}
      />

      <section className="content-section">
        <div className="filters-row reveal single-filter">
          <input
            className="text-input"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={content.services.searchPlaceholder}
          />
        </div>

        {!loading && !error ? (
          <p className="results-meta">{formatResultsCount(locale, filteredServices.length)}</p>
        ) : null}

        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
        {!loading && !error && filteredServices.length === 0 ? <EmptyState /> : null}

        {!loading && !error && filteredServices.length > 0 ? (
          <div className="card-grid">
            {filteredServices.map((service) => (
              <ProductCard
                key={service.id}
                product={service}
                categoryLabel={
                  service.categoryId
                    ? localizeText(categoryMap.get(service.categoryId)?.label || { ar: '', en: '' }, locale)
                    : ''
                }
                brandLabel={service.brandId ? brandMap.get(service.brandId)?.name || '' : ''}
              />
            ))}
          </div>
        ) : null}
      </section>

      <ContactPanel />
    </StoreShell>
  )
}

export function StoreContactPage() {
  const { locale } = useLanguage()
  const content = copy[locale]

  const loader = useCallback(async () => {
    const [products, offers, banners] = await Promise.all([
      fetchProducts({ isPublished: true }),
      fetchOffers({ isActive: true, validNow: true }),
      fetchBanners({ isActive: true }),
    ])

    return {
      products,
      offers,
      banners,
    }
  }, [])

  const { data, loading, error, reload } = useAsyncData(loader, {
    products: [] as StoreProduct[],
    offers: [] as StoreOffer[],
    banners: [] as StoreBanner[],
  })

  return (
    <StoreShell>
      <PageHero
        badge={content.nav.contact}
        title={content.contact.title}
        description={content.contact.description}
        primaryHref={whatsappBaseUrl}
        primaryLabel={content.common.chatWhatsApp}
        secondaryHref={`tel:${siteConfig.contact.call}`}
        secondaryLabel={content.common.callNow}
      />

      <section className="content-section">
        <SectionHeading title={content.contact.quickTitle} description={content.contact.description} />

        <div className="contact-steps reveal">
          <article>
            <span>01</span>
            <p>{content.contact.quickOne}</p>
          </article>
          <article>
            <span>02</span>
            <p>{content.contact.quickTwo}</p>
          </article>
          <article>
            <span>03</span>
            <p>{content.contact.quickThree}</p>
          </article>
        </div>

        <div className="metrics-grid compact-metrics">
          <article className="metric-card reveal">
            <p>{content.home.metricsProducts}</p>
            <strong>{data.products.length}</strong>
          </article>
          <article className="metric-card reveal">
            <p>{content.home.metricsOffers}</p>
            <strong>{data.offers.length}</strong>
          </article>
          <article className="metric-card reveal">
            <p>{content.home.bannersTitle}</p>
            <strong>{data.banners.length}</strong>
          </article>
        </div>

        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} onRetry={reload} /> : null}
      </section>

      <ContactPanel />
    </StoreShell>
  )
}
