const SHARED = {
  phone: '+989141939686', wa: '989141939686', email: 'heidarinia.hamid@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hamidheidarinia/', web: 'https://hamidheidarinia.github.io/',
  github: 'https://github.com/hamidHeidarinia', project: 'https://hamidheidarinia.github.io/bootstrap-rtl/',
  map: 'https://maps.google.com/?q=Marand,East+Azerbaijan,Iran',
  skills: ['PHP','Laravel','Python','Django','C#','ASP.NET MVC','REST APIs','MariaDB','MySQL','PostgreSQL','SQL Server','Redis','Neo4j','Docker','Linux','Git']
};

const LANGS = {
  en: { label: 'English', dir: 'ltr', html: 'en', cv: 'en' },
  tr: { label: 'Türkçe', dir: 'ltr', html: 'tr', cv: 'tr' },
  az: { label: 'Azərbaycanca', dir: 'ltr', html: 'az', cv: 'az' },
  azir: { label: 'تورکجه', dir: 'rtl', html: 'az-Arab', cv: 'az-ir' },
  fa: { label: 'فارسی', dir: 'rtl', html: 'fa', cv: 'fa' }
};

const T = {
en: {
  first: 'Hamid', last: 'Heidarinia', company: 'SaaS Stealth Startup',
  title: 'Senior Backend Engineer', sub: 'Database Engineering & SQL Performance',
  loc: 'Marand, East Azerbaijan, Iran', bday: 'September 20',
  bio: '10+ years designing and maintaining backend systems, APIs and database-driven products. I focus on reliable, secure and maintainable architecture, SQL optimization and production troubleshooting.',
  stats: [['10+','years of experience'],['4','databases'],['3','backend stacks']],
  call: 'Call', message: 'WhatsApp', addContact: 'Save to phone contacts', vcard: 'Download vCard', cv: 'Download CV',
  share: 'Share card', copy: 'Copy link', copied: 'Copied', theme: 'Toggle dark mode',
  tVcf: 'Contact file downloaded', tOpen: 'Open the file to save the contact', tLink: 'Card link copied',
  h: { about: 'About', contact: 'Contact info', skills: 'Technical expertise', exp: 'Experience', edu: 'Education', langs: 'Languages', proj: 'Projects' },
  labels: { phone: 'Phone (Work)', wa: 'WhatsApp (Work)', email: 'Email (Work)', li: 'LinkedIn', web: 'Website (Portfolio)', gh: 'GitHub', addr: 'Location', bday: 'Birthday' },
  exp: [
    ['Founder & Lead Software Engineer','SaaS Stealth Startup','Marand, on-site','Lead architecture, backend, database design, infrastructure and deployment of a SaaS product in stealth development. Laravel, MariaDB, Redis, Neo4j, Docker.'],
    ['Senior Backend Engineer','Stealth Startup (EPOS platform)','Tabriz, on-site','Built and maintained POS, online ordering and kiosk backends for restaurants and takeaways with C#, ASP.NET MVC and SQL Server.'],
    ['Full-Stack Web Developer','Independent Software Developer','Marand, remote','Delivered custom web apps and RESTful APIs for clients end to end with PHP, Laravel and MariaDB/MySQL.']
  ],
  edu: [['Bachelor’s, Computer Software Engineering','Islamic Azad University, Marand','2011 – 2013'],['Associate’s, Computer Software Engineering','Islamic Azad University, Jolfa','2008 – 2011']],
  langsList: [['Azerbaijani','Native'],['Persian','Native'],['English','Limited working'],['Turkish','Elementary']],
  proj: ['Bootstrap-RTL (archive)','RTL adaptation of Bootstrap v4.0–4.3 for Persian and Arabic interfaces.'],
  footer: 'Created by Hamid Heidarinia. All rights reserved.'
},
tr: {
  first: 'Hamid', last: 'Heidarinia', company: 'SaaS Gizli (Stealth) Startup',
  title: 'Senior Backend Engineer', sub: 'Veritabanı Mühendisliği ve SQL Performansı',
  loc: 'Merend, Doğu Azerbaycan, İran', bday: '20 Eylül',
  bio: '10+ yıllık deneyimle backend sistemleri, API’ler ve veritabanı odaklı ürünler tasarlıyor ve sürdürüyorum. Güvenilir, güvenli ve sürdürülebilir mimari, SQL optimizasyonu ve production sorun giderme alanlarına odaklanıyorum.',
  stats: [['10+','yıllık deneyim'],['4','veritabanı'],['3','backend stack']],
  call: 'Ara', message: 'WhatsApp', addContact: 'Telefon rehberine kaydet', vcard: 'vCard indir', cv: 'CV’yi indir',
  share: 'Kartı paylaş', copy: 'Bağlantıyı kopyala', copied: 'Kopyalandı', theme: 'Koyu modu aç/kapat',
  tVcf: 'Kişi dosyası indirildi', tOpen: 'Kişiyi kaydetmek için dosyayı açın', tLink: 'Kart bağlantısı kopyalandı',
  h: { about: 'Hakkında', contact: 'İletişim bilgileri', skills: 'Teknik uzmanlık', exp: 'Deneyim', edu: 'Eğitim', langs: 'Diller', proj: 'Projeler' },
  labels: { phone: 'Telefon (İş)', wa: 'WhatsApp (İş)', email: 'E-posta (İş)', li: 'LinkedIn', web: 'Web sitesi (Portfolio)', gh: 'GitHub', addr: 'Konum', bday: 'Doğum günü' },
  exp: [
    ['Kurucu ve Lead Software Engineer','SaaS Gizli (Stealth) Startup','Merend, ofiste','Gizli geliştirme aşamasındaki bir SaaS ürününün mimari, backend, veritabanı tasarımı, altyapı ve deployment süreçlerine liderlik ediyorum. Laravel, MariaDB, Redis, Neo4j, Docker.'],
    ['Senior Backend Engineer','Gizli (Stealth) Startup (EPOS platformu)','Tebriz, ofiste','Restoran ve takeaway işletmeleri için POS, online sipariş ve kiosk backend’lerini C#, ASP.NET MVC ve SQL Server ile geliştirdim ve sürdürdüm.'],
    ['Full-Stack Web Developer','Bağımsız Yazılım Geliştirici','Merend, uzaktan','Müşteriler için özel web uygulamalarını ve RESTful API’leri PHP, Laravel ve MariaDB/MySQL ile uçtan uca teslim ettim.']
  ],
  edu: [['Lisans, Bilgisayar Yazılım Mühendisliği','Merend İslami Azad Üniversitesi','2011 – 2013'],['Ön lisans, Bilgisayar Yazılım Mühendisliği','Culfa Uluslararası İslami Azad Üniversitesi','2008 – 2011']],
  langsList: [['Azerbaycan Türkçesi','Ana dil'],['Farsça','Ana dil'],['İngilizce','Sınırlı çalışma düzeyi'],['Türkçe','Temel düzey']],
  proj: ['Bootstrap-RTL (arşiv)','Bootstrap v4.0–4.3 için Farsça ve Arapça arayüzlere uygun RTL (sağdan sola) uyarlaması.'],
  footer: 'Oluşturan Hamid Heidarinia. Tüm hakları saklıdır.'
},
az: {
  first: 'Həmid', last: 'Heydərinia', company: 'SaaS gizli (Stealth) startap',
  title: 'Senior Backend Engineer', sub: 'Verilənlər bazası mühəndisliyi və SQL performansı',
  loc: 'Mərənd, Şərqi Azərbaycan, İran', bday: '20 sentyabr',
  bio: 'Backend tətbiqlərin, API-lərin və verilənlər bazası əsaslı məhsulların dizaynı və dəstəyi sahəsində 10+ illik təcrübəm var. Etibarlı, təhlükəsiz və dəstəklənə bilən arxitekturaya, SQL optimallaşdırmasına və production problemlərinin həllinə fokuslanıram.',
  stats: [['10+','illik təcrübə'],['4','verilənlər bazası'],['3','backend stack']],
  call: 'Zəng et', message: 'WhatsApp', addContact: 'Telefon kontaktlarına yadda saxla', vcard: 'vCard yüklə', cv: 'CV-ni yüklə',
  share: 'Kartı paylaş', copy: 'Linki kopyala', copied: 'Kopyalandı', theme: 'Qaranlıq rejimi dəyiş',
  tVcf: 'Kontakt faylı yükləndi', tOpen: 'Kontaktı saxlamaq üçün faylı açın', tLink: 'Kart linki kopyalandı',
  h: { about: 'Haqqında', contact: 'Əlaqə məlumatı', skills: 'Texniki bacarıqlar', exp: 'İş təcrübəsi', edu: 'Təhsil', langs: 'Dillər', proj: 'Layihələr' },
  labels: { phone: 'Telefon (İş)', wa: 'WhatsApp (İş)', email: 'E-poçt (İş)', li: 'LinkedIn', web: 'Vebsayt (Portfolio)', gh: 'GitHub', addr: 'Ünvan', bday: 'Doğum günü' },
  exp: [
    ['Təsisçi və Lead Software Engineer','SaaS gizli (Stealth) startap','Mərənd, ofisdə','Gizli inkişaf mərhələsindəki SaaS məhsulunun arxitektura, backend, verilənlər bazası dizaynı, infrastruktur və deployment işlərinə rəhbərlik edirəm. Laravel, MariaDB, Redis, Neo4j, Docker.'],
    ['Senior Backend Engineer','Gizli (Stealth) startap (EPOS platforması)','Təbriz, ofisdə','Restoran və takeaway bizneslər üçün POS, onlayn sifariş və kiosk backend-lərini C#, ASP.NET MVC və SQL Server ilə hazırlamış və dəstəkləmişəm.'],
    ['Full-Stack Web Developer','Müstəqil proqram tərtibatçısı','Mərənd, uzaqdan','Müştərilər üçün fərdi veb tətbiqləri və RESTful API-ləri PHP, Laravel və MariaDB/MySQL ilə başdan-sona təqdim etmişəm.']
  ],
  edu: [['Bakalavr, Kompüter proqram mühəndisliyi','İslam Azad Mərənd Universiteti','2011 – 2013'],['Orta ixtisas təhsili, Kompüter proqram mühəndisliyi','İslam Azad Beynəlxalq Culfa Universiteti','2008 – 2011']],
  langsList: [['Azərbaycan dili','Ana dili'],['Fars dili','Ana dili'],['İngilis dili','Məhdud iş səviyyəsi'],['Türk dili','Başlanğıc səviyyə']],
  proj: ['Bootstrap-RTL (arxiv)','Bootstrap v4.0–4.3 üçün fars və ərəb dilli interfeyslərə uyğun RTL (sağdan-sola) versiyası.'],
  footer: 'Yaradan Həmid Heydərinia. Bütün hüquqlar qorunur.'
},
azir: {
  first: 'حمید', last: 'حیدری‌نیا', company: 'SaaS گیزلی (Stealth) استارتاپ',
  title: 'ارشد بک‌اند مهندسی', sub: 'پایگاه داده مهندسی‌سی و SQL پرفورمانسی',
  loc: 'مرند، شرقی آذربایجان، ایران', bday: '۲۹ زومار آیی',
  bio: 'من ۱۰+ ایللیک تجربه‌ایله بک‌اند اپلیکیشنلارین، API-لرین و پایگاه داده‌یه ارتکاز ائدن سیستملرین طراحی‌سی، قورولماسی و ساخلانماسی اوزره ارشد بک‌اند مهندسی‌یم. ایمین، امنیتلی و ساخلانابیلن سیستملر قورماغا اودیاقلاشیرام.',
  stats: [['۱۰+','ایل تجربه'],['۴','پایگاه داده'],['۳','بک‌اند استک']],
  call: 'زنگ وور', message: 'WhatsApp', addContact: 'تلفونون مخاطبلرینه ساخلا', vcard: 'vCard یوکله', cv: 'CV یوکله',
  share: 'کارتی پایلاش', copy: 'لینکی کوپی ائت', copied: 'کوپی اولوندو', theme: 'گئجه/گوندوز',
  tVcf: 'مخاطب فایلی یوکلندی', tOpen: 'مخاطبی ساخلاماق اوچون فایلی آچین', tLink: 'کارت لینکی کوپی اولوندو',
  h: { about: 'حاقدا', contact: 'ایلتیشیم معلوماتی', skills: 'تکنیکی بیلیک‌لر', exp: 'ایش تجربه‌سی', edu: 'تحصیل', langs: 'دیللر', proj: 'پروژه‌لر' },
  labels: { phone: 'تلفن (ایش)', wa: 'WhatsApp (ایش)', email: 'ایمیل (ایش)', li: 'لینکدین پروفایلی', web: 'وئب‌سایت (نومونه‌ایشلر)', gh: 'GitHub', addr: 'یئر', bday: 'دوغوم گونو' },
  exp: [
    ['بنیان‌قویان و باش نرم‌افزار مهندسی','SaaS گیزلی (Stealth) استارتاپ','مرند، یئرینده','گیزلی مرحله‌ده اولان SaaS محصولونون معماری، بک‌اند، پایگاه داده، اینفراستروکتور و دپلوی ایشلرینه رهبرلیک ائدیرم. Laravel, MariaDB, Redis, Neo4j, Docker.'],
    ['ارشد بک‌اند مهندسی','گیزلی (Stealth) استارتاپ (EPOS پلتفورماسی)','تبریز، یئرینده','رستوران و تیک‌اوی بیزنسلری اوچون POS، آنلاین سیفاریش و کیوسک بک‌اندینی C#, ASP.NET MVC و SQL Server ایله گلیشدیرمیشم.'],
    ['فول‌استک وئب گلیشدیریجی','موستقیل نرم‌افزار گلیشدیریجی','مرند، اوزاقدان','مشتری‌لر اوچون وئب اپلیکیشنلار و RESTful API-لری PHP, Laravel و MariaDB/MySQL ایله اوج‌دان‌اوجا حاضرلامیشام.']
  ],
  edu: [['لیسانس، کامپیوتر نرم‌افزار مهندسلیی','ایسلامی آزاد اونیوئرسیته‌سی، مرند واحدی','۱۳۹۰ – ۱۳۹۲'],['کاردانی، کامپیوتر نرم‌افزار مهندسلیی','ایسلامی آزاد بئینلملل اونیوئرسیته‌سی، جولفا واحدی','۱۳۸۷ – ۱۳۸۹']],
  langsList: [['آذربایجان تورکجه‌سی','آنا دیلی'],['فارسجا','آنا دیلی'],['اینگیلیسجه','محدود ایش سویه‌سی'],['تورکیه تورکجه‌سی','ابتدایی سویه']],
  proj: ['Bootstrap-RTL (آرشیو)','Bootstrap-ین v4.0–4.3 نسخه‌لری اوچون فارس و عرب اینترفیسلره اویغون RTL (ساغدان‌صوله) نسخه.'],
  footer: 'یارادان حمید حیدری‌نیا. بوتون حاقلار قورونوب.'
},
fa: {
  first: 'حمید', last: 'حیدری‌نیا', company: 'استارتاپ SaaS (مرحله پنهان)',
  title: 'مهندس ارشد بک‌اند', sub: 'مهندسی پایگاه داده و بهینه‌سازی SQL',
  loc: 'مرند، آذربایجان شرقی، ایران', bday: '۲۹ شهریور',
  bio: 'بیش از ۱۰ سال تجربه در طراحی و نگهداری سیستم‌های بک‌اند، API و محصولات مبتنی بر پایگاه داده. تمرکزم بر معماری پایدار، امن و قابل‌نگهداری، بهینه‌سازی SQL و عیب‌یابی در محیط عملیاتی است.',
  stats: [['۱۰+','سال تجربه'],['۴','پایگاه داده'],['۳','استک بک‌اند']],
  call: 'تماس', message: 'واتس‌اپ', addContact: 'ذخیره در مخاطبین گوشی', vcard: 'دانلود vCard', cv: 'دانلود رزومه',
  share: 'اشتراک‌گذاری کارت', copy: 'کپی لینک', copied: 'کپی شد', theme: 'تغییر حالت تیره/روشن',
  tVcf: 'فایل مخاطب دانلود شد', tOpen: 'برای ذخیره مخاطب، فایل را باز کنید', tLink: 'لینک کارت کپی شد',
  h: { about: 'درباره', contact: 'اطلاعات تماس', skills: 'تخصص‌های فنی', exp: 'سوابق کاری', edu: 'تحصیلات', langs: 'زبان‌ها', proj: 'پروژه‌ها' },
  labels: { phone: 'تلفن (کاری)', wa: 'واتس‌اپ (کاری)', email: 'ایمیل (کاری)', li: 'لینکدین', web: 'وب‌سایت (نمونه‌کارها)', gh: 'گیت‌هاب', addr: 'موقعیت', bday: 'تاریخ تولد' },
  exp: [
    ['بنیان‌گذار و مهندس ارشد نرم‌افزار','استارتاپ SaaS (مرحله توسعه پنهان)','مرند، حضوری','رهبری معماری، بک‌اند، طراحی پایگاه داده، زیرساخت و استقرار یک محصول SaaS. Laravel، MariaDB، Redis، Neo4j و Docker.'],
    ['مهندس ارشد بک‌اند','استارتاپ (پلتفرم EPOS)','تبریز، حضوری','توسعه و نگهداری بک‌اند سیستم‌های POS، سفارش آنلاین و کیوسک برای رستوران‌ها با C#، ASP.NET MVC و SQL Server.'],
    ['توسعه‌دهنده وب فول‌استک','توسعه‌دهنده مستقل نرم‌افزار','مرند، دورکاری','طراحی و تحویل کامل وب‌اپلیکیشن‌ها و RESTful APIها برای مشتریان با PHP، Laravel و MariaDB/MySQL.']
  ],
  edu: [['کارشناسی، مهندسی نرم‌افزار کامپیوتر','دانشگاه آزاد اسلامی واحد مرند','۱۳۹۰ – ۱۳۹۲'],['کاردانی، مهندسی نرم‌افزار کامپیوتر','دانشگاه آزاد اسلامی واحد جلفا','۱۳۸۷ – ۱۳۸۹']],
  langsList: [['ترکی آذربایجانی','زبان مادری'],['فارسی','زبان مادری'],['انگلیسی','سطح کاری محدود'],['ترکی استانبولی','مقدماتی']],
  proj: ['Bootstrap-RTL (آرشیو)','نسخه راست‌به‌چپ Bootstrap (۴٫۰ تا ۴٫۳) برای رابط‌های فارسی و عربی.'],
  footer: 'ساخته‌شده توسط حمید حیدری‌نیا. تمامی حقوق محفوظ است.'
}
};

export function card() {
  return {
    lang: 'en', langs: LANGS, d: SHARED, copied: false, toast: '',
    icons: {
      phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
      mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6',
      globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
      pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
      chat: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
      download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
      share: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13',
      moon: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
      userPlus: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M22 11h-6',
      file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8',
      link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
      code: 'M16 18l6-6-6-6 M8 6l-6 6 6 6',
      cal: 'M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'
    },
    get t() { return T[this.lang]; },
    get cvUrl() { return 'https://hamidheidarinia.github.io/CV/' + LANGS[this.lang].cv + '/Hamid_Heidarinia.pdf'; },
    get contacts() {
      const d = this.d, l = this.t.labels;
      return [
        { icon: 'phone', label: l.phone, value: d.phone, href: 'tel:' + d.phone, ltr: true },
        { icon: 'chat', label: l.wa, value: d.phone, href: 'https://wa.me/' + d.wa, ltr: true },
        { icon: 'mail', label: l.email, value: d.email, href: 'mailto:' + d.email, ltr: true },
        { icon: 'link', label: l.li, value: 'linkedin.com/in/hamidheidarinia', href: d.linkedin, ltr: true },
        { icon: 'globe', label: l.web, value: 'hamidheidarinia.github.io', href: d.web, ltr: true },
        { icon: 'code', label: l.gh, value: 'github.com/hamidHeidarinia', href: d.github, ltr: true },
        { icon: 'pin', label: l.addr, value: this.t.loc, href: d.map },
        { icon: 'cal', label: l.bday, value: this.t.bday }
      ];
    },
    init() {
      document.documentElement.classList.toggle('dark', matchMedia('(prefers-color-scheme: dark)').matches);
      let l = new URLSearchParams(location.search).get('lang');
      if (!LANGS[l]) { try { l = localStorage.getItem('card-lang'); } catch (e) {} }
      if (!LANGS[l]) { const n = (navigator.language || 'en').toLowerCase(); l = n.startsWith('fa') ? 'fa' : n.startsWith('tr') ? 'tr' : n.startsWith('az') ? 'az' : 'en'; }
      this.setLang(l);
    },
    setLang(k) {
      this.lang = k;
      const L = LANGS[k], h = document.documentElement;
      h.lang = L.html; h.dir = L.dir;
      document.title = this.t.first + ' ' + this.t.last;
      try { localStorage.setItem('card-lang', k); } catch (e) {}
    },
    toggleDark() { document.documentElement.classList.toggle('dark'); },
    say(m) { this.toast = m; setTimeout(() => this.toast = '', 2400); },
    async share() {
      try { navigator.share ? await navigator.share({ title: this.t.first + ' ' + this.t.last, text: this.t.title, url: location.href }) : await this.copy(); } catch (e) {}
    },
    async copy() {
      try { await navigator.clipboard.writeText(location.href); } catch (e) {}
      this.copied = true; this.say(this.t.tLink); setTimeout(() => this.copied = false, 2000);
    },
    vcfBlob() {
      const d = this.d, t = this.t;
      const vcf = ['BEGIN:VCARD', 'VERSION:3.0',
        'N;CHARSET=utf-8:' + t.last + ';' + t.first + ';;;', 'FN;CHARSET=utf-8:' + t.first + ' ' + t.last,
        'ORG;CHARSET=utf-8:' + t.company, 'TITLE;CHARSET=utf-8:' + t.title,
        'TEL;TYPE=CELL,WORK:' + d.phone, 'EMAIL;TYPE=WORK:' + d.email,
        'URL:' + d.web, 'URL:' + d.linkedin,
        'ADR;TYPE=WORK;CHARSET=utf-8:;;' + t.loc + ';;;;', 'END:VCARD'].join('\r\n');
      return new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    },
    downloadVcard() {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(this.vcfBlob()); a.download = 'Hamid_Heidarinia.vcf';
      document.body.appendChild(a); a.click(); a.remove();
      this.say(this.t.tVcf);
    },
    addToContacts() {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (isIOS) { location.href = URL.createObjectURL(this.vcfBlob()); }
      else { this.downloadVcard(); this.say(this.t.tOpen); }
    }
  }
}
