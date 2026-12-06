export type Language = 'en' | 'ar';

export type TranslationSet = {
  nav: { home: string; about: string; experience: string; skills: string; process: string; projects: string; contact: string };
  hero: { name: string; professionalTitle: string; headline: string; description: string; processWords: string; education: string; projects: string; contact: string };
  about: { eyebrow: string; title: string; paragraphs: string[]; highlights: { title: string; text: string }[] };
  experience: { eyebrow: string; title: string; },
  skills: { eyebrow: string; title: string };
  process: { eyebrow: string; title: string; steps: { number: string; title: string; description: string }[] };
  projects: { eyebrow: string; title: string; filters: { all: string; excel: string; powerBI: string }; caseStudy: string; keyMetrics: string; viewCaseStudy: string; noProjects: string };
  contact: { eyebrow: string; title: string; description: string; email: string; linkedin: string; github: string };
  footer: { copyright: string };
};

export const translations: Record<Language, TranslationSet> = {
  en: {
    nav: {
      home: 'Home', about: 'About', experience: 'Experience', skills: 'Skills', process: 'How I Work', projects: 'Projects', contact: 'Contact',
    },
    hero: {
      name: 'Amal Ghazwani',
      professionalTitle: 'Data Analyst | Excel · Power BI',
      headline: 'I turn data into insights that support decisions',
      description: 'I use Excel and Power BI to clean and analyze data, then turn the results into clear visualizations, dashboards, and actionable recommendations.',
      processWords: 'Cleaning · Analysis · Visualization and recommendations',
      education: 'B.Sc. in Management Information Systems, Jazan University',
      projects: 'View my projects',
      contact: 'Contact me',
    },
    about: {
      eyebrow: 'About',
      title: 'I turn numbers into clear stories',
      paragraphs: [
        'I hold a Bachelor’s degree in Management Information Systems from Jazan University and have a strong interest in data analytics. I use Microsoft Excel and Power BI to analyze data, prepare reports, and build dashboards. I also work on hands-on projects to develop my skills in data cleaning, analysis, and visualization, turning data into clear insights.',
        'I am committed to continuously developing my skills through learning and practical experience with diverse projects. My goal is to use data analytics to provide insights that support performance understanding and informed decision-making.',
      ],
      highlights: [
        { title: 'Turning raw data into insight', text: 'Cleaning messy, unstructured data and shaping it into something clear and understandable.' },
        { title: 'Building dashboards', text: 'Designing dashboards that make trends and patterns easy to read at a glance.' },
        { title: 'Supporting decisions', text: 'Presenting findings as decision-ready stories that support data-driven choices.' },
      ],
    },
    experience: { eyebrow: 'Professional Experience', title: 'Where I’ve applied my skills' },
    skills: { eyebrow: 'Skills', title: 'Tools and strengths' },
    process: {
      eyebrow: 'How I Work',
      title: 'From raw data to clear insight',
      steps: [
        { number: '01', title: 'Understand', description: 'Understand the data, the business context, and the questions that need to be answered.' },
        { number: '02', title: 'Clean', description: 'Prepare the data by checking missing values, duplicates, inconsistencies, and data quality.' },
        { number: '03', title: 'Analyze', description: 'Explore patterns, trends, and relationships to turn raw data into meaningful insights.' },
        { number: '04', title: 'Visualize', description: 'Build clear visualizations and dashboards that make findings easy to understand and use.' },
      ],
    },
    projects: {
      eyebrow: 'Projects', title: 'Selected work',
      filters: { all: 'All', excel: 'Excel', powerBI: 'Power BI' },
      caseStudy: 'Project', keyMetrics: 'Key Metrics', viewCaseStudy: 'View Project', noProjects: 'No projects found for this filter.',
    },
    contact: {
      eyebrow: 'Contact', title: 'Get in touch',
      description: 'I’d love to hear from you about job opportunities or data project collaborations.',
      email: 'Email', linkedin: 'LinkedIn', github: 'GitHub',
    },
    footer: { copyright: 'All rights reserved.' },
  },

  ar: {
    nav: {
      home: 'الرئيسية', about: 'نبذة عني', experience: 'الخبرات والتعليم', skills: 'المهارات', process: 'طريقة عملي', projects: 'المشاريع', contact: 'تواصل معي',
    },
    hero: {
      name: 'أمل غزواني',
      professionalTitle: 'محللة بيانات | Excel · Power BI',
      headline: 'أحوّل البيانات إلى رؤى تدعم القرار',
      description: 'أستخدم Excel وPower BI لتنظيف البيانات وتحليلها، ثم تحويل النتائج إلى تصورات ولوحات معلومات واضحة وتوصيات قابلة للتطبيق.',
      processWords: 'تنظيف البيانات | التحليل | التصوير والتوصيات',
      education: 'بكالوريوس نظم المعلومات الإدارية، جامعة جازان',
      projects: 'شاهد مشاريعي',
      contact: 'تواصلي معي',
    },
    about: {
      eyebrow: 'نبذة عني',
      title: 'أحوّل الأرقام إلى قصص واضحة',
      paragraphs: [
        'حاصلة على بكالوريوس نظم المعلومات الإدارية من جامعة جازان، ومهتمة بمجال تحليل البيانات. أستخدم Microsoft Excel وPower BI في تحليل البيانات، وإعداد التقارير ولوحات المعلومات، وأعمل على مشاريع تطبيقية لتطوير مهاراتي في تنظيف البيانات وتحليلها وتصويرها وتحويلها إلى رؤى واضحة.',
        'أحرص على تطوير مهاراتي بشكل مستمر من خلال التعلم والتطبيق العملي على مشاريع متنوعة، وأسعى إلى توظيف مهارات تحليل البيانات في تقديم رؤى تدعم فهم الأداء واتخاذ القرارات.',
      ],
      highlights: [
        { title: 'تحويل البيانات الخام إلى رؤى', text: 'تنظيف البيانات غير المرتبة وغير المنظمة وتشكيلها بطريقة واضحة وسهلة الفهم.' },
        { title: 'بناء لوحات المعلومات', text: 'تصميم لوحات معلومات تجعل الاتجاهات والأنماط سهلة القراءة والفهم من النظرة الأولى.' },
        { title: 'دعم اتخاذ القرار', text: 'عرض النتائج كقصص واضحة تساعد على اتخاذ قرارات مبنية على البيانات.' },
      ],
    },
    experience: { eyebrow: 'الخبرات العملية', title: 'خبراتي في تطبيق مهاراتي' },
    skills: { eyebrow: 'المهارات', title: 'الأدوات ونقاط القوة' },
    process: {
      eyebrow: 'طريقة عملي',
      title: 'من البيانات الخام إلى الرؤية الواضحة',
      steps: [
        { number: '01', title: 'الفهم', description: 'فهم البيانات وسياق العمل والأسئلة التي نحتاج إلى الإجابة عنها.' },
        { number: '02', title: 'التنظيف', description: 'تجهيز البيانات من خلال التحقق من القيم المفقودة والتكرار والتناقضات وجودة البيانات.' },
        { number: '03', title: 'التحليل', description: 'استكشاف الأنماط والاتجاهات والعلاقات لتحويل البيانات الخام إلى رؤى ذات معنى.' },
        { number: '04', title: 'التصور', description: 'بناء تصورات ولوحات معلومات واضحة تجعل النتائج سهلة الفهم والاستخدام.' },
      ],
    },
    projects: {
      eyebrow: 'المشاريع', title: 'أعمال مختارة',
      filters: { all: 'الكل', excel: 'Excel', powerBI: 'Power BI' },
      caseStudy: 'مشروع', keyMetrics: 'أهم المؤشرات', viewCaseStudy: 'عرض المشروع', noProjects: 'لا توجد مشاريع لهذا الفلتر.',
    },
    contact: {
      eyebrow: 'تواصل معي', title: 'خلّنا نتواصل',
      description: 'عندك مشروع، فرصة عمل، أو استفسار؟ يسعدني نتواصل ونناقش كيف يمكنني المساعدة.',
      email: 'البريد الإلكتروني', linkedin: 'LinkedIn', github: 'GitHub',
    },
    footer: { copyright: 'جميع الحقوق محفوظة.' },
  },
};
