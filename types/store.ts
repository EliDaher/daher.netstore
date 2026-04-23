export type Locale = 'en' | 'ar'

export type LocalizedText = {
  ar: string
  en: string
}

export type CatalogCategory = 'network' | 'security' | 'programming'

export type CatalogKind = 'product' | 'service'

export interface CatalogItem {
  id: string
  category: CatalogCategory
  kind: CatalogKind
  name: LocalizedText
  description: LocalizedText
  priceRange: LocalizedText
  featured: boolean
}

export interface SiteConfig {
  brandName: string
  location: LocalizedText
  hours: LocalizedText
  contact: {
    whatsapp: string
    call: string
  }
  logoPath: string
}

export type StoreProductType = 'product' | 'service'

export interface StoreProduct {
  id: string
  name: LocalizedText
  description: LocalizedText
  type: StoreProductType
  imageUrl: string
  priceSell: number
  priceCost: number
  priceWholesale: number
  stock: number
  categoryId: string
  brandId: string
  isPublished: boolean
  isFeatured: boolean
  createdAt: string
  updatedAt: string
}

export interface StoreOffer {
  id: string
  title: LocalizedText
  description: LocalizedText
  imageUrl: string
  startsAt: string
  endsAt: string
  isActive: boolean
  productId: string
  categoryId: string
  createdAt: string
  updatedAt: string
}

export interface StoreCategory {
  id: string
  label: LocalizedText
  sortOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface StoreBrand {
  id: string
  name: string
  logoUrl: string
  sortOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface StoreBanner {
  id: string
  title: LocalizedText
  subtitle: LocalizedText
  imageUrl: string
  linkUrl: string
  sortOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface StoreApiEnvelope<T> {
  success: boolean
  message: string
  data: T
}

export interface StoreHomePayload {
  products: StoreProduct[]
  offers: StoreOffer[]
  categories: StoreCategory[]
  brands: StoreBrand[]
  banners: StoreBanner[]
}