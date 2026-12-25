// Nabd WhatsApp bot — static content and rules.
// Every fact here comes from Ibrahim's own instructions for Nabd.
// Hours: visits 8:00 -> 24:00. Friday: emergencies only. No 24/7 claim, no licence claim.

const APP_ID = '1561467645887258';

const HOURS = { startHour: 8, endHour: 24 }; // local Cairo time

const AREAS = 'مركز وبندر دمياط';

const SERVICES = [
  { group: 'حقن', name: 'حقن عضل / وريد / تحت الجلد', price: '' },
  { group: 'حقن', name: 'تركيب كانيولا وتعليق محاليل', price: '' },
  { group: 'حقن', name: 'سحب عينات التحاليل من المنزل', price: '' },
  { group: 'جروح', name: 'غيار جروح بسيطة وجروح عمليات', price: '' },
  { group: 'جروح', name: 'غيار جروح معقدة (قرح فراش / قدم سكري)', price: '' },
  { group: 'قسطرة', name: 'تركيب قسطرة بولية (Foley)', price: '' },
  { group: 'قسطرة', name: 'تركيب أنبوبة معدة (رايل)', price: '' },
  { group: 'تنفس', name: 'جلسات بخار / نيبولايزر', price: '' },
  { group: 'قياسات', name: 'قياس ومتابعة العلامات الحيوية', price: '' },
  { group: 'قياسات', name: 'تنظيم مواعيد الأدوية', price: '' },
  { group: 'رعاية', name: 'رعاية كبار السن (شيفت 12 ساعة)', price: '' },
  { group: 'رعاية', name: 'رعاية كبار السن (شيفت 24 ساعة)', price: '' },
  { group: 'رعاية', name: 'الرعاية بعد العمليات', price: '' },
  { group: 'رعاية', name: 'رعاية الحالات المزمنة وقرح الفراش', price: '' },
  { group: 'رعاية', name: 'إرشاد أهل المريض', price: '' },
  { group: 'مستلزمات', name: 'توفير المستلزمات والأجهزة الطبية', price: '' },
];

const PHONE_DISPLAY = '01001097896';
const SITE = 'https://nabd-nursing.vercel.app';

export { APP_ID, HOURS, AREAS, SERVICES, PHONE_DISPLAY, SITE };
