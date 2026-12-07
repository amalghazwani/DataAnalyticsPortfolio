export type Language = 'en' | 'ar';

export type TranslationSet = {
  nav: { home: string; about: string; experience: string; skills: string; process: string; projects: string; contact: string };
  hero: { name: string; professionalTitle: string; headline: string; description: string; processWords: string; education: string; projects: string; contact: string };
  about: { eyebrow: string; title: string; cardTitle: string; paragraphs: string[]; highlights: { title: string; text: string }[] };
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
      professionalTitle: 'Data Analyst | Management Information Systems Graduate',
      headline: 'Data Analyst | Management Information Systems Graduate',
      description: 'I turn data into clear insights that support decisions. I clean and analyze data, then present it through dashboards and actionable recommendations.',
      processWords: 'Cleaning · Analysis · Visualization and recommendations',
      education: 'B.Sc. in Management Information Systems, Jazan University',
      projects: 'View my projects',
      contact: 'Contact me',
    },
    about: {
      eyebrow: 'About',
      title: 'I turn numbers into clear stories',
      cardTitle: 'Clean data, clear dashboards, useful recommendations.',
      paragraphs: [
        "I'm a data analyst with a Management Information Systems degree from Jazan University. I use Excel and Power BI to turn raw data into reports and dashboards that help people make decisions.",
        'Every project starts with a question. I explore the data to uncover what’s happening, understand why it matters, and identify opportunities for improvement.',
      ],
      highlights: [
        { title: 'Cleaning and preparing data', text: 'Turning messy, unstructured data into clean tables that are ready to analyze.' },
        { title: 'Building dashboards', text: 'Designing dashboards that make trends and patterns easy to read at a glance.' },
        { title: 'Recommending next steps', text: 'Ending every project with clear recommendations that support decisions.' },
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
      home: 'الرئيسية', about: 'نبذة عني', experience: 'الخبرات والتعليم', skills: 'المهارات', process: 'طريقة عملي', projects: 'المشاريع', contact: 'لنتواصل',
    },
    hero: {
      name: 'أمل غزواني',
      professionalTitle: 'محللة بيانات | خريجة نظم المعلومات الإدارية',
      headline: 'محللة بيانات | خريجة نظم المعلومات الإدارية',
      description: 'أحوّل البيانات إلى رؤى واضحة تدعم اتخاذ القرار. أنظّف البيانات وأحللها، ثم أعرض النتائج من خلال لوحات معلومات وتوصيات قابلة للتطبيق.',
      processWords: 'تنظيف البيانات | التحليل | التصوير والتوصيات',
      education: 'بكالوريوس نظم المعلومات الإدارية، جامعة جازان',
      projects: 'شاهد مشاريعي',
      contact: 'لنتواصل',
    },
    about: {
      eyebrow: 'نبذة عني',
      title: 'أحوّل الأرقام إلى قصص واضحة',
      cardTitle: 'بيانات نظيفة، لوحات واضحة، وتوصيات مفيدة.',
      paragraphs: [
        'محللة بيانات، حاصلة على بكالوريوس نظم المعلومات الإدارية من جامعة جازان. أستخدم Excel وPower BI لتحويل البيانات الخام إلى تقارير ولوحات معلومات تساعد على اتخاذ القرار.',
        'يبدأ كل مشروع بسؤال. أستكشف البيانات لفهم ما يحدث، واكتشاف ما تعنيه النتائج، وتحديد فرص التحسين.',
      ],
      highlights: [
        { title: 'تنظيف البيانات وتجهيزها', text: 'أحوّل البيانات غير المرتبة إلى جداول نظيفة جاهزة للتحليل.' },
        { title: 'بناء لوحات المعلومات', text: 'أصمم لوحات تجعل الاتجاهات والأنماط واضحة من النظرة الأولى.' },
        { title: 'التوصية بالخطوات القادمة', text: 'أنهي كل مشروع بتوصيات واضحة تدعم القرار.' },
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
      eyebrow: 'لنتواصل', title: 'خلّنا نتواصل',
      description: 'عندك مشروع، فرصة عمل، أو استفسار؟ يسعدني نتواصل ونناقش كيف يمكنني المساعدة.',
      email: 'البريد الإلكتروني', linkedin: 'LinkedIn', github: 'GitHub',
    },
    footer: { copyright: 'جميع الحقوق محفوظة.' },
  },
};
