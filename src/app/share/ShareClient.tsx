'use client'
/**
 * app/share/ShareClient.tsx — نبض للتمريض المنزلي
 * صفحة «رشّح صاحبك»: تكتب اسمك ورقمك، تطلعلك لينك إحالة خاص بيك، وتنسخه بضغطة.
 */

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRightIcon, ClipboardDocumentIcon, CheckIcon } from '@heroicons/react/24/solid'
import { buildReferralCode, normalizePhone, referralLabel } from '@/lib/referral'

export default function ShareClient() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [copied, setCopied] = useState(false)
  const [touched, setTouched] = useState(false)

  const cleanPhone = normalizePhone(phone)
  const nameOk = name.trim().length >= 2
  const phoneOk = /^01[0125]\d{8}$/.test(cleanPhone)
  const valid = nameOk && phoneOk

  const code = useMemo(() => buildReferralCode(name, phone), [name, phone])

  const link = useMemo(() => {
    if (!code || typeof window === 'undefined') return ''
    return `${window.location.origin}/?ref=${encodeURIComponent(code)}`
  }, [code])

  const label = referralLabel(code)

  const copy = async () => {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const el = document.getElementById('share-link') as HTMLInputElement | null
      if (el) {
        el.select()
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      }
    }
  }

  return (
    <>
      <section className="bg-slate-50 py-8 sm:py-14">
        <div className="section-container">
          <div className="max-w-md mx-auto mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-navy-900 bg-white hover:bg-slate-100 border border-slate-200 px-3.5 py-2.5 rounded-xl transition-all shadow-xs group"
            >
              <ArrowRightIcon className="w-4 h-4 text-navy-600 transition-transform group-hover:translate-x-1" />
              <span>الرئيسية</span>
            </Link>
          </div>

          <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8">
            <div className="w-16 h-16 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center mx-auto mb-4 text-3xl shadow-sm">
              🤝
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-navy-900 mb-2 text-center">
              رشّح صاحبك وخد خصم 15%
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 text-center">
              اكتب اسمك ورقمك، وهنطلعلك لينك خاص بيك. أي حد يفتح اللينك ده ويحجز، هيوصلنا اسمك ورقمك
              مع حجزه، وانت تاخد خصم 15% على حجزك الجاي.
            </p>

            <div className="space-y-4 text-start">
              <div>
                <label htmlFor="ref-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                  اسمك
                </label>
                <input
                  id="ref-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="مثال: أحمد علي"
                  maxLength={30}
                  autoComplete="name"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-200 transition"
                />
                {touched && !nameOk && (
                  <p className="mt-1.5 text-[11px] text-red-600">اكتب اسمك (حرفين على الأقل).</p>
                )}
              </div>

              <div>
                <label htmlFor="ref-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                  رقمك
                </label>
                <input
                  id="ref-phone"
                  type="tel"
                  inputMode="numeric"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="01xxxxxxxxx"
                  maxLength={14}
                  autoComplete="tel"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-200 transition text-start"
                />
                {touched && !phoneOk && (
                  <p className="mt-1.5 text-[11px] text-red-600">اكتب رقم موبايل مصري صحيح (11 رقم).</p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              {valid && link ? (
                <>
                  <label htmlFor="share-link" className="block text-xs font-bold text-slate-700 mb-1.5">
                    لينكك الخاص
                  </label>
                  <input
                    id="share-link"
                    type="text"
                    readOnly
                    dir="ltr"
                    value={link}
                    onFocus={(e) => e.currentTarget.select()}
                    className="w-full rounded-xl border border-gold-200 bg-gold-50/60 px-3.5 py-2.5 text-xs text-navy-900 mb-3 text-start"
                  />
                  <button
                    type="button"
                    onClick={copy}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm py-3.5 transition-all active:scale-95"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="w-4 h-4 text-gold-400" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <ClipboardDocumentIcon className="w-4 h-4 text-gold-400" />
                        <span>انسخ اللينك</span>
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-[11px] text-slate-500 leading-relaxed text-center">
                    لما حد يحجز بعد ما يفتح لينكك، هتوصلك رسالة الحجز فيها: «جاي من ترشيح: {label}»
                  </p>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `محتاج تمريض منزلي؟ ده لينك نبض للتمريض المنزلي في دمياط:\n${link}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold text-sm py-3 transition-all active:scale-95"
                  >
                    <span>ابعته على واتساب</span>
                  </a>
                </>
              ) : (
                <p className="text-[11px] text-slate-400 leading-relaxed text-center">
                  اكتب اسمك ورقمك وهيتولد اللينك على طول.
                </p>
              )}
            </div>
          </div>

          <p className="max-w-md mx-auto mt-4 text-[11px] text-slate-500 leading-relaxed text-center">
            الخصم بيتحسب بعد ما الحجز اللي جاء من لينكك يتأكد. مفيش أي بيانات بتظهر لأي حد تاني.
          </p>
        </div>
      </section>
    </>
  )
}
