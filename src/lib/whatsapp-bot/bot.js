// Nabd WhatsApp bot — reply logic.
// Rules (from Ibrahim's own instructions for Nabd):
//  - Visits 8:00 -> 24:00. Friday: emergencies only. No "24/7" claim.
//  - Prices exactly as the site lists them, always flagged as indicative.
//  - Never give a medical answer. Route to Ibrahim.
//  - Never message a patient on the bot's own initiative: every send is a reply.
import { SERVICES, HOURS, AREAS, PHONE_DISPLAY, SITE } from './config.js';

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function norm(s) {
  return String(s || '')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\w\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function cairoNow(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(d);
  const p = {};
  for (const x of parts) p[x.type] = x.value;
  return {
    weekday: p.weekday,
    hour: Number(p.hour) % 24,
    minute: Number(p.minute),
    date: `${p.day}/${p.month}/${p.year}`,
    clock: `${String(Number(p.hour) % 24).padStart(2, '0')}:${p.minute}`,
  };
}

function isOpen(d = new Date()) {
  const t = cairoNow(d);
  if (t.weekday === 'Fri') return false;
  return t.hour >= HOURS.startHour && t.hour < HOURS.endHour;
}

function awayFor(d = new Date()) {
  const t = cairoNow(d);
  return t.weekday === 'Fri' ? T.awayFriday : T.awayNight;
}

const T = {
  welcome: [
    'أهلاً بيك في نبض للتمريض المنزلي 👋',
    'تحب نساعدك في إيه؟',
    '1 - الخدمات والأسعار',
    '2 - حجز زيارة',
    '3 - حالة طارئة',
    '4 - استفسار أو كلام مع الأستاذ إبراهيم',
    'ابعت الرقم، أو اكتب سؤالك على طول.',
  ].join('\n'),

  awayNight: [
    'أهلاً بيك في نبض للتمريض المنزلي 👋',
    'دلوقتي إحنا برّه مواعيد الزيارات (مواعيدنا من 8 الصبح لحد 12 بالليل)، فبنستقبل الحالات الطارئة بس من 12 بالليل لحد 7 الصبح.',
    'لو الحالة طارئة اكتب كلمة: طارئ ولو عايز تحجز أو تسأل، ابعت رسالتك وهنرد عليك أول ما نفتح الساعة 8 الصبح.',
  ].join('\n'),

  awayFriday: [
    'أهلاً بيك في نبض للتمريض المنزلي 👋',
    'النهارده الجمعة، وبنستقبل الحالات الطارئة بس طول اليوم.',
    'لو الحالة طارئة اكتب كلمة: طارئ ولو عايز تحجز زيارة عادية أو تسأل، ابعت رسالتك وهنرد عليك أول ما نفتح بكرة الصبح.',
  ].join('\n'),

  booking: [
    'تحت أمرك 🙏',
    'ابعتلي في رسالة واحدة:',
    '• اسم المريض',
    '• الخدمة المطلوبة',
    '• العنوان (المنطقة والشارع وعلامة مميزة)',
    '• اليوم والساعة اللي يناسبوك',
    '• رقم تواصل بديل (لو حابب حد غير اللي بيكلمنا دلوقتي يكون معانا)',
    'وأنا هوصلهم للأستاذ إبراهيم وهو يرد عليك ويأكد الموعد.',
  ].join('\n'),

  bookingDone: [
    'تمام، وصلتني 🙏',
    'هوصل الطلب للأستاذ إبراهيم دلوقتي، وهو هيكلمك ويأكد الموعد.',
    `ولو مستعجل كلمنا على ${PHONE_DISPLAY}.`,
  ].join('\n'),

  emergency: [
    'احنا معاك، قولنا باختصار إيه اللي حصل بالظبط عشان نقدر نساعدك بسرعة 🙏',
    '⚠️ لو الحالة تسمم، أو صدمة تحسسية (حساسية شديدة)، أو أي حالة بتهدد الحياة، ومحدش رد عليكم بسرعة سواء على الواتساب أو التليفون، يرجى فورًا الاتصال بالإسعاف على 123، أو التوجه لأقرب طوارئ مستشفى.',
    'واعرف إن من حقك كمريض تتعالج فورًا ومجانًا في أول 48 ساعة في أي مستشفى حكومي أو خاص في حالات الطوارئ، وده بقرار رئيس مجلس الوزراء رقم 1063 لسنة 2014.',
  ].join('\n'),

  contact: [
    'تحت أمرك، ابعت سؤالك 🙏',
    'إحنا بنقدر نفيدك في أي استفسار طبي في حدود تخصصنا وخبرتنا في التمريض المنزلي. أما أي حاجة برّه نطاق تخصصنا، فبترجع للطبيب المعالج للمريض وهو الأقدر يحدد العلاج المناسب.',
    'ولو سؤالك مش مستعجل، هيوصلك الرد أول ما نفضى 🙏',
  ].join('\n'),

  voice: [
    'آسفين، إحنا مش بنقدر نفتح أو نسمع أي رسالة صوتية أو ريكورد 🙏',
    'ده بسبب انشغالنا الدايم في الزيارات والطوارئ، ومعندناش فرصة إننا نفتح الفويسات.',
    'لو سمحت اكتبلنا اللي محتاجه في رسالة مكتوبة، وهنرد عليك في أقرب وقت.',
  ].join('\n'),

  medical: [
    'السؤال ده محتاج مستر إبراهيم نفسه، وأنا مش هفتي في حاجة طبية.',
    'هوصل له رسالتك دلوقتي وهيرد عليك في أقرب وقت.',
    `ولو مستعجل كلمنا على ${PHONE_DISPLAY}.`,
  ].join('\n'),

  hours: 'الزيارات الرسمية عندنا من 8 الصبح لحد 12 بالليل، والطوارئ من 12 بالليل لحد 7 الصبح. والجمعة طوارئ بس طول اليوم. الحالات الطارئة بنستقبلها في أي وقت، ولو محتاج زيارة برّه المواعيد دي كلمنا.',

  humanHandoff: 'مستر إبراهيم بيتابع معاك بنفسه 🙏',
};

function servicesMessages() {
  const head = 'الخدمات والأسعار (استرشادية، والسعر النهائي بيتحدد بعد ما نعرف الحالة):';
  const lines = SERVICES.map((s) => `• ${s.name} — ${s.price}`);
  const mid = `بنغطي ${AREAS}.`;
  const tail = 'تحب تحجز؟ ابعت 2.';
  const msgs = [];
  let buf = head;
  for (const line of lines) {
    if ((buf + '\n' + line).length > 3500) {
      msgs.push(buf);
      buf = line;
    } else {
      buf += '\n' + line;
    }
  }
  buf += '\n\n' + mid + '\n' + tail;
  msgs.push(buf);
  return msgs;
}

const RE = {
  emergency:
    /(طارئ|طوارئ|حاله طارئه|نزيف|مش قادر يتنفس|بيتنفس بصعوبه|غيبوبه|اغماء|سكته|جلطه|تشنج|سقط|وقع|كسر|حريق|تسمم|وجع شديد|بيتوجع جدا|ضيق نفس|بينزف)/,
  greeting: /^(سلام|السلام|ازيك|اهلا|هاي|hi|hello|صباح الخير|مساء الخير|صباحو)/,
  menu1: /^(1|١)$|(اسعار|سعر|بكام|تكلفه|الخدمات|قايمه الخدمات)/,
  hours: /(مواعيد العمل|مواعيدكم|بتفتحوا|بتقفلوا|ساعات العمل|بتشتغلوا|شغالين امتي|امتي بتشتغلوا|مواعيد الزيارات)/,
  menu2: /^(2|٢)$|(حجز|احجز|ميعاد|موعد|زياره)/,
  menu3: /^(3|٣)$/,
  menu4: /^(4|٤)$|(مستر ابراهيم|مهندس ابراهيم|اكلم مين|كلمني)/,
  medical:
    /(دوا|دواء|حقنه|حقن|جرح|حراره|سخونيه|الم|وجع|ضغط|سكر|تنفس|مضاد حيوي|مورفين|مسكن|بنج|عملية|عمليه|تحليل|اشعه|تشخيص|حامل|عمره|كام يوم|متي يخف|امتي يخف|هل ينفع|ينفع اخد|جرعة|جرعه|قرحه|قدم سكري|قسطره|كانيولا|محلول|تغذيه|رايل|نيبوليزر|جلسه بخار|بتوجع|بيوجع|خطير|خطر|عدوي|التهاب)/,
  service:
    /(حقن|غيار|جرح|قسطره|كانيولا|محلول|رايل|نيبوليزر|بخار|علامات حيويه|شيفت|رعايه|ممرض|ممرضه|تمريض|تحاليل|سحب عينات)/,
  request:
    /(عايز|عاوز|محتاج|محتاجه|حابب|نفسي|ممكن|مطلوب|ابعت|تعالي|تعال|هتيجي|احجز|حجز|موعد|ميعاد|زياره|حد يجي)/,
  thanks: /(شكرا|متشكر|جزاك|ربنا يكرمك|تسلم)/,
};

/**
 * Decide how the bot answers one inbound message.
 * @returns {{replies: string[], escalate: null|{kind:string, reason:string}, nextStep: string|null}}
 */
function handleMessage({ text, state = {}, now = new Date(), kind = 'text' }) {
  const raw = String(text || '').trim();
  const n = norm(raw);
  const open = isOpen(now);
  const step = state && state.step;

  const esc = (kind, reason) => ({ replies: [], escalate: { kind, reason }, nextStep: null });

  // A voice note is answered the same way at any time or day.
  if (kind === 'audio') {
    return { replies: [T.voice], escalate: null, nextStep: null };
  }

  // 1. Emergency beats everything, including quiet hours.
  if (RE.emergency.test(n) || (step === 'await_intake' && RE.emergency.test(n))) {
    return {
      replies: [T.emergency],
      escalate: { kind: 'emergency', reason: raw },
      nextStep: null,
    };
  }

  // 2. A booking intake in progress: whatever they send next is the intake.
  if (step === 'await_intake' && n.length >= 3) {
    return {
      replies: [T.bookingDone],
      escalate: { kind: 'booking', reason: raw },
      nextStep: null,
    };
  }

  // 3. Greetings.
  if (!n || RE.greeting.test(n)) {
    return { replies: [open ? T.welcome : awayFor(now)], escalate: null, nextStep: null };
  }

  // 4. Menu.
  if (RE.menu3.test(n)) {
    return { replies: [T.emergency], escalate: { kind: 'emergency', reason: raw }, nextStep: null };
  }
  if (RE.menu1.test(n)) {
    return { replies: servicesMessages(), escalate: null, nextStep: null };
  }
  if (RE.hours.test(n)) {
    return { replies: [T.hours], escalate: null, nextStep: null };
  }
  if (RE.menu2.test(n)) {
    if (!open) {
      return {
        replies: [awayFor(now), T.booking],
        escalate: { kind: 'booking_after_hours', reason: raw },
        nextStep: 'await_intake',
      };
    }
    return { replies: [T.booking], escalate: null, nextStep: 'await_intake' };
  }
  if (RE.menu4.test(n)) {
    return { replies: [T.contact], escalate: { kind: 'question', reason: raw }, nextStep: null };
  }

  // 5. Thanks / closing.
  if (RE.thanks.test(n) && n.length < 30) {
    return { replies: [open ? 'العفو 🙏 نبض تحت أمرك في أي وقت.' : 'العفو 🙏 وهنرد عليك أول ما نفتح.'], escalate: null, nextStep: null };
  }

  // 6. A service request (asking to book a visit) — take the intake.
  if (RE.service.test(n) && RE.request.test(n)) {
    return {
      replies: [open ? T.booking : awayFor(now) + '\n\n' + T.booking],
      escalate: open ? null : { kind: 'booking_after_hours', reason: raw },
      nextStep: 'await_intake',
    };
  }

  // 7. Anything medical: never answered here.
  if (RE.medical.test(n)) {
    return { replies: [T.medical], escalate: { kind: 'medical', reason: raw }, nextStep: null };
  }

  // 8. Anything else: no automatic reply at all. It goes to Ibrahim and he
  // answers it himself (his instruction: the bot never answers with words of
  // its own, only with the approved texts above).
  return { replies: [], escalate: { kind: 'other', reason: raw }, nextStep: null };
}

const KIND_LABEL = {
  emergency: 'حالة طارئة',
  booking: 'طلب حجز',
  booking_after_hours: 'طلب حجز (خارج المواعيد)',
  medical: 'استفسار طبي',
  question: 'استفسار محتاج ردك',
  other: 'رسالة محتاجة ردك',
};

function suggestedReply(kind, patientName) {
  const who = patientName ? ` يا ${patientName}` : '';
  switch (kind) {
    case 'emergency':
      return `أنا معاك${who}، قولي العنوان بالظبط وأنا في الطريق أو هبعتلك حد حالاً. ولو الحالة خطيرة كلم الإسعاف 123 في نفس الوقت.`;
    case 'booking':
      return `تمام${who}، الطلب وصلني. هأكدلك الموعد النهائي حالاً إن شاء الله.`;
    case 'booking_after_hours':
      return `تمام${who}، الطلب وصلني. إحنا بنبدأ الزيارات 8 الصبح، فهأكدلك أول موعد متاح الصبح إن شاء الله.`;
    case 'medical':
      return `أهلاً${who}، هرد عليك في النقطة دي بنفسي حالاً.`;
    default:
      return `أهلاً${who}، وصلتني رسالتك وهرد عليك حالاً.`;
  }
}

export { handleMessage, isOpen, cairoNow, norm, T, KIND_LABEL, suggestedReply, servicesMessages };
