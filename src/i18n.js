export const dict = {
  ar: {
    app: 'دالي فت',
    tagline: 'نظام خفيف وسريع لإدارة العيادة البيطرية',
    welcome: 'أهلاً بك في عيادتك',
    welcomeSub: 'سجّل الحيوانات، ذكّر أصحابها بالتطعيمات، واكتب الروشتة وشارك الباسبور الصحي في مكان واحد.',
    demoNote: 'بيانات تجريبية للعرض فقط',
    nav: { home: 'الرئيسية', reception: 'الاستقبال والتطعيمات', consult: 'الكشف والروشتة', passport: 'الباسبور الصحي' },
    role: { reception: 'موظف الاستقبال', consult: 'الطبيب البيطري', passport: 'صفحة عامة لصاحب الحيوان' },
    lang: 'English', themeLight: 'الوضع الفاتح', themeDark: 'الوضع الداكن',
    stats: { pets: 'حيوانات مسجلة', due: 'تطعيمات قريبة', boarded: 'في الإقامة' },
    reception: {
      due: 'التطعيمات القادمة', boarding: 'الإقامة والتجميل', whatsapp: 'تذكير واتساب',
      owner: 'المالك', due_on: 'الموعد',
      msg: (pet, vac) => `مرحباً، نذكّركم بموعد تطعيم ${vac} لـ ${pet} في عيادة دالي فت.`,
    },
    status: { overdue: 'متأخر', soon: 'قريباً', ok: 'سليم', boarding: 'إقامة', grooming: 'تجميل', none: 'لا يوجد' },
    consult: {
      patient: 'ملخص المريض', weight: 'الوزن', species: 'النوع', exam: 'ملخص الكشف', rx: 'معاينة الروشتة',
      next: 'حاسبة الجرعات وطباعة الروشتة تُضاف في الخطوة التالية.',
    },
    passport: {
      title: 'الباسبور الصحي الرقمي', scan: 'امسح الرمز لفتح الباسبور', allergies: 'الحساسية',
      vacc: 'التطعيمات', summaries: 'ملخصات معتمدة', emergency: 'طوارئ العيادة', next: 'الجرعة القادمة',
      privacy: 'لا تُعرض بيانات المالك في هذه الصفحة.',
    },
    species: { dog: 'كلب', cat: 'قطة' }, kg: 'كجم',
    imgFallback: 'صورة غير متاحة',
    roadmap: {
      soon: 'قريبًا', next: 'التالي', title: 'الميزات القادمة',
      subtitle: 'وحدات نخطط لإضافتها، تبدأ بالصيدلية والمخزون.',
      planned: 'ما ستقدمه', notYet: 'هذه الوحدة غير متاحة بعد.',
      modules: {
        pharmacy: {
          short: 'الصيدلية والمخزون', title: 'إدارة مخزون الأدوية والمستلزمات',
          desc: 'متابعة أدوية العيادة ومستلزماتها، وربط ما يُصرف منها بزيارة المريض.',
          points: ['عرض الكميات المتوفرة من الأدوية والمستلزمات', 'تنبيهات قبل انتهاء الصلاحية', 'ربط الأدوية المصروفة بزيارات المرضى'],
        },
        booking: {
          short: 'الحجوزات والتذكيرات', title: 'الحجوزات والتذكيرات التلقائية',
          desc: 'تأكيد المواعيد وتذكير أصحاب الحيوانات تلقائيًا عبر واتساب أو الرسائل النصية.',
          points: ['رسائل تأكيد المواعيد', 'تذكير بمواعيد التطعيمات', 'تذكير بمواعيد المتابعة'],
          note: 'التذكير التلقائي غير متاح بعد. يمكنك الآن إرسال تذكير التطعيم يدويًا من صفحة الاستقبال.',
        },
        billing: {
          short: 'الفواتير والمدفوعات', title: 'الفواتير والمدفوعات',
          desc: 'إصدار الفواتير بسرعة ومتابعة الوضع المالي للعيادة.',
          points: ['إنشاء فاتورة بالريال السعودي', 'تسجيل المدفوعات', 'ملخصات مالية أساسية للعيادة'],
        },
        analytics: {
          short: 'التقارير والتصدير', title: 'التقارير والتصدير',
          desc: 'نظرة شهرية على الحالات، مع تصدير سهل للسجلات.',
          points: ['تقارير شهرية للحالات', 'تصدير سجلات المرضى'],
        },
      },
    },
  },
  en: {
    app: 'Daly Vet',
    tagline: 'A fast, lightweight system for veterinary clinics',
    welcome: 'Welcome to your clinic',
    welcomeSub: 'Register pets, remind owners about vaccinations, write prescriptions and share the health passport — all in one place.',
    demoNote: 'Demo data for preview only',
    nav: { home: 'Home', reception: 'Reception & vaccines', consult: 'Consultation & Rx', passport: 'Health passport' },
    role: { reception: 'Receptionist', consult: 'Veterinarian', passport: 'Public page for pet owners' },
    lang: 'العربية', themeLight: 'Light mode', themeDark: 'Dark mode',
    stats: { pets: 'Registered pets', due: 'Vaccines due soon', boarded: 'Currently boarded' },
    reception: {
      due: 'Upcoming vaccinations', boarding: 'Boarding & grooming', whatsapp: 'WhatsApp reminder',
      owner: 'Owner', due_on: 'Due',
      msg: (pet, vac) => `Hello, this is a reminder that ${pet} is due for the ${vac} vaccine at Daly Vet.`,
    },
    status: { overdue: 'Overdue', soon: 'Due soon', ok: 'Up to date', boarding: 'Boarding', grooming: 'Grooming', none: 'None' },
    consult: {
      patient: 'Patient summary', weight: 'Weight', species: 'Species', exam: 'Exam summary', rx: 'Prescription preview',
      next: 'The dose helper and printable prescription arrive in the next step.',
    },
    passport: {
      title: 'Digital pet health passport', scan: 'Scan the code to open the passport', allergies: 'Allergies',
      vacc: 'Vaccinations', summaries: 'Approved summaries', emergency: 'Clinic emergency line', next: 'Next due',
      privacy: 'Owner details are never shown on this page.',
    },
    species: { dog: 'Dog', cat: 'Cat' }, kg: 'kg',
    imgFallback: 'Image unavailable',
    roadmap: {
      soon: 'Coming Soon', next: 'Next up', title: 'Upcoming features',
      subtitle: 'Modules we plan to add, starting with Pharmacy & Inventory.',
      planned: 'What it will do', notYet: 'This module isn’t available yet.',
      modules: {
        pharmacy: {
          short: 'Pharmacy', title: 'Pharmacy & Medication Inventory',
          desc: 'Keep track of the clinic’s medicines and supplies, and link what you dispense to the patient’s visit.',
          points: ['Stock levels for medicines and supplies', 'Alerts before items expire', 'Dispensed medicines linked to patient visits'],
        },
        booking: {
          short: 'Booking & reminders', title: 'Smart Booking & Reminders',
          desc: 'Confirm appointments and remind pet owners automatically by WhatsApp or SMS.',
          points: ['Appointment confirmations', 'Vaccination reminders', 'Follow-up reminders'],
          note: 'Automatic reminders aren’t available yet. You can still send vaccine reminders by hand from Reception.',
        },
        billing: {
          short: 'Billing', title: 'Billing & Invoices',
          desc: 'Create invoices quickly and keep an eye on the clinic’s money.',
          points: ['Invoices in SAR', 'Payment recording', 'Basic clinic financial summaries'],
        },
        analytics: {
          short: 'Reports', title: 'Analytics & Reports',
          desc: 'A monthly view of your cases, with easy record exports.',
          points: ['Monthly case reports', 'Patient record exports'],
        },
      },
    },
  },
}
