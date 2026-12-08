export type Language = 'en' | 'ar';

export type TranslationSet = {
  nav: { home: string; about: string; experience: string; skills: string; process: string; projects: string; contact: string };
  hero: { name: string; professionalTitle: string; headline: string; description: string; processWords: string; education: string; projects: string; contact: string };
  about: { eyebrow: string; title: string; description: string; groupTitle: string; groupText: string; steps: { title: string; text: string }[] };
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
      professionalTitle: 'Aspiring Data Analyst',
      headline: 'Aspiring Data Analyst',
      description: 'I turn data into clear insights that support decisions. I build dashboards in Excel and Power BI using real-world data.',
      processWords: 'Cleaning · Analysis · Visualization and recommendations',
      education: 'B.Sc. in Management Information Systems, Jazan University',
      projects: 'View my projects',
      contact: 'Contact me',
    },
    about: {
      eyebrow: 'About',
      title: 'Making data easy to understand',
      description: 'I build dashboards and reports in Excel and Power BI that turn raw data into clear, useful insights.',
      groupTitle: 'How I work',
      groupText: 'Every project starts with a question. I explore the data to find what is happening, why it matters, and what can be improved.',
      steps: [
        { title: 'Clean and prepare the data', text: 'Turning messy data into clean tables that are ready to analyze.' },
        { title: 'Analyze and find patterns', text: 'Exploring the data to discover trends and what is worth acting on.' },
        { title: 'Present results in dashboards', text: 'Designing dashboards that are easy to read at a glance, with clear recommendations.' },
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
      professionalTitle: 'محللة بيانات طموحة',
      headline: 'محللة بيانات طموحة',
      description: 'أحوّل البيانات إلى رؤى واضحة تدعم القرار. أبني لوحات معلومات بـ Excel وPower BI باستخدام بيانات واقعية.',
      processWords: 'تنظيف البيانات | التحليل | التصوير والتوصيات',
      education: 'بكالوريوس نظم المعلومات الإدارية، جامعة جازان',
      projects: 'شاهد مشاريعي',
      contact: 'تواصل معي',
    },
    about: {
      eyebrow: 'نبذة عني',
      title: 'أجعل البيانات سهلة الفهم',
      description: 'أبني تقارير ولوحات معلومات باستخدام Excel وPower BI تحوّل البيانات الخام إلى رؤى واضحة ومفيدة.',
      groupTitle: 'كيف أعمل',
      groupText: 'يبدأ كل مشروع بسؤال. أستكشف البيانات لأفهم ما الذي يحدث، ولماذا يهم، وما الذي يمكن تحسينه.',
      steps: [
        { title: 'تنظيف البيانات وتجهيزها', text: 'أحوّل البيانات غير المرتبة إلى جداول نظيفة جاهزة للتحليل.' },
        { title: 'تحليل البيانات واكتشاف الأنماط', text: 'أستكشف البيانات لاكتشاف الاتجاهات وما يستحق اتخاذ إجراء.' },
        { title: 'عرض النتائج في لوحات المعلومات', text: 'أصمم لوحات سهلة القراءة بنظرة سريعة، مع توصيات واضحة.' },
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
