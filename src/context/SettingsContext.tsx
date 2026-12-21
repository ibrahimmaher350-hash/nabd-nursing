'use client'
/**
 * context/SettingsContext.tsx — نبض للتمريض المنزلي
 * موفر الإعدادات الحية التفاعلية ولوحة التحكم الشاملة
 * يتيح التحكم المباشر والآمن في:
 * - أسعار وحالة جميع الخدمات التمريضية
 * - أسعار ومخزون الأجهزة والمستلزمات الطبية (بما فيها جهاز السكر فيفا تشيك)
 * - أرقام التواصل وروابط السوشيال ميديا
 * - رمز PIN السري للوحة التحكم
 * - الشريط الإعلاني العلوي ووضع الصيانة
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { siteConfig } from '@/data/siteConfig'
import {
  REFERRAL_EVENT,
  getStoredReferral,
  sanitizeReferral,
  storeReferral,
  withReferral,
} from '@/lib/referral'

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

  // ── Admin Security & Overrides ──
  adminPin?: string
  announcement?: string
  announcementActive?: boolean
  servicesOverrides?: Record<string, ServiceOverride>
  suppliesOverrides?: Record<string, SupplyOverride>
  customProducts?: CustomProduct[]
  updatedAt?: string
}

const defaultSettings: SiteSettings = {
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

  // Admin Defaults
  adminPin: '2026',
  announcement: '',
  announcementActive: false,
  servicesOverrides: {},
  suppliesOverrides: {
    'vivachek-ino': {
      price: '450 ج.م',
      oldPrice: '650 ج.م',
      priceNumber: 450,
      badge: 'الأكثر مبيعاً 🏆 | عرض خاص 450ج',
      inStock: true,
      giftStrips: '10 شرائط هدية مجانية',
    },
  },
  customProducts: [],
}

interface SettingsContextType {
  settings: SiteSettings
  loading: boolean
  getWhatsAppUrl: (serviceName?: string) => string
  /** يبني لينك واتساب من نص رسالة جاهز، مع سطر الترشيح لو موجود */
  buildWhatsAppUrl: (message: string, refOverride?: string) => string
  /** كود/اسم الشخص اللي رشّح الزائر (من ?ref=) */
  referral: string
  setReferral: (ref: string) => void
  getCallUrl: () => string
  saveSettings: (newSettings: Partial<SiteSettings>) => Promise<boolean>

  // Helper getters for dynamic overrides
  getServicePrice: (serviceId: string, defaultPrice?: string) => string
  isServiceActive: (serviceId: string, defaultVal?: boolean) => boolean
  isServiceBookingEnabled: (serviceId: string, defaultVal?: boolean) => boolean
  getServiceBadge: (serviceId: string, defaultVal?: string) => string | undefined
  getSupplyPrice: (supplyId: string, defaultPrice?: string) => string
  getSupplyOldPrice: (supplyId: string, defaultOldPrice?: string) => string | undefined
  getSupplyBadge: (supplyId: string, defaultBadge?: string) => string | undefined
  isSupplyInStock: (supplyId: string, defaultStock?: boolean) => boolean
}

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  loading: false,
  getWhatsAppUrl: () => `https://wa.me/${siteConfig.contact.whatsapp}`,
  buildWhatsAppUrl: (message: string) =>
    `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`,
  referral: '',
  setReferral: () => {},
  getCallUrl: () => `tel:${siteConfig.contact.phone}`,
  saveSettings: async () => false,

  getServicePrice: (_id, def = 'حسب الحالة') => def,
  isServiceActive: (_id, def = true) => def,
  isServiceBookingEnabled: (_id, def = true) => def,
  getServiceBadge: (_id, def) => def,
  getSupplyPrice: (_id, def = '') => def,
  getSupplyOldPrice: (_id, def) => def,
  getSupplyBadge: (_id, def) => def,
  isSupplyInStock: (_id, def = true) => def,
})

const STORAGE_KEY = 'nabd_site_settings'
const EVENT_KEY = 'nabd_settings_updated'

function isValidSettings(s: Partial<SiteSettings>): boolean {
  if (!s || typeof s !== 'object') return false
  const name = s.businessName ?? ''
  if (name && /^[\?]+(\s+[\?]+)*$/.test(name.trim())) return false
  return true
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [loading, setLoading] = useState(true)
  // كود الترشيح (?ref=) — بيتقرأ من المتصفح وبيتحدّث لو اتغيّر
  const [referral, setReferralState] = useState('')

  // Load from localStorage on mount, then sync with API
  useEffect(() => {
    // 1. Quick initial load from localStorage
    try {
      const cached = localStorage.getItem(STORAGE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (isValidSettings(parsed)) {
          setSettings({ ...defaultSettings, ...parsed })
        } else {
          localStorage.removeItem(STORAGE_KEY)
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }

    // 2. Fetch fresh from API
    async function syncSettings() {
      try {
        const res = await fetch('/api/settings', { cache: 'no-store' })
        if (res.ok) {
          const json = await res.json()
          if (json.settings && isValidSettings(json.settings)) {
            let cached: Partial<SiteSettings> = {}
            try {
              const c = localStorage.getItem(STORAGE_KEY)
              if (c) cached = JSON.parse(c)
            } catch {}

            // If settings come from database (or server time is newer), server wins
            const serverTime = json.settings.updatedAt ? new Date(json.settings.updatedAt).getTime() : 0
            const cachedTime = cached.updatedAt ? new Date(cached.updatedAt).getTime() : 0
            const serverWins = json.source === 'supabase' || serverTime >= cachedTime

            const merged: SiteSettings = {
              ...defaultSettings,
              ...(serverWins ? cached : json.settings),
              ...(serverWins ? json.settings : cached),
              servicesOverrides: {
                ...(defaultSettings.servicesOverrides || {}),
                ...(serverWins ? cached.servicesOverrides || {} : json.settings.servicesOverrides || {}),
                ...(serverWins ? json.settings.servicesOverrides || {} : cached.servicesOverrides || {}),
              },
              suppliesOverrides: {
                ...(defaultSettings.suppliesOverrides || {}),
                ...(serverWins ? cached.suppliesOverrides || {} : json.settings.suppliesOverrides || {}),
                ...(serverWins ? json.settings.suppliesOverrides || {} : cached.suppliesOverrides || {}),
              },
              customProducts: serverWins
                ? (json.settings.customProducts || cached.customProducts || [])
                : (cached.customProducts || json.settings.customProducts || []),
            }
            setSettings(merged)
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
          }
        }
      } catch (err) {
        console.warn('Error syncing settings from server:', err)
      } finally {
        setLoading(false)
      }
    }

    syncSettings()

    // 3. Listen for updates across components or tabs
    const handleUpdate = () => {
      try {
        const cached = localStorage.getItem(STORAGE_KEY)
        if (cached) {
          const parsed = JSON.parse(cached)
          if (isValidSettings(parsed)) {
            setSettings((prev) => ({
              ...prev,
              ...parsed,
              servicesOverrides: {
                ...(prev.servicesOverrides || {}),
                ...(parsed.servicesOverrides || {}),
              },
              suppliesOverrides: {
                ...(prev.suppliesOverrides || {}),
                ...(parsed.suppliesOverrides || {}),
              },
            }))
          }
        }
      } catch (e) {
        console.warn(e)
      }
    }

    window.addEventListener(EVENT_KEY, handleUpdate)
    window.addEventListener('storage', handleUpdate)

    return () => {
      window.removeEventListener(EVENT_KEY, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  // كود الترشيح: قراءة أولية + متابعة أي تحديث
  useEffect(() => {
    setReferralState(getStoredReferral())
    const sync = () => setReferralState(getStoredReferral())
    window.addEventListener(REFERRAL_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(REFERRAL_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const setReferral = useCallback((ref: string) => {
    const clean = sanitizeReferral(ref)
    setReferralState(clean)
    if (clean) storeReferral(clean)
  }, [])

  // Dynamic WhatsApp URL builder — بيضيف سطر «جاي من ترشيح» لو فيه كود ترشيح
  const buildWhatsAppUrl = useCallback(
    (message: string, refOverride?: string) => {
      const raw = settings.whatsapp || siteConfig.contact.whatsapp
      const cleanNumber = raw.startsWith('0')
        ? `2${raw}`
        : raw.startsWith('+')
        ? raw.replace('+', '')
        : raw
      const ref = sanitizeReferral(refOverride ?? referral)
      const msg = encodeURIComponent(withReferral(message, ref))
      return `https://wa.me/${cleanNumber}?text=${msg}`
    },
    [settings.whatsapp, referral]
  )

  // Dynamic WhatsApp URL
  const getWhatsAppUrl = useCallback(
    (serviceName?: string) => {
      if (!serviceName) {
        return buildWhatsAppUrl('مرحبًا، أريد الاستفسار عن خدمات نبض للتمريض المنزلي.')
      }
      return buildWhatsAppUrl(`مرحبًا، أريد حجز خدمة ${serviceName} من نبض للتمريض المنزلي.`)
    },
    [buildWhatsAppUrl]
  )

  // Dynamic Call URL
  const getCallUrl = useCallback(() => {
    const raw = settings.phone || siteConfig.contact.phone
    const cleanNumber = raw.startsWith('0')
      ? `+20${raw.slice(1)}`
      : raw.startsWith('+')
      ? raw
      : `+20${raw}`
    return `tel:${cleanNumber}`
  }, [settings.phone])

  // Save Settings Function
  const saveSettings = async (newSettings: Partial<SiteSettings>): Promise<boolean> => {
    const updated: SiteSettings = {
      ...settings,
      ...newSettings,
      servicesOverrides: {
        ...(settings.servicesOverrides || {}),
        ...(newSettings.servicesOverrides || {}),
      },
      suppliesOverrides: {
        ...(settings.suppliesOverrides || {}),
        ...(newSettings.suppliesOverrides || {}),
      },
      updatedAt: new Date().toISOString(),
    }
    setSettings(updated)

    // Save to local cache immediately
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      if (typeof document !== 'undefined') {
        document.cookie = `nabd_settings_sync=${encodeURIComponent(
          JSON.stringify({
            servicesOverrides: updated.servicesOverrides,
            suppliesOverrides: updated.suppliesOverrides,
            customProducts: updated.customProducts,
            announcement: updated.announcement,
            announcementActive: updated.announcementActive,
            updatedAt: updated.updatedAt,
          })
        )}; path=/; max-age=31536000; SameSite=Lax`
      }
      window.dispatchEvent(new Event(EVENT_KEY))
    } catch (e) {
      console.warn(e)
    }

    // Save to backend API
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      })
      const data = await res.json()
      if (data.success && data.settings) {
        setSettings(data.settings)
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.settings))
          window.dispatchEvent(new Event(EVENT_KEY))
        } catch {}
      }
      return Boolean(data.success)
    } catch (err) {
      console.error('Error saving settings to API:', err)
      return false
    }
  }

  // ── Helper Getters for Services ──
  const getServicePrice = useCallback(
    (serviceId: string, defaultPrice = 'حسب الحالة'): string => {
      const override = settings.servicesOverrides?.[serviceId]
      return override?.price?.trim() ? override.price : defaultPrice
    },
    [settings.servicesOverrides]
  )

  const isServiceActive = useCallback(
    (serviceId: string, defaultVal = true): boolean => {
      const override = settings.servicesOverrides?.[serviceId]
      return override?.active !== undefined ? override.active : defaultVal
    },
    [settings.servicesOverrides]
  )

  const isServiceBookingEnabled = useCallback(
    (serviceId: string, defaultVal = true): boolean => {
      const override = settings.servicesOverrides?.[serviceId]
      return override?.bookingEnabled !== undefined ? override.bookingEnabled : defaultVal
    },
    [settings.servicesOverrides]
  )

  const getServiceBadge = useCallback(
    (serviceId: string, defaultVal?: string): string | undefined => {
      const override = settings.servicesOverrides?.[serviceId]
      return override?.badge?.trim() ? override.badge : defaultVal
    },
    [settings.servicesOverrides]
  )

  // ── Helper Getters for Supplies ──
  const getSupplyPrice = useCallback(
    (supplyId: string, defaultPrice = ''): string => {
      const override = settings.suppliesOverrides?.[supplyId]
      return override?.price?.trim() ? override.price : defaultPrice
    },
    [settings.suppliesOverrides]
  )

  const getSupplyOldPrice = useCallback(
    (supplyId: string, defaultOldPrice?: string): string | undefined => {
      const override = settings.suppliesOverrides?.[supplyId]
      return override?.oldPrice?.trim() ? override.oldPrice : defaultOldPrice
    },
    [settings.suppliesOverrides]
  )

  const getSupplyBadge = useCallback(
    (supplyId: string, defaultBadge?: string): string | undefined => {
      const override = settings.suppliesOverrides?.[supplyId]
      return override?.badge !== undefined ? override.badge : defaultBadge
    },
    [settings.suppliesOverrides]
  )

  const isSupplyInStock = useCallback(
    (supplyId: string, defaultStock = true): boolean => {
      const override = settings.suppliesOverrides?.[supplyId]
      return override?.inStock !== undefined ? override.inStock : defaultStock
    },
    [settings.suppliesOverrides]
  )

  return (
    <SettingsContext.Provider
      value={{
        settings,
        loading,
        getWhatsAppUrl,
        buildWhatsAppUrl,
        referral,
        setReferral,
        getCallUrl,
        saveSettings,
        getServicePrice,
        isServiceActive,
        isServiceBookingEnabled,
        getServiceBadge,
        getSupplyPrice,
        getSupplyOldPrice,
        getSupplyBadge,
        isSupplyInStock,
      }}
    >
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  return useContext(SettingsContext)
}
