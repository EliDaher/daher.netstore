import type {
  StoreApiEnvelope,
  StoreBanner,
  StoreBrand,
  StoreCategory,
  StoreHomePayload,
  StoreOffer,
  StoreProduct,
  StoreProductType,
} from '@/types/store'

type QueryValue = string | number | boolean | undefined

type ProductFilters = {
  search?: string
  type?: StoreProductType
  categoryId?: string
  brandId?: string
  isPublished?: boolean
  inStock?: boolean
}

type OfferFilters = {
  isActive?: boolean
  validNow?: boolean
  productId?: string
  categoryId?: string
  search?: string
}

type CommonFilters = {
  isActive?: boolean
  search?: string
}

const DEFAULT_ORIGIN = 'https://daherserver-zgmy.onrender.com'

function normalizeStoreApiBase(input: string) {
  const trimmed = input.replace(/\/+$/, '')

  if (trimmed.endsWith('/api/store')) {
    return trimmed
  }

  if (trimmed.endsWith('/api')) {
    return `${trimmed}/store`
  }

  return `${trimmed}/api/store`
}

function getStoreApiBase() {
  const fromEnv = process.env.NEXT_PUBLIC_STORE_API_BASE_URL?.trim()
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL?.trim()

  if (fromEnv) {
    return normalizeStoreApiBase(fromEnv)
  }

  if (apiBase) {
    return normalizeStoreApiBase(apiBase)
  }

  return normalizeStoreApiBase(DEFAULT_ORIGIN)
}

function toQueryString(query: Record<string, QueryValue>) {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') {
      continue
    }

    params.set(key, String(value))
  }

  const encoded = params.toString()
  return encoded ? `?${encoded}` : ''
}

async function fetchStoreData<T>(
  path: string,
  query: Record<string, QueryValue> = {},
): Promise<T> {
  const base = getStoreApiBase()
  const url = `${base}${path}${toQueryString(query)}`

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    cache: 'no-store',
  })

  let payload: StoreApiEnvelope<T>

  try {
    payload = (await response.json()) as StoreApiEnvelope<T>
  } catch {
    throw new Error('Invalid server response')
  }

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || `Store API request failed (${response.status})`)
  }

  return payload.data
}

function asArray<T>(value: unknown) {
  return Array.isArray(value) ? (value as T[]) : []
}

export async function fetchProducts(filters: ProductFilters = {}) {
  const data = await fetchStoreData<unknown>('/products', filters)
  return asArray<StoreProduct>(data)
}

export async function fetchOffers(filters: OfferFilters = {}) {
  const data = await fetchStoreData<unknown>('/offers', filters)
  return asArray<StoreOffer>(data)
}

export async function fetchCategories(filters: CommonFilters = {}) {
  const data = await fetchStoreData<unknown>('/categories', filters)
  return asArray<StoreCategory>(data)
}

export async function fetchBrands(filters: CommonFilters = {}) {
  const data = await fetchStoreData<unknown>('/brands', filters)
  return asArray<StoreBrand>(data)
}

export async function fetchBanners(filters: CommonFilters = {}) {
  const data = await fetchStoreData<unknown>('/banners', filters)
  return asArray<StoreBanner>(data)
}

export async function fetchStoreHomePayload(): Promise<StoreHomePayload> {
  const [products, offers, categories, brands, banners] = await Promise.all([
    fetchProducts({ isPublished: true }),
    fetchOffers({ isActive: true, validNow: true }),
    fetchCategories({ isActive: true }),
    fetchBrands({ isActive: true }),
    fetchBanners({ isActive: true }),
  ])

  return {
    products,
    offers,
    categories,
    brands,
    banners,
  }
}
