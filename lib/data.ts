import catalogData from '@/data/catalog.json'
import siteConfigData from '@/data/site-config.json'
import type {
  CatalogCategory,
  CatalogItem,
  CatalogKind,
  LocalizedText,
  SiteConfig,
} from '@/types/store'

const CATEGORY_VALUES: CatalogCategory[] = ['network', 'security', 'programming']
const KIND_VALUES: CatalogKind[] = ['product', 'service']

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function assertString(value: unknown, fieldName: string): asserts value is string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Invalid ${fieldName}: expected a non-empty string`)
  }
}

function parseLocalizedText(value: unknown, fieldName: string): LocalizedText {
  if (!isObject(value)) {
    throw new Error(`Invalid ${fieldName}: expected object`)
  }

  const ar = value.ar
  const en = value.en

  assertString(ar, `${fieldName}.ar`)
  assertString(en, `${fieldName}.en`)

  return { ar, en }
}

function parseCatalogItem(value: unknown, index: number): CatalogItem {
  if (!isObject(value)) {
    throw new Error(`Invalid catalog[${index}]: expected object`)
  }

  const id = value.id
  const category = value.category
  const kind = value.kind
  const featured = value.featured

  assertString(id, `catalog[${index}].id`)

  if (!CATEGORY_VALUES.includes(category as CatalogCategory)) {
    throw new Error(`Invalid catalog[${index}].category`)
  }

  if (!KIND_VALUES.includes(kind as CatalogKind)) {
    throw new Error(`Invalid catalog[${index}].kind`)
  }

  if (typeof featured !== 'boolean') {
    throw new Error(`Invalid catalog[${index}].featured`)
  }

  const parsedCategory = category as CatalogCategory
  const parsedKind = kind as CatalogKind

  return {
    id,
    category: parsedCategory,
    kind: parsedKind,
    name: parseLocalizedText(value.name, `catalog[${index}].name`),
    description: parseLocalizedText(value.description, `catalog[${index}].description`),
    priceRange: parseLocalizedText(value.priceRange, `catalog[${index}].priceRange`),
    featured,
  }
}

function parseCatalog(value: unknown): CatalogItem[] {
  if (!Array.isArray(value)) {
    throw new Error('Invalid catalog data: expected array')
  }

  return value.map((item, index) => parseCatalogItem(item, index))
}

function parseSiteConfig(value: unknown): SiteConfig {
  if (!isObject(value)) {
    throw new Error('Invalid site config: expected object')
  }

  const brandName = value.brandName
  const logoPath = value.logoPath
  const contact = value.contact

  assertString(brandName, 'siteConfig.brandName')
  assertString(logoPath, 'siteConfig.logoPath')

  if (!isObject(contact)) {
    throw new Error('Invalid siteConfig.contact: expected object')
  }

  const whatsapp = contact.whatsapp
  const call = contact.call

  assertString(whatsapp, 'siteConfig.contact.whatsapp')
  assertString(call, 'siteConfig.contact.call')

  return {
    brandName,
    location: parseLocalizedText(value.location, 'siteConfig.location'),
    hours: parseLocalizedText(value.hours, 'siteConfig.hours'),
    contact: { whatsapp, call },
    logoPath,
  }
}

export const catalog = parseCatalog(catalogData)
export const siteConfig = parseSiteConfig(siteConfigData)
