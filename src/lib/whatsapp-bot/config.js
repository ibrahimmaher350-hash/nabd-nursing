// Nabd WhatsApp bot — static content and rules.
// Every fact here comes from Ibrahim's own instructions for Nabd.
// Hours: visits 8:00 -> 24:00. Friday: emergencies only. No 24/7 claim, no licence claim.

const APP_ID = '1561467645887258';

const HOURS = { startHour: 8, endHour: 24 }; // local Cairo time

const AREAS = 'دمياط ومركزها (السيالة، شطا، غيط النصارى، وباقي مناطق دمياط)';

const SERVICES = [
  { group: 'حقن', name: 'حقن عضل / وريد / تحت الجلد', price: '100 - 150 ج.م' },
  { group: 'حقن', name: 'تركيب كانيولا وتعليق محاليل', price: '200 - 250 ج.م' },
  { group: 'حقن', name: 'سحب عينات التحاليل من المنزل', price: '100 - 150 ج.م' },
  { group: 'جروح', name: 'غيار جروح بسيطة وجروح عمليات', price: '150 - 250 ج.م' },
  { group: 'جروح', name: 'غيار جروح معقدة (قرح فراش / قدم سكري)', price: '250 - 400 ج.م' },
  { group: 'قسطرة', name: 'تركيب قسطرة بولية (Foley)', price: '250 - 350 ج.م' },
  { group: 'قسطرة', name: 'تركيب أنبوبة معدة (رايل)', price: '300 - 400 ج.م' },
  { group: 'تنفس', name: 'جلسات بخار / نيبولايزر', price: '100 - 150 ج.م' },
  { group: 'قياسات', name: 'قياس ومتابعة العلامات الحيوية', price: '100 - 150 ج.م' },
  { group: 'قياسات', name: 'تنظيم مواعيد الأدوية', price: '100 - 150 ج.م' },
  { group: 'رعاية', name: 'رعاية كبار السن (شيفت 12 ساعة)', price: '600 - 800 ج.م' },
  { group: 'رعاية', name: 'رعاية كبار السن (شيفت 24 ساعة)', price: '1000 - 1500 ج.م' },
  { group: 'رعاية', name: 'الرعاية بعد العمليات', price: '150 - 250 ج.م للزيارة / 600 - 800 ج.م للشيفت' },
  { group: 'رعاية', name: 'رعاية الحالات المزمنة وقرح الفراش', price: '250 - 400 ج.م للزيارة' },
  { group: 'رعاية', name: 'إرشاد أهل المريض', price: '150 - 200 ج.م' },
  { group: 'مستلزمات', name: 'توفير المستلزمات والأجهزة الطبية', price: 'حسب النوع' },
];

const PHONE_DISPLAY = '01001097896';
const SITE = 'https://nabd-nursing.vercel.app';

export { APP_ID, HOURS, AREAS, SERVICES, PHONE_DISPLAY, SITE };
