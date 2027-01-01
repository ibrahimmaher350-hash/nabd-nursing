'use client'
/**
 * Static public site settings derived from siteConfig.
 * There is no admin panel, booking system, appointment system, or patient database.
 */
import React, { createContext, useContext } from 'react'
import { siteConfig } from '@/data/siteConfig'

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
  pricingNote: string
}

const settings: SiteSettings = {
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
  pricingNote: siteConfig.booking.pricingNote,
}

interface SettingsContextType {
  settings: SiteSettings
  loading: false
  getWhatsAppUrl: (serviceName?: string) => string
  buildWhatsAppUrl: (message: string) => string
  getCallUrl: () => string
  getServicePrice: (serviceId: string, defaultPrice?: string) => string
  isServiceActive: (serviceId: string, defaultVal?: boolean) => boolean
  getServiceBadge: (serviceId: string, defaultVal?: string) => string | undefined
  getSupplyPrice: (supplyId: string, defaultPrice?: string) => string
  getSupplyOldPrice: (supplyId: string, defaultOldPrice?: string) => string | undefined
  getSupplyBadge: (supplyId: string, defaultBadge?: string) => string | undefined
  isSupplyInStock: (supplyId: string, defaultStock?: boolean) => boolean
}

const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`

const value: SettingsContextType = {
  settings,
  loading: false,
  buildWhatsAppUrl,
  getWhatsAppUrl: (serviceName) => buildWhatsAppUrl(
    serviceName
      ? `مرحبًا، أود حجز ${serviceName} من نبض للتمريض المنزلي.`
      : 'مرحبًا، أريد الاستفسار عن خدمات نبض للتمريض المنزلي.'
  ),
  getCallUrl: () => siteConfig.contact.callUrl,
  getServicePrice: (_id, defaultPrice = 'حسب الحالة') => defaultPrice,
  isServiceActive: (_id, defaultVal = true) => defaultVal,
  getServiceBadge: (_id, defaultVal) => defaultVal,
  getSupplyPrice: (_id, defaultPrice = '') => defaultPrice,
  getSupplyOldPrice: (_id, defaultOldPrice) => defaultOldPrice,
  getSupplyBadge: (id, defaultBadge) => id === 'vivachek-ino' ? 'الأكثر مبيعًا' : defaultBadge,
  isSupplyInStock: (_id, defaultStock = true) => defaultStock,
}

const SettingsContext = createContext<SettingsContextType>(value)
export function SettingsProvider({ children }: { children: React.ReactNode }) {
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
export function useSettings() { return useContext(SettingsContext) }
