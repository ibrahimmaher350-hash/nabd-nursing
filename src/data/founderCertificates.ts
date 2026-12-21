/**
 * data/founderCertificates.ts — نبض للتمريض المنزلي
 * شهادات المؤسس ذات الصلة بالتمريض والطب فقط — مفلترة من السجل المهني الكامل.
 * الشهادات الإدارية/الجودة/التسويق/ريادة الأعمال/الذكاء الاصطناعي مستبعدة عمدًا.
 * ملاحظة: تواريخ الإصدار لا تعني أن الشهادة سارية.
 */

export interface FounderCertificate {
  name: string
  issuer: string
  date: string
  hours?: string
  group: string
}

export const founderCertificateGroups = [
  'الرعاية السريرية ودعم الحياة',
  'الصحة العامة والمجتمعية',
  'التعليم المستمر',
] as const

export const founderCertificates: FounderCertificate[] = [
  // الرعاية السريرية ودعم الحياة
  { group: 'الرعاية السريرية ودعم الحياة', name: 'دعم الحياة الأساسي (BLS)', issuer: 'NHCPS', date: 'أغسطس 2023' },
  { group: 'الرعاية السريرية ودعم الحياة', name: 'دعم الحياة القلبي المتقدم (ACLS)', issuer: 'NHCPS', date: 'أغسطس 2023' },
  { group: 'الرعاية السريرية ودعم الحياة', name: 'تجديد شهادة دعم الحياة القلبي المتقدم', issuer: 'NHCPS', date: 'أغسطس 2023' },
  { group: 'الرعاية السريرية ودعم الحياة', name: 'مسببات الأمراض المنقولة بالدم', issuer: 'NHCPS', date: 'أغسطس 2023' },
  { group: 'الرعاية السريرية ودعم الحياة', name: 'الإنعاش القلبي الرئوي ومزيل الرجفان والإسعافات الأولية', issuer: 'NHCPS', date: 'أغسطس 2023' },

  // الصحة العامة والمجتمعية
  { group: 'الصحة العامة والمجتمعية', name: 'صحة الحامل والطفل', issuer: 'إدراك', date: 'ديسمبر 2026' },

  // التعليم المستمر
  { group: 'التعليم المستمر', name: 'برنامج التعليم المستمر Diabetes Is Primary', issuer: 'American Diabetes Association', date: '٣٫٥ ساعة معتمدة من ANCC/COP' },
  { group: 'التعليم المستمر', name: 'شهادة حضور: العلاج بالفصد في الطب العربي', issuer: 'د. أحمد رؤوف', date: 'يوليو ٢٠٢٤' },
]
