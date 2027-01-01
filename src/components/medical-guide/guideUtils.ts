/** تطبيع عربي للبحث: يتجاهل الهمزات والتشكيل واختلاف ة/ه وى/ي حتى يجد المريض النتيجة بكتابته الطبيعية. */
export function normalizeArabic(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, ' ')
    .trim()
}

export function matchesGuideSearch(query: string, fields: Array<string | string[] | undefined>): boolean {
  const q = normalizeArabic(query)
  if (!q) return true
  const haystack = normalizeArabic(fields.flatMap((f) => (Array.isArray(f) ? f : f ? [f] : [])).join(' '))
  return q.split(' ').every((word) => haystack.includes(word))
}

export function scrollToGuideId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** نص معاينة قصير للبطاقة المغلقة: بلا رموز أو ترقيم في البداية وبلا أسطر زائدة. */
export function cleanGuidePreview(text: string): string {
  return text
    .replace(/^\s*(?:\d{1,2}\s*[.)-]\s*)?[✖★⚠•▶◆●℞\s]+/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** هل النص الثاني يضيف معلومة جديدة، أم أنه مكرر داخل الأول؟ لمنع تكرار التحذير نفسه مرتين. */
export function isDistinctText(main: string | undefined, extra: string | undefined): extra is string {
  if (!extra?.trim()) return false
  if (!main?.trim()) return true
  const a = normalizeArabic(main)
  const b = normalizeArabic(extra)
  return b.length > 0 && !a.includes(b) && !b.includes(a)
}
