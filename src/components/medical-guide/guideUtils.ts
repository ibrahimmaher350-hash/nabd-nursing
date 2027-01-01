export const GUIDE_REVIEW_DATE = '1 يناير 2027'
export const GUIDE_SOURCES = [
  'منظمة الصحة العالمية (WHO)',
  'هيئة الغذاء والدواء الأمريكية (FDA)',
  'مراكز مكافحة الأمراض والوقاية منها (CDC)',
  'المعهد الوطني للصحة والتميز السريري (NICE)',
  'جمعية القلب الأمريكية (AHA) ومجلس الإنعاش الأوروبي (ERC) لبروتوكولات الإنعاش',
]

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

export async function copyGuideLink(hash: string): Promise<boolean> {
  try {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${hash}`
    await navigator.clipboard.writeText(url)
    return true
  } catch {
    return false
  }
}
