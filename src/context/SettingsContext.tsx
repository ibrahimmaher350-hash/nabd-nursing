'use client'
/**
 * context/SettingsContext.tsx — نبض للتمريض المنزلي
 * موفر إعدادات ثابت (Static) — كل الحقائق من src/data/siteConfig.ts فقط.
 * لا قاعدة بيانات ولا API ولا PIN ولا تعديل من الواجهة:
 * المصدر الوحيد للحقيقة هو siteConfig، حتى لا تتضارب الأرقام والمواعيد والتغطية.
 */

import React, { createContext, useCallback, useContext } from 'react'
import { siteConfig } from '@/data/siteConfig'

export interface ServiceOverride {
  price?: string
  priceNote?: string
  active?: boolean
  bookingEnabled?: boolean
  badge?: string
}

export interface SupplyOverride {
  price?: string
  oldPrice?: string
  priceNumber?: number
  badge?: string
  inStock?: boolean
  giftStrips?: string
  warranty?: string
  customTitle?: string
}

export interface CustomProduct {
  id: string
  name: string
  category: string
  categoryName: string
  price: string
  oldPrice?: string
  badge?: string
  image: string
  shortDesc: string
  inStock: boolean
}

export interface SiteSettings {
  businessName: string
  tagline: string
  phone: string
  whatsapp: string
  telegramUrl?: string
  facebookUrl: string
  facebookProfileUrl?: string
  facebookGroupUrl: string
  bloggerUrl: string
  googleBusinessUrl: string
  googleReviewsUrl?: string
  cezmaStoreUrl?: string
  serviceAreas: string
  bookingEnabled: boolean
  maintenanceMode: boolean
  pricingNote: string
  announcement?: string
  announcementActive?: boolean
  servicesOverrides?: Record<string, ServiceOverride>
  suppliesOverrides?: Record<string, SupplyOverride>
  customProducts?: CustomProduct[]
  updatedAt?: string
}

const staticSettings: SiteSettings = {
  businessName: siteConfig.brand.name,
  tagline: siteConfig.brand.tagline,
  phone: siteConfig.contact.phone,
  whatsapp: siteConfig.contact.whatsapp,
  telegramUrl: siteConfig.contact.telegram,
  facebookUrl: siteConfig.social.facebook,
  facebookProfileUrl: siteConfig.social.facebookProfile,
  facebookGroupUrl: siteConfig.social.facebookGroup,
  bloggerUrl: siteConfig.social.blogger,
  googleBusinessUrl: siteConfig.social.googleBusiness,
  googleReviewsUrl: siteConfig.social.googleReviews,
  cezmaStoreUrl: siteConfig.social.cezmaStore,
  serviceAreas: siteConfig.location.serviceAreas.join('، '),
  bookingEnabled: true,
  maintenanceMode: false,
  pricingNote: siteConfig.booking.pricingNote,
  announcement: '',
  announcementActive: false,
  servicesOverrides: {},
  suppliesOverrides: {},
  customProducts: [],
}

interface SettingsContextType {
  settings: SiteSettings
  loading: boolean
  getWhatsAppUrl: (serviceName?: string) => string
  /** يبني لينك واتساب من نص رسالة جاهز */
  buildWhatsAppUrl: (message: string) => string
  getCallUrl: () => string
  getServicePrice: (serviceId: string, defaultPrice?: string) => string
  isServiceActive: (serviceId: string, defaultVal?: boolean) => boolean
  isServiceBookingEnabled: (serviceId: string, defaultVal?: boolean) => boolean
  getServiceBadge: (serviceId: string, defaultVal?: string) => string | undefined
  getSupplyPrice: (supplyId: string, defaultPrice?: string) => string
  getSupplyOldPrice: (supplyId: string, defaultOldPrice?: string) => string | undefined
  getSupplyBadge: (supplyId: string, defaultBadge?: string) => string | undefined
  isSupplyInStock: (supplyId: string, defaultStock?: boolean) => boolean
}

const buildWhatsAppUrlStatic = (message: string) =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`

const SettingsContext = createContext<SettingsContextType>({
  settings: staticSettings,
  loading: false,
  getWhatsAppUrl: (serviceName?: string) =>
    serviceName
      ? buildWhatsAppUrlStatic(
          `مرحبًا، أريد حجز خدمة ${serviceName} من نبض للتمريض المنزلي.`
        )
      : buildWhatsAppUrlStatic('مرحبًا، أريد الاستفسار عن خدمات نبض للتمريض المنزلي.'),
  buildWhatsAppUrl: buildWhatsAppUrlStatic,
  getCallUrl: () => `tel:${siteConfig.contact.phoneE164}`,
  getServicePrice: (_id, def = 'حسب الحالة') => def,
  isServiceActive: (_id, def = true) => def,
  isServiceBookingEnabled: (_id, def = true) => def,
  getServiceBadge: (_id, def) => def,
  getSupplyPrice: (_id, def = '') => def,
  getSupplyOldPrice: (_id, def) => def,
  getSupplyBadge: (_id, def) => def,
  isSupplyInStock: (_id, def = true) => def,
})

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const buildWhatsAppUrl = useCallback(
    (message: string) => buildWhatsAppUrlStatic(message),
    []
  )

  const getWhatsAppUrl = useCallback(
    (serviceName?: string) => {
      if (!serviceName) {
        return buildWhatsAppUrl('مرحبًا، أريد الاستفسار عن خدمات نبض للتمريض المنزلي.')
      }
      return buildWhatsAppUrl(
        `مرحبًا، أريد حجز خدمة ${serviceName} من نبض للتمريض المنزلي.`
      )
    },
    [buildWhatsAppUrl]
  )

  const getCallUrl = useCallback(() => `tel:${siteConfig.contact.phoneE164}`, [])

  const value: SettingsContextType = {
    settings: staticSettings,
    loading: false,
    getWhatsAppUrl,
    buildWhatsAppUrl,
    getCallUrl,
    getServicePrice: (_id, def = 'حسب الحالة') => def,
    isServiceActive: (_id, def = true) => def,
    isServiceBookingEnabled: (_id, def = true) => def,
    getServiceBadge: (_id, def) => def,
    getSupplyPrice: (_id, def = '') => def,
    getSupplyOldPrice: (_id, def) => def,
    getSupplyBadge: (_id, def) => def,
    isSupplyInStock: (_id, def = true) => def,
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings(): SettingsContextType {
  return useContext(SettingsContext)
}
