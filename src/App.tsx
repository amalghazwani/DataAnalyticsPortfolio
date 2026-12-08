import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Award, BarChart3, Database, FileSpreadsheet, FileText, Linkedin, Mail, Menu, Moon, PieChart, Search, Sparkle, Sun, WandSparkles, X } from 'lucide-react';
import { profile, skills, projects, type Project } from './data/content';
import { translations, type Language } from './data/translations';

const sections = ['home', 'about', 'certifications', 'skills', 'projects', 'contact'] as const;
type Section = typeof sections[number];


const certifications = [
  {
    file: 'tamheer-on-the-job-training.pdf',
    title: 'شهادة إتمام التدريب على رأس العمل',
    subtitle: 'On-the-Job Training Certificate of Completion',
    issuer: 'Human Resources Development Fund (HRDF)',
    issuerAr: 'صندوق تنمية الموارد البشرية (هدف)',
    detail: 'Institutional Performance Specialist · General Directorate of Education in Jazan',
    detailAr: 'أخصائية أداء مؤسسي · الإدارة العامة للتعليم بمنطقة جازان',
    type: 'Professional Training',
    typeAr: 'تدريب مهني',
  },
  {
    file: 'data-analytics-guided-learning-skillup-i.pdf',
    title: 'Data Analytics Guided Learning Experience',
    subtitle: 'SkillUp Online · IBM SkillsBuild',
    issuer: 'SkillUp Online & IBM SkillsBuild',
    issuerAr: 'SkillUp Online وIBM SkillsBuild',
    detail: '7 October – 31 December 2024',
    detailAr: '7 أكتوبر – 31 ديسمبر 2024',
    type: 'Guided Learning',
    typeAr: 'تعلّم موجّه',
  },
  {
    file: 'ibm-data-fundamentals.pdf',
    title: 'Data Fundamentals',
    subtitle: 'IBM SkillsBuild',
    issuer: 'IBM SkillsBuild',
    issuerAr: 'IBM SkillsBuild',
    detail: 'Issued 23 October 2024',
    detailAr: 'تاريخ الإصدار: 23 أكتوبر 2024',
    type: 'Certificate',
    typeAr: 'شهادة',
  },
  {
    file: 'tharaa-first-data-journey.pdf',
    title: 'The First Data Journey',
    subtitle: 'Introduction to Data Analysis',
    issuer: 'Tharaa',
    issuerAr: 'ثراء',
    detail: '15 training hours · Excel, Power BI, KPIs & career readiness',
    detailAr: '15 ساعة تدريبية · Excel وPower BI ومؤشرات الأداء والاستعداد المهني',
    type: 'Data Analytics',
    typeAr: 'تحليل البيانات',
  },
  {
    file: 'power-bi-data-analysis-visualization-workshop.pdf',
    title: 'Data Analysis and Visualization Using Power BI',
    subtitle: 'Workshop Attendance',
    issuer: 'Professional Association of Statisticians and Data Scientists',
    issuerAr: 'الجمعية المهنية للإحصائيين وعلماء البيانات',
    detail: '4 hours · 13 & 15 October 2025',
    detailAr: '4 ساعات · 13 و15 أكتوبر 2025',
    type: 'Workshop',
    typeAr: 'ورشة عمل',
  },
  {
    file: 'capm-project-management-training.pdf',
    title: 'CAPM Project Management Training',
    subtitle: 'Preparation Camp Attendance',
    issuer: 'Club of the College of Economics and Administration · King Abdulaziz University',
    issuerAr: 'نادي كلية الاقتصاد والإدارة · جامعة الملك عبدالعزيز',
    detail: '23 training hours · 19–23 November 2023',
    detailAr: '23 ساعة تدريبية · 19–23 نوفمبر 2023',
    type: 'Project Management',
    typeAr: 'إدارة المشاريع',
  },
  {
    file: 'fundamentals-of-artificial-intelligence.pdf',
    title: 'Fundamentals of Artificial Intelligence',
    subtitle: 'SDAIA',
    issuer: 'Saudi Data & AI Authority (SDAIA)',
    issuerAr: 'الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)',
    detail: 'Artificial intelligence fundamentals',
    detailAr: 'أساسيات الذكاء الاصطناعي',
    type: 'Artificial Intelligence',
    typeAr: 'الذكاء الاصطناعي',
  },
] as const;

const projectImageSrc = (image?: string) => `${import.meta.env.BASE_URL}${(image ?? '').replace(/^\/+/, '')}`;

const formatHighlights = (value: string) => {
  const highlightPattern = /(\$\s?\d[\d,]*(?:\.\d+)?(?:\s?[KMB])?|\d[\d,]*(?:\.\d+)?\s?%|\d[\d,]*(?:\.\d+)?\s?(?:ألف|مليون)\s?دولار|\d[\d,]*(?:\.\d+)?\s?دولار(?:ًا)?|Electronics|Apparel|Technology|Tables|Central|East|South|West|Paris|Hotels?|Men’s Street Footwear|In-store|Online|Web|Consumer|Corporate|Home Office|Superstore|الإلكترونكس|إلكترونيات|أباريل|التقنية|الجداول|المنطقة الوسطى|الشرقية|الغربية|الجنوبية|باريس|الفنادق|المتجر|الإنترنت|الويب)/gi;
  const isHighlight = new RegExp('^(?:' + highlightPattern.source + ')$', 'i');
  return value.split(highlightPattern).map((part, index) =>
    isHighlight.test(part) ? <strong key={index}>{part}</strong> : part
  );
};

const labels: Record<Section, { en: string; ar: string }> = {
  home: { en: 'Home', ar: 'الرئيسية' },
  about: { en: 'About', ar: 'نبذة' },
  certifications: { en: 'Certifications', ar: 'الشهادات' },
  skills: { en: 'Skills', ar: 'المهارات' },
  projects: { en: 'Projects', ar: 'المشاريع' },
  contact: { en: 'Contact', ar: 'تواصل' },
};

const projectArabic: Record<string, { name: string; description: string; labels: Record<string, string>; details?: NonNullable<Project['details']> }> = {
  'Retail Sales Performance Analysis': {
    name: 'تحليل أداء مبيعات التجزئة',
    description: 'تحليل باستخدام Excel لإيرادات التجزئة والفئات وقنوات البيع والمرتجعات.',
    details: {
      overview: 'يحلل المشروع 7,000 سطر طلبات تجزئة افتراضية باستخدام Excel لفهم الإيرادات والطلب على المنتجات وقنوات البيع والمرتجعات.',
      analysis: [
        'تجهيز البيانات ومراجعتها، ثم تلخيص 7,000 سطر طلبات و11,853 وحدة.',
        'مقارنة الإيرادات حسب فئات المنتجات وقنوات البيع والدول والفترات الزمنية.',
        'مراجعة أنماط المرتجعات لتحديد الفئات التي تستحق مزيدًا من المتابعة.'
      ],
      insights: [
        { title: 'فئة Electronics تتصدر الإيرادات', finding: 'حققت فئة Electronics أعلى إيرادات بين الفئات بقيمة 326,204.01 دولار.', recommendation: 'متابعة أداء الفئة ودراسة المنتجات والعوامل التي ساهمت في تصدرها للإيرادات.' },
        { title: 'ارتفاع معدل المرتجعات في Apparel', finding: 'سجلت فئة Apparel أعلى معدل مرتجعات بنسبة 20.70%.', recommendation: 'تحليل أسباب مرتجعات Apparel، مثل وصف المنتجات أو الجودة أو اختلاف توقعات العملاء.' },
        { title: 'قناة Web هي الأعلى', finding: 'حققت قناة Web أعلى إيرادات بين قنوات البيع في التحليل.', recommendation: 'الحفاظ على أداء القناة ومقارنة اتجاهات القنوات لتحديد فرص التحسين.' }
      ]
    },
    labels: { 'Total Revenue':'إجمالي الإيرادات', 'Order Lines':'عدد سطور الطلبات', 'Total Units':'إجمالي الوحدات', 'Top Category':'أعلى فئة', 'Top Channel':'أعلى قناة', 'Highest Return Rate':'أعلى معدل مرتجعات' },
  },
  'Adidas Sales Performance Analysis': {
    name: 'تحليل أداء مبيعات Adidas',
    description: 'تحليل باستخدام Excel لمبيعات Adidas وهامش التشغيل وأداء المنتجات والمناطق وقنوات البيع.',
    details: {
      overview: 'يستعرض المشروع أداء مبيعات Adidas وربحيتها باستخدام Excel، مع مقارنة النتائج حسب المنتجات والمناطق وقنوات البيع.',
      analysis: [
        'مراجعة إجمالي المبيعات وهامش التشغيل وعدد المعاملات.',
        'مقارنة أداء المنتجات لتحديد المنتج الأعلى أداءً.',
        'مقارنة أداء المناطق ومساهمة قنوات البيع داخل المتجر وعبر الإنترنت وغيرها.'
      ],
      insights: [
        { title: 'مبيعات قوية وهامش تشغيل مرتفع', finding: 'سجل التحليل مبيعات إجمالية بقيمة 899.9 مليون دولار وهامش تشغيل 42.30% عبر 9,648 معاملة.', recommendation: 'متابعة نمو المبيعات وهامش التشغيل معًا لضمان استمرار الأداء الربحي.' },
        { title: 'Men’s Street Footwear المنتج الأعلى', finding: 'ظهر منتج Men’s Street Footwear كأعلى المنتجات أداءً في التحليل.', recommendation: 'دراسة العوامل التي دعمت أداء المنتج والاستفادة منها في تخطيط المنتجات والمخزون.' },
        { title: 'المنطقة الغربية وقناة المتجر في الصدارة', finding: 'كانت West أعلى منطقة، بينما تصدرت قناة In-store بنسبة 39.63%، وكانت Online الأقل مساهمة.', recommendation: 'دراسة أسباب قوة المنطقة الغربية وقناة المتجر، وتقييم فرص تعزيز القناة الإلكترونية.' }
      ]
    },
    labels: { 'Total Sales':'إجمالي المبيعات', 'Operating Margin':'هامش التشغيل', 'Transactions':'المعاملات', 'Top Product':'أعلى منتج', 'Top Region':'أعلى منطقة', 'Leading Channel':'القناة الرائدة' },
  },
  'Travel Analytics Dashboard': {
    name: 'لوحة تحليلات السفر',
    description: 'لوحة Power BI لاستكشاف أنماط الرحلات والوجهات والإقامة وتكاليف السفر.',
    details: {
      overview: 'يستعرض مشروع Power BI عدد 137 رحلة عبر 39 وجهة، مع تحليل مدة الرحلات وشعبية الوجهات وتفضيلات الإقامة والإنفاق على السفر.',
      analysis: [
        'تلخيص عدد الرحلات والوجهات ومتوسط مدة الرحلة.',
        'مقارنة شعبية الوجهات والإنفاق لتحديد الوجهات الأبرز.',
        'مراجعة تفضيلات الإقامة ومساهمة تكاليفها في إجمالي تكلفة السفر.'
      ],
      insights: [
        { title: 'باريس تتصدر الزيارات والإنفاق', finding: 'كانت Paris الوجهة الأكثر زيارة، كما سجلت أعلى إنفاق على السفر ضمن البيانات.', recommendation: 'مراجعة العوامل التي ترفع تكلفة رحلات باريس ومقارنتها بالوجهات الأخرى عند إعداد الميزانيات.' },
        { title: 'الفنادق خيار الإقامة الأكثر شيوعًا', finding: 'مثّلت الفنادق 44% من خيارات الإقامة، وكانت الإقامة أكبر مساهم في تكاليف السفر.', recommendation: 'مقارنة تكاليف الفنادق ببدائل الإقامة لتحديد فرص التوفير مع مراعاة تفضيلات المسافرين.' },
        { title: 'متوسط مدة الرحلة 7.6 أيام', finding: 'يغطي التحليل 137 رحلة و39 وجهة، بمتوسط مدة 7.6 أيام وإجمالي تكاليف 258,325 دولارًا.', recommendation: 'استخدام مدة الرحلة والإنفاق حسب الوجهة معًا عند إعداد الميزانيات ومقارنة أنماط السفر.' }
      ]
    },
    labels: { 'Total Trips':'إجمالي الرحلات', 'Destinations':'الوجهات', 'Avg. Trip Duration':'متوسط مدة الرحلة', 'Total Travel Cost':'إجمالي تكلفة السفر', 'Most Visited':'الأكثر زيارة', 'Most Common Stay':'الإقامة الأكثر شيوعًا' },
  },
  'Superstore Sales & Profit Analysis': {
    name: 'تحليل مبيعات وأرباح Superstore',
    description: 'لوحة Excel تفاعلية لمتابعة أداء المبيعات والأرباح خلال الفترة 2014–2017.',
    details: {
      overview: 'تجمع لوحة Excel مؤشرات أداء Superstore خلال الفترة من 2014 إلى 2017 في عرض واحد، وتساعد على فهم اتجاه المبيعات والأرباح، وأداء الفئات الفرعية، ومقارنة المناطق وشرائح العملاء، ومتابعة تحقيق المستهدف.',
      analysis: [
        'مقارنة اتجاه المبيعات والأرباح شهريًا عبر السنوات من 2014 إلى 2017.',
        'تحليل المبيعات والأرباح حسب الفئات الفرعية للمنتجات ضمن Technology وOffice Supplies وFurniture.',
        'مقارنة المبيعات السنوية بين المناطق الأربع: Central وEast وSouth وWest.',
        'مراجعة أداء شرائح العملاء Consumer وCorporate وHome Office، إلى جانب مؤشر تحقيق المستهدف.'
      ],
      insights: [
        { title: 'نمو المبيعات أسرع من نمو الأرباح', finding: 'في 2017 ارتفعت المبيعات بنسبة 20.4%، بينما ارتفعت الأرباح بنسبة 14.2% مقارنة بعام 2016.', recommendation: 'حماية هوامش الربح من خلال مراجعة الخصومات والتسعير والمنتجات منخفضة الربحية.' },
        { title: 'تفاوت الربحية بين الفئات الفرعية', finding: 'حققت فئة Technology أعلى ربح على مستوى الفئات بقيمة 145.5 ألف دولار، بينما سجلت فئة Tables خسارة تقارب 17.7 ألف دولار.', recommendation: 'دعم الفئات الأعلى ربحية ومراجعة الأسعار والخصومات والتكاليف للفئات التي تسجل خسائر.' },
        { title: 'تفاوت تحقيق المستهدف بين المناطق', finding: 'في 2017 تجاوزت مناطق East وSouth وWest مستهدفاتها، بينما حققت Central نسبة 91.9% فقط؛ إذ بلغت مبيعاتها 147,098 دولارًا مقابل مستهدف 160,000 دولار.', recommendation: 'تحليل فجوة الأداء في Central والاستفادة من الممارسات التي ساعدت المناطق المتجاوزة للمستهدف.' }
      ]
    },
    labels: {
      'Total Sales':'إجمالي المبيعات',
      'Total Profit':'إجمالي الأرباح',
      'Profit Margin':'هامش الربح',
      'Target Achievement':'تحقيق المستهدف',
      'Sales Growth vs 2016':'نمو المبيعات مقارنة بـ 2016',
      'Profit Growth vs 2016':'نمو الأرباح مقارنة بـ 2016',
      'Largest Sub-Category Loss':'أكبر خسارة لفئة فرعية',
      'Central Target Achievement':'تحقيق مستهدف المنطقة الوسطى',
    },
  },
};


function CertificateViewer({ title, src, arabic, onClose }: { title: string; src: string; arabic: boolean; onClose: () => void }) {
  const pdfUrl = `${src}#toolbar=1&navpanes=0&view=FitH`;

  return (
    <div className="certificate-viewer-backdrop" role="presentation" onClick={onClose}>
      <section className="certificate-viewer" role="dialog" aria-modal="true" aria-label={title} onClick={event => event.stopPropagation()}>
        <div className="certificate-viewer-header">
          <h3>{title}</h3>
          <div className="certificate-viewer-controls">
            <a className="certificate-open-original" href={src} target="_blank" rel="noreferrer">
              {arabic ? 'فتح الشهادة' : 'Open certificate'}
            </a>
            <button type="button" onClick={onClose} aria-label={arabic ? 'إغلاق الشهادة' : 'Close certificate'}><X size={20}/></button>
          </div>
        </div>
        <div className="certificate-viewer-canvas">
          <iframe
            className="certificate-native-pdf"
            src={pdfUrl}
            title={title}
            loading="eager"
          />
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ eyebrow, title, description, arabic }: { eyebrow: string; title: string; description?: string; arabic?: boolean }) {
  return (
    <div className={arabic ? 'page-title rtl' : 'page-title'}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-description">{description}</p>}
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch { return 'en'; }
  });
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [footerMenuOpen, setFooterMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<{ title: string; src: string } | null>(null);

  const [showIntro, setShowIntro] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
  });
  const t = translations[language];
  const arabic = language === 'ar';

  useEffect(() => {
    // Always start the portfolio at the Hero when the page is reloaded or reopened.
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const returnToHome = () => {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    returnToHome();
    const frame = window.requestAnimationFrame(returnToHome);
    window.addEventListener('pageshow', returnToHome);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pageshow', returnToHome);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 1250);
    return () => window.clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    let frame = 0;
    const progressBar = document.querySelector<HTMLElement>('.scroll-progress > span');
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const root = document.documentElement;
        const scrollable = root.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
        progressBar?.style.setProperty('width', progress + '%');
        frame = 0;
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = arabic ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
    document.title = arabic ? 'أمل غزواني — محللة بيانات' : 'Amal Ghazwani — Data Analyst';
    try { localStorage.setItem('lang', language); } catch {}
  }, [language, arabic, theme]);

  useEffect(() => {
    const elements = sections.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('.inner-page'));
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id as Section);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] }
    );
    elements.forEach(el => observer.observe(el));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible', 'line-active');
        } else {
          // Reset the reveal state when the section leaves view so it animates again on re-entry.
          entry.target.classList.remove('is-visible', 'line-active');
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 24% 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));
    return () => { observer.disconnect(); revealObserver.disconnect(); };
  }, []);

  const scrollTo = (id: Section) => {
    setMenuOpen(false);
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const localizedProjects = useMemo(() => projects.map(project => {
    const ar = projectArabic[project.name];
    if (!arabic || !ar) return project;
    return {
      ...project,
      name: ar.name,
      description: ar.description,
      details: ar.details ?? project.details,
      stats: project.stats?.map(stat => ({ ...stat, label: ar.labels[stat.label] ?? stat.label })),
    };
  }), [arabic]);

  const selectedVideo = selectedProject?.video || null;

  return (
    <div className="site-shell landing-site" data-theme={theme}>
      <div className="scroll-progress" aria-hidden="true"><span /> </div>
      {showIntro && <div className="intro-screen" aria-hidden="true"><span className="intro-light-line" /></div>}
      <header className="site-nav">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo('home')} aria-label={arabic ? "الرئيسية" : "Home"}>
            <span className="brand-mark"><BarChart3 size={20} strokeWidth={2.2}/></span>
            <span className="brand-copy">
              <span className="brand-name">{arabic ? "أمل غزواني" : "Amal Ghazwani"}</span>
              <small>{arabic ? "ملف أعمال تحليل البيانات" : "Data Analytics Portfolio"}</small>
            </span>
          </button>

          <nav className={menuOpen ? "desktop-nav menu-open" : "desktop-nav"} aria-label={arabic ? "القائمة الرئيسية" : "Main navigation"}>
            {sections.map(id => (
              <button key={id} className={activeSection === id ? 'nav-link active' : 'nav-link'} onClick={() => scrollTo(id)}>
                {arabic ? labels[id].ar : labels[id].en}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-cv-link" href={`${import.meta.env.BASE_URL}cv/${arabic ? 'Amal_Ghazwani_CV_AR.pdf' : 'Amal_Ghazwani_CV_EN.pdf'}`} target="_blank" rel="noreferrer" aria-label={arabic ? 'السيرة الذاتية' : 'Curriculum Vitae'}>CV</a>
            <div className="language-switch" role="group" aria-label={arabic ? "اختيار اللغة" : "Choose language"}>
              <button className={language === 'en' ? 'language-option active' : 'language-option'} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button>
              <span aria-hidden="true">|</span>
              <button className={language === 'ar' ? 'language-option active' : 'language-option'} onClick={() => setLanguage('ar')} aria-pressed={language === 'ar'}>AR</button>
            </div>
            <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? (arabic ? 'تفعيل الوضع الفاتح' : 'Switch to light mode') : (arabic ? 'تفعيل الوضع الداكن' : 'Switch to dark mode')} title={theme === 'dark' ? (arabic ? 'الوضع الفاتح' : 'Light mode') : (arabic ? 'الوضع الداكن' : 'Dark mode')}>{theme === 'dark' ? <Moon size={17}/> : <Sun size={17}/>}</button>
            <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? (arabic ? "إغلاق القائمة" : "Close menu") : (arabic ? "فتح القائمة" : "Open menu")} aria-expanded={menuOpen} aria-controls="site-menu">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
          </div>

          {menuOpen && (
            <div className="mobile-panel" id="site-menu">
              {sections.map(id => (
                <button key={id} onClick={() => scrollTo(id)} className={activeSection === id ? 'mobile-link active' : 'mobile-link'}>
                  {arabic ? labels[id].ar : labels[id].en}
                </button>
              ))}
              <a className="mobile-link mobile-cv-link" href={`${import.meta.env.BASE_URL}cv/${arabic ? 'Amal_Ghazwani_CV_AR.pdf' : 'Amal_Ghazwani_CV_EN.pdf'}`} target="_blank" rel="noreferrer">CV</a>
            </div>
          )}
        </div>
      </header>

      <main className="page-main landing-main">
        <section id="home" className="hero-page landing-section hero-redesign" onPointerMove={event => {
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width) * 100}%`);
          event.currentTarget.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height) * 100}%`);
        }} onPointerLeave={event => {
          event.currentTarget.style.setProperty('--pointer-x', '50%');
          event.currentTarget.style.setProperty('--pointer-y', '50%');
        }}>
          <div className="hero-grid" />
          <div className="hero-glow glow-one" />
          <div className="hero-ribbon hero-ribbon-top" aria-hidden="true" />
          <div className="hero-ribbon hero-ribbon-bottom" aria-hidden="true" />
          <div className="hero-content page-container hero-content-redesign">
            <div className="hero-layout hero-layout-redesign">
              <div className={arabic ? 'hero-copy rtl' : 'hero-copy'}>
                <p className="hero-kicker"><Sparkle className="hero-kicker-icon" size={17} strokeWidth={1.7} /><span>{arabic ? 'ملف أعمال تحليل البيانات' : 'DATA ANALYTICS PORTFOLIO'}</span></p>
                <h1 className="hero-name-gradient">{arabic ? "أمل غزواني" : "Amal Ghazwani"}</h1>
                <p className="hero-headline" data-language={language}>{t.hero.headline}</p>
                <p className="hero-description" dir={arabic ? "rtl" : "ltr"}>{t.hero.description}</p>
                <div className="hero-buttons">
                  <button className="btn btn-primary" onClick={() => scrollTo('projects')}>{t.hero.projects}<ArrowDown size={16}/></button>
                  <button className="btn btn-outline" onClick={() => scrollTo('contact')}>{t.hero.contact}<ArrowUpRight size={15}/></button>
                </div>
                <div className="hero-specialties" aria-label={arabic ? 'التخصص والأدوات' : 'Role and tools'}>
                  <span><FileSpreadsheet size={16} strokeWidth={1.8}/>Excel</span>
                  <i aria-hidden="true"/>
                  <span><PieChart size={16} strokeWidth={1.8}/>Power BI</span>
                  <i aria-hidden="true"/>
                  <span><BarChart3 size={16} strokeWidth={1.8}/>{arabic ? 'لوحات المعلومات' : 'Dashboards'}</span>
                </div>
              </div>
              <div className="hero-stack-wrap" aria-label={arabic ? "طبقات تحليل البيانات" : "Data analytics layers"}>
                <div className="stack-aura" />
                <div className="stack-orbit stack-orbit-one" />
                <div className="stack-orbit stack-orbit-two" />
                <div className="stack-particle particle-one" />
                <div className="stack-particle particle-two" />
                <div className="stack-particle particle-three" />
                <div className="stack-layer stack-layer-visual">
                  <div className="stack-layer-content">
                    <span className="stack-layer-icon"><BarChart3 size={24}/></span>
                    <span className="stack-layer-title">{arabic ? 'تصور البيانات' : 'Data Visualization'}</span>
                    <span className="stack-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>
                  </div>
                </div>
                <div className="stack-layer stack-layer-analysis">
                  <div className="stack-layer-content">
                    <span className="stack-layer-icon"><Search size={24}/></span>
                    <span className="stack-layer-title">{arabic ? 'تحليل البيانات' : 'Data Analysis'}</span>
                    <svg className="stack-line-chart" viewBox="0 0 190 55" aria-hidden="true"><path d="M4 43 L35 32 L62 36 L91 16 L121 27 L151 9 L185 17" /><g><circle cx="35" cy="32" r="3"/><circle cx="91" cy="16" r="3"/><circle cx="151" cy="9" r="3"/></g></svg>
                  </div>
                </div>
                <div className="stack-layer stack-layer-clean">
                  <div className="stack-layer-content">
                    <span className="stack-layer-icon"><WandSparkles size={24}/></span>
                    <span className="stack-layer-title">{arabic ? 'تنظيف البيانات' : 'Data Cleaning'}</span>
                    <span className="stack-clean-rows" aria-hidden="true"><i/><i/><i/><i/></span>
                  </div>
                </div>
                <div className="stack-layer stack-layer-tools">
                  <div className="stack-layer-content">
                    <span className="stack-layer-icon"><FileSpreadsheet size={24}/></span>
                    <span className="stack-layer-title">Excel <b>+</b> Power BI</span>
                    <span className="stack-data-dots" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i}/>)}</span>
                  </div>
                </div>
                <span className="stack-caption">{arabic ? 'من البيانات إلى الرؤى' : 'FROM DATA TO INSIGHT'}</span>
              </div>
            </div>
          </div>
          <a className="hero-scroll-cue" href="#about"><span>{arabic ? 'اكتشفي المزيد' : 'SCROLL TO EXPLORE'}</span><ArrowDown size={15}/></a>
        </section>

        <section id="about" className="landing-section inner-page">
          <div className="page-container">
            <SectionTitle arabic={arabic} eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.paragraphs[0]}/>
            <div className="about-layout">
              <div className="feature-panel"><p className="quote">{t.about.cardTitle}</p><div className="line"/><p>{t.about.paragraphs[1]}</p></div>
              <div className="about-details">{t.about.highlights.map((item:any,i:number)=><div className="detail-row" key={item.title}><span>0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div>
            </div>
          </div>
        </section>

        <section id="certifications" className="landing-section inner-page certifications-section section-alt">
          <div className="page-container">
            <SectionTitle
              arabic={arabic}
              eyebrow={arabic ? 'الشهادات والإنجازات' : 'Certifications & Learning'}
              title={arabic ? 'رحلتي في التعلّم والتطوير' : 'Learning, Growth & Credentials'}
              description={arabic
                ? 'تعكس هذه الشهادات والبرامج جزءًا من رحلتي في تطوير مهاراتي في تحليل البيانات والتقنية والإدارة. وأحرص على مواصلة التعلم واستكشاف المعارف والأدوات الجديدة وتطبيقها عمليًا.'
                : 'These certificates and learning experiences reflect part of my growth in data analytics, technology, and professional practice. I remain committed to continuous learning, exploring new knowledge and tools, and applying them in practice.'}
            />
            <div className="certifications-intro">
              <span className="certifications-count"><span className="certifications-count-icon" aria-hidden="true"><Award size={21}/></span><strong>07</strong><small>{arabic ? 'شهادات وبرامج' : 'Certificates & Programs'}</small></span>
              <p>{arabic ? 'كل تجربة تعلّم تمثل خطوة جديدة في بناء المعرفة وتطبيقها.' : 'Every learning experience is another step toward building knowledge and putting it into practice.'}</p>
            </div>
            <div className="certifications-grid">
              {certifications.map((certificate, index) => (
                <button
                  type="button"
                  className="certification-card"
                  key={certificate.file}
                  onClick={() => setSelectedCertificate({
                    title: arabic ? certificate.title : (certificate.subtitle ? certificate.title : certificate.title),
                    src: projectImageSrc(`certificates/${certificate.file}`)
                  })}
                  aria-label={arabic ? `عرض شهادة ${certificate.title}` : `View certificate: ${certificate.title}`}
                >
                  <span className="certification-card-top">
                    <span className="certification-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="certification-type">{arabic ? certificate.typeAr : certificate.type}</span>
                    <span className="certification-open"><ArrowDown size={17}/></span>
                  </span>
                  <span className="certification-icon"><FileText size={23}/></span>
                  <span className="certification-copy">
                    <strong>{certificate.title}</strong>
                    <span className="certification-subtitle">{certificate.subtitle}</span>
                    <span className="certification-issuer">{arabic ? certificate.issuerAr : certificate.issuer}</span>
                    <span className="certification-detail">{arabic ? certificate.detailAr : certificate.detail}</span>
                  </span>
                  <span className="certification-card-footer">
                    <span>{arabic ? 'اضغطي لعرض الشهادة' : 'Click to view certificate'}</span>
                    <span className="certification-view-icon"><Search size={15}/></span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="landing-section inner-page">
          <div className="page-container">
            <SectionTitle arabic={arabic} eyebrow={t.skills.eyebrow} title={t.skills.title} description={arabic ? 'الأدوات والمهارات التي أستخدمها لتحويل البيانات إلى رؤى واضحة.' : 'The tools and skills I use to turn data into clear insights.'}/>
            <div className="skills-page-grid">{skills.map((skill:string,i:number)=>{
              const Icon=[FileSpreadsheet,BarChart3,WandSparkles,Search,PieChart,FileText][i] ?? BarChart3;
              const skillAr:Record<string,string>={'Data Cleaning':'تنظيف البيانات','Data Analysis':'تحليل البيانات','Data Visualization':'تصور البيانات'};
              const displaySkill=arabic ? (skillAr[skill] ?? skill) : skill;
              return <div className="skill-card-dark" key={skill}>
                <span className="skill-no">0{i+1}</span>
                <span className="skill-icon-tile"><Icon size={22}/></span>
                <h3>{displaySkill}</h3><p>{arabic ? 'بيانات وتحليلات' : 'Data & Insights'}</p>
              </div>;
            })}</div>
          </div>
        </section>

        <section id="projects" className="landing-section inner-page section-alt">
          <div className="page-container">
            <SectionTitle arabic={arabic} eyebrow={t.projects.eyebrow} title={t.projects.title} description={arabic ? 'نماذج عملية من أعمال تحليل البيانات والتصور البصري.' : 'Selected work across sales, retail, and travel analytics.'}/>
            <div className="projects-page-grid">{localizedProjects.map((project:Project,i:number)=>{ const cardSummary = project.name === 'تحليل مبيعات وأرباح Superstore' ? (arabic ? 'لوحة Excel لمتابعة المبيعات والأرباح والأداء حسب المنطقة.' : 'An Excel dashboard tracking sales, profit, and regional performance.') : project.description.split(/[.!؟]/)[0]; return <article className="project-card-dark" key={project.name}>
              <div className="project-image">
                <img src={projectImageSrc(project.image)} alt={project.name}/>
              </div>
              <div className="project-info">
                <div className="project-meta-row">
                  <div className="tool-row">{project.tools.map(tool=><span key={tool}>{tool}</span>)}</div>
                  <p className="project-number">0{i+1}</p>
                </div>
                <h2>{project.name}</h2>
                <p className="project-card-summary">{cardSummary}</p>
                <p className="project-hint">{arabic ? "للاطلاع على صورة لوحة المعلومات والتفاصيل كاملة، اختاري عرض المشروع." : "Open View Project to see the full dashboard image and details."}</p>
                <div className="stats-grid">{project.stats?.slice(0,3).map(stat=><div className="stat" key={stat.label}><small>{stat.label}</small><strong>{stat.value}</strong></div>)}</div>
                <button className="project-view-btn" onClick={() => setSelectedProject(project)}>{arabic ? "عرض المشروع" : "View Project"}<ArrowDown size={16}/></button>
              </div>
            </article>; })}</div>
          </div>
        </section>

        <section id="contact" className="landing-section inner-page">
          <div className="page-container">
            <SectionTitle arabic={arabic} eyebrow={t.contact.eyebrow} title={t.contact.title} description={t.contact.description}/>
            <div className="contact-page-grid">
              <a className="contact-card-dark" href={'mailto:' + profile.email}>
                <span className="contact-icon"><Mail size={19}/></span><div><small>{t.contact.email}</small><strong>{profile.email}</strong></div><ArrowUpRight size={16}/>
              </a>
              <a className="contact-card-dark" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="contact-icon"><Linkedin size={19}/></span><div><small>{t.contact.linkedin}</small><strong>amal-ghazwani</strong></div><ArrowUpRight size={16}/>
              </a>
              <a className="contact-card-dark contact-cv-card" href={`${import.meta.env.BASE_URL}cv/${arabic ? 'Amal_Ghazwani_CV_AR.pdf' : 'Amal_Ghazwani_CV_EN.pdf'}`} target="_blank" rel="noreferrer">
                <span className="contact-icon"><FileText size={19}/></span>
                <div>
                  <small>{arabic ? 'السيرة الذاتية' : 'Curriculum Vitae'}</small>
                  <strong>{arabic ? 'عرض السيرة الذاتية' : 'View CV'}</strong>
                </div><ArrowUpRight size={16}/>
              </a>
            </div>
          </div>
        </section>
      </main>

      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-label={selectedProject.name} onClick={event => event.stopPropagation()}>
            <button className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label={arabic ? "إغلاق" : "Close"}><X size={20}/></button>
            <div className={selectedVideo ? 'project-modal-media project-modal-media-video' : 'project-modal-image'}><div className="project-modal-image"><img src={projectImageSrc(selectedProject.image)} alt={selectedProject.name}/></div>{selectedVideo && <div className="project-modal-video"><video controls playsInline preload="metadata" aria-label={arabic ? 'عرض توضيحي للمشروع' : 'Project walkthrough'}><source src={projectImageSrc(selectedVideo)}/>{arabic ? 'متصفحك لا يدعم تشغيل الفيديو.' : 'Your browser does not support video playback.'}</video></div>}</div>
            <div className="project-modal-info">
              <div className="tool-row">{selectedProject.tools.map(tool=><span key={tool}>{tool}</span>)}</div>
              <h2>{selectedProject.name}</h2><p>{selectedProject.description}</p>
              {selectedProject.details && (
                <div className="project-detail-sections">
                  <section className="project-detail-section">
                    <h3>{arabic ? 'نبذة عن المشروع' : 'Project Overview'}</h3>
                    <p>{selectedProject.details.overview}</p>
                  </section>
                  <section className="project-detail-section">
                    <h3>{arabic ? 'ما الذي تم تحليله؟' : 'Analysis Performed'}</h3>
                    <ul>{selectedProject.details.analysis.map((item,index)=><li key={index}>{item}</li>)}</ul>
                  </section>
                  <section className="project-detail-section">
                    <h3>{arabic ? 'أهم النتائج والتوصيات' : 'Key Findings & Recommendations'}</h3>
                    <div className="project-insights">
                      {selectedProject.details.insights.map((insight,index)=>(
                        <article className="project-insight" key={index}>
                          <h4>{String(index+1).padStart(2,'0')} · {insight.title}</h4>
                          <p>{formatHighlights(insight.finding)}</p>
                          <p className="project-recommendation"><strong>{arabic ? 'التوصية:' : 'Recommendation:'}</strong> {formatHighlights(insight.recommendation)}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                </div>
              )}
              {selectedProject.image === '/projects/adidas-sales.png' && (
                <section className="project-certificates">
                  <div className="project-certificates-heading">
                    <span className="project-certificates-icon"><FileText size={19}/></span>
                    <div>
                      <h3>{arabic ? 'شهادات المشروع' : 'Project Certificates'}</h3>
                      <p>{arabic ? 'شهادات المشاركة وإتمام مشروع Adidas' : 'Certificates of participation and project completion'}</p>
                    </div>
                  </div>
                  <div className="project-certificates-grid">
                    <button type="button" className="project-certificate-card" onClick={() => setSelectedCertificate({ title: arabic ? 'شهادة إتمام المشروع' : 'Project Completion Certificate', src: projectImageSrc('projects/adidas project completion certificate.pdf') })}>
                      <span className="project-certificate-number">01</span>
                      <span className="project-certificate-copy">
                        <strong>{arabic ? 'شهادة إتمام المشروع' : 'Project Completion Certificate'}</strong>
                        <small>{arabic ? 'عرض الشهادة كاملة' : 'View full certificate'}</small>
                      </span>
                      <Search size={17}/>
                    </button>
                    <button type="button" className="project-certificate-card" onClick={() => setSelectedCertificate({ title: arabic ? 'شهادة الحضور' : 'Attendance Certificate', src: projectImageSrc('projects/adidas attendance certificate.pdf') })}>
                      <span className="project-certificate-number">02</span>
                      <span className="project-certificate-copy">
                        <strong>{arabic ? 'شهادة الحضور' : 'Attendance Certificate'}</strong>
                        <small>{arabic ? 'عرض الشهادة كاملة' : 'View full certificate'}</small>
                      </span>
                      <Search size={17}/>
                    </button>
                  </div>
                </section>
              )}
              <div className="modal-stats">{selectedProject.stats?.map(stat=><div className="stat" key={stat.label}><small>{stat.label}</small><strong>{stat.value}</strong></div>)}</div>
            </div>
          </section>
        </div>
      )}
      {selectedCertificate && <CertificateViewer title={selectedCertificate.title} src={selectedCertificate.src} arabic={arabic} onClose={() => setSelectedCertificate(null)} />}
      <footer className="footer">
        <div className="footer-action-row">
          <div className="footer-socials" aria-label={arabic ? 'روابط التواصل' : 'Social links'}>
            <a href={'mailto:' + profile.email} aria-label="Email"><Mail size={19}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>
          </div>
          <button className="footer-menu-toggle" type="button" aria-label={arabic ? 'فتح روابط التنقل' : 'Open navigation links'} aria-expanded={footerMenuOpen} onClick={() => setFooterMenuOpen(open => !open)}>
            {footerMenuOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
        {footerMenuOpen && (
          <nav className="footer-nav" aria-label={arabic ? 'روابط التنقل' : 'Footer navigation'}>
            {sections.map(section => (
              <button key={section} type="button" onClick={() => { scrollTo(section); setFooterMenuOpen(false); }}>
                {arabic ? labels[section].ar : labels[section].en}
              </button>
            ))}
          </nav>
        )}
        <button className="footer-top" onClick={() => scrollTo('home')} aria-label={arabic ? 'العودة إلى الأعلى' : 'Back to top'}>
          <span className="footer-top-link">{arabic ? 'العودة للأعلى' : 'Back to top'}<ArrowUp size={15}/></span>
        </button>
        <p className="footer-rights">© {new Date().getFullYear()} {t.footer.copyright}</p>
      </footer>
    </div>
  );
}
