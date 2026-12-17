'use client'
/**
 * components/services/MedicalSuppliesView.tsx — نبض للتمريض المنزلي
 * قالب احترافي وسلس لعرض وتوفير المستلزمات والأجهزة الطبية المنزلية
 * كتالوج الأجهزة والمستلزمات الطبية المنزلية مع الطلب عبر واتساب
 */

import { useState } from 'react'
import Link from 'next/link'
import { PhoneIcon, HeartIcon } from '@heroicons/react/24/solid'
import { ADDITIONAL_MEDICAL_SUPPLIES, MedicalProduct } from '@/data/medicalSuppliesData'
import { siteConfig } from '@/data/siteConfig'
import { analytics } from '@/lib/analytics'
import SocialShareButton from '@/components/ui/SocialShareButton'
import { useSettings } from '@/context/SettingsContext'

export default function MedicalSuppliesView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const { settings, getSupplyPrice, getSupplyOldPrice, getSupplyBadge, isSupplyInStock } = useSettings()

  const allSupplies = [
    ...ADDITIONAL_MEDICAL_SUPPLIES,
    ...(settings.customProducts || []).map((cp) => ({
      id: cp.id,
      name: cp.name,
      nameEnglish: cp.name,
      slug: cp.id,
      category: cp.category as any,
      categoryName: cp.categoryName,
      price: cp.price,
      priceNumber: parseInt(cp.price) || 0,
      oldPrice: cp.oldPrice,
      badge: cp.badge,
      image: cp.image || '/og-image.jpg',
      shortDesc: cp.shortDesc,
      features: [],
      specifications: [],
      inTheBox: [],
      whatsappText: `السلام عليكم، محتاج اطلب ${cp.name} من نبض بدمياط.`,
    })),
  ]

  const filteredSupplies =
    selectedCategory === 'all'
      ? allSupplies
      : allSupplies.filter((item) => item.category === selectedCategory)

  const getWhatsAppOrderUrl = (message: string) => {
    const cleanPhone = (settings.whatsapp || siteConfig.contact.whatsapp).replace(/[^0-9]/g, '')
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
  }

  return (
    <div className="flex flex-col gap-10 sm:gap-14">

      {/* ══════════════════════════════════════════════════════════════ */}
      {/* 🏥 MEDICAL SUPPLIES CATALOG: الأجهزة والمستلزمات 🏥 */}
      {/* ══════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="catalog-heading">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-navy-50 border border-navy-100 rounded-full px-4 py-1 mb-2.5">
            <span className="text-xs font-bold text-navy-700">تجهيزات طبية منزلية كاملة</span>
          </div>
          <h2 id="catalog-heading" className="section-title">
            كتالوج المستلزمات والأجهزة الطبية بدمياط
          </h2>
          <p className="section-subtitle">
            نوفر لمرضانا في دمياط كافة الأجهزة الطبية المنزلية وشرائط القياس وغيارات الجروح المعقمة مع توصيل وشرح منزلي.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {[
            { id: 'all', label: 'جميع المستلزمات' },
            { id: 'glucose', label: 'شرائط وأجهزة السكر 🩸' },
            { id: 'pressure', label: 'أجهزة الضغط 💓' },
            { id: 'oximeter', label: 'أجهزة الأكسجين 🫁' },
            { id: 'wound_care', label: 'غيارات الجروح 🩹' },
            { id: 'beds', label: 'مراتب كبار السن 🛏️' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-navy-800 text-white shadow-md'
                  : 'bg-white text-navy-700 hover:bg-slate-100 border border-medical-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSupplies.map((item) => {
            const itemPrice = getSupplyPrice(item.id, item.price)
            const itemOldPrice = getSupplyOldPrice(item.id, item.oldPrice)
            const itemBadge = getSupplyBadge(item.id, item.badge)
            const inStock = isSupplyInStock(item.id, true)

            return (
              <article
                key={item.id}
                id={item.id}
                className={`nabd-card p-5 flex flex-col justify-between border border-medical-border bg-white hover:border-navy-300 transition-all group scroll-mt-24 ${
                  !inStock ? 'opacity-75 bg-slate-50' : ''
                }`}
              >
                <div>
                  {/* Header Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="badge-navy text-[11px] font-bold">
                      {item.categoryName}
                    </span>
                    {itemBadge && (
                      <span className="badge-gold text-[10px] font-black">
                        {itemBadge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-navy-800 leading-snug group-hover:text-navy-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-medium mb-3">
                    {item.nameEnglish}
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-medical-muted leading-relaxed mb-4">
                    {item.shortDesc}
                  </p>

                  {/* Features Pill */}
                  <div className="flex flex-col gap-1.5 mb-5">
                    {item.features.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <span className="shrink-0">{f.icon}</span>
                        <span className="font-semibold truncate">{f.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Price + Order & Share Buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-medical-muted block">السعر:</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-black text-navy-800">{itemPrice}</span>
                      {itemOldPrice && (
                        <span className="text-[10px] text-slate-400 line-through">{itemOldPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <SocialShareButton
                      title={`${item.name} — نبض للتمريض المنزلي بدمياط`}
                      description={item.shortDesc}
                      url={`/services/medical-supplies#${item.id}`}
                      image={item.image}
                      variant="icon"
                      className="w-8 h-8"
                      detailsList={item.features.map((f) => `${f.title}: ${f.desc}`)}
                      priceTag={itemPrice}
                      deliveryNote="توصيل منزلي سريع لجميع مناطق دمياط مع ممرض متخصص."
                      analyticsContext={`catalog_${item.id}`}
                    />
                    {inStock ? (
                      <a
                        href={getWhatsAppOrderUrl(item.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp text-xs py-2 px-3 shadow-sm inline-flex items-center gap-1"
                        onClick={() => analytics.clickWhatsApp(`order_${item.id}`)}
                      >
                        <span>طلب</span>
                      </a>
                    ) : (
                      <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                        نفد مؤقتاً
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* ── Custom Supplies Request Card ── */}
        <div className="mt-8 rounded-3xl bg-slate-900 text-white p-6 sm:p-8 text-center flex flex-col items-center gap-4">
          <HeartIcon className="w-10 h-10 text-gold-400" />
          <div className="max-w-xl">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
              محتاج جهاز أو مستلزم طبي مش موجود في القائمة؟
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              فريق نبض بدمياط يساعدك في توفير أي مستلزم طبي أو جهاز رعاية منزلية أو غيار متخصص وتوصيله وشرحه بالمنزل.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <a
              href={getWhatsAppOrderUrl('السلام عليكم، محتاج استفسر عن توفير مستلزم أو جهاز طبي خاص بدمياط.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-xs sm:text-sm py-2.5 px-6"
            >
              استفسر عن أي مستلزم عبر واتساب 💬
            </a>
            <a
              href={siteConfig.contact.callUrl}
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-bold rounded-2xl px-5 py-2 text-xs sm:text-sm hover:bg-white/10 transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              <span>اتصل بنا مباشرة</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}
