export const profile = {
  name: 'Amal Ghazwani',
  title: 'Data Analyst',
  tagline: 'Turning data into clear insights and decision-ready stories.',
  email: 'amal.s.ghazwani@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amal-ghazwani-4037432aa',
  github: 'https://github.com/amalghazwani',
};

export const skills = [
  'Microsoft Excel',
  'Power BI',
  'Data Cleaning',
  'Data Analysis',
  'Data Visualization',
  'Microsoft Word',
] as const;

export const experience = [
  {
    role: 'Institutional Performance Specialist',
    company: 'Ministry of Education',
    location: 'Al-Aydabi, Jazan',
    period: 'Dec 2025 – Jun 2026',
    summary: 'Managed academic records and student results, prepared administrative reports, and supported electronic operations using Excel, Word, and Noor.',
    roleAr: 'أخصائية أداء مؤسسي',
    summaryAr: 'إدارة السجلات الأكاديمية ونتائج الطالبات، وإعداد التقارير الإدارية، ودعم العمليات الإلكترونية باستخدام Excel وWord ونظام نور.',
  },
  {
    role: 'Travel Operations Coordinator',
    company: 'Saudia Airlines — Jazan',
    location: 'Jazan',
    period: 'May 2024 – Jul 2024',
    summary: 'Reviewed travel and operational data, organized Excel records, compared competitive fares, and worked with Amadeus for reservation and travel data.',
    roleAr: 'منسقة عمليات سفر',
    summaryAr: 'مراجعة بيانات الرحلات والعمليات، وتنظيم سجلات Excel، ومقارنة الأسعار التنافسية، والتعامل مع نظام Amadeus لبيانات الحجوزات والسفر.'
  },
] as const;

export const timeline = [
  {
    date: 'May – Jul 2024',
    type: 'experience',
    title: 'Travel Operations Coordinator',
    titleAr: 'منسقة عمليات سفر',
    detail: 'Saudia Airlines — Jazan',
    detailAr: 'الخطوط السعودية — جازان',
    summary: 'Reviewed travel and operational data, organized Excel records, compared competitive fares, and worked with Amadeus for reservation and travel data.',
    summaryAr: 'مراجعة بيانات الرحلات والعمليات، وتنظيم سجلات Excel، ومقارنة الأسعار التنافسية، والتعامل مع نظام Amadeus لبيانات الحجوزات والسفر.',
  },
  {
    date: 'Dec 2025 – Jun 2026',
    type: 'experience',
    title: 'Institutional Performance Specialist',
    titleAr: 'أخصائية أداء مؤسسي',
    detail: 'Ministry of Education — Al-Aydabi, Jazan',
    detailAr: 'وزارة التعليم — العيدابي، جازان',
    summary: 'Managed academic records and student results, prepared administrative reports, and supported electronic operations using Excel, Word, and Noor.',
    summaryAr: 'إدارة السجلات الأكاديمية ونتائج الطالبات، وإعداد التقارير الإدارية، ودعم العمليات الإلكترونية باستخدام Excel وWord ونظام نور.',
  },
] as const;

export type StatItem = {
  label: string;
  value: string;
};

export type Project = {
  name: string;
  tools: string[];
  description: string;
  stats?: StatItem[];
  image?: string;
  details?: {
    overview: string;
    analysis: string[];
    insights: { title: string; finding: string; recommendation: string }[];
  };
};

export const projects: Project[] = [
  {
    name: 'Retail Sales Performance Analysis',
    tools: ['Microsoft Excel'],
    description:
      'An exploratory analysis of synthetic retail sales data using Excel to evaluate revenue performance, product categories, sales channels, and returns.',
    image: '/projects/retail-sales.png',
    stats: [
      { label: 'Total Revenue', value: '$773,924.37' },
      { label: 'Order Lines', value: '7,000' },
      { label: 'Total Units', value: '11,853' },
      { label: 'Top Category', value: 'Electronics · $326,204.01' },
      { label: 'Top Channel', value: 'Web' },
      { label: 'Highest Return Rate', value: 'Apparel · 20.70%' },
    ],
  },

  {
    name: 'Adidas Sales Performance Analysis',
    tools: ['Microsoft Excel'],
    description:
      'An analysis of Adidas sales data using Excel to evaluate sales performance, profitability, products, regions, and sales channels.',
    image: '/projects/adidas-sales.png',
    stats: [
      { label: 'Total Sales', value: '$899.9M' },
      { label: 'Operating Margin', value: '42.30%' },
      { label: 'Transactions', value: '9,648' },
      { label: 'Top Product', value: "Men's Street Footwear" },
      { label: 'Top Region', value: 'West' },
      { label: 'Leading Channel', value: 'In-store · 39.63%' },
    ],
  },

  {
    name: 'Travel Analytics Dashboard',
    tools: ['Power BI'],
    description:
      'An interactive Power BI dashboard analyzing travel patterns, destinations, accommodation preferences, transportation, and travel costs.',
    image: '/projects/travel-dashboard.png',
    stats: [
      { label: 'Total Trips', value: '137' },
      { label: 'Destinations', value: '39' },
      { label: 'Avg. Trip Duration', value: '7.6 days' },
      { label: 'Total Travel Cost', value: '$258,325' },
      { label: 'Most Visited', value: 'Paris' },
      { label: 'Most Common Stay', value: 'Hotels · 44%' },
    ],
  },

  {
    name: 'Superstore Sales & Profit Analysis',
    tools: ['Microsoft Excel'],
    description:
      'An Excel dashboard exploring Superstore sales, profitability, and regional performance from 2014 to 2017.',
    image: '/projects/Superstore_Dashboard.jpg',
    details: {
      overview: 'This Excel dashboard reviews Superstore sales and profitability from 2014 to 2017. It brings together the sales and profit trend, sub-category performance, yearly sales by region, customer-segment results, and target achievement in one view.',
      analysis: [
        'Compared monthly sales and profit trends across 2014–2017 to understand how performance changed over time.',
        'Examined sales and profit across product sub-categories, including the Technology, Office Supplies, and Furniture groups.',
        'Compared annual sales across the Central, East, South, and West regions.',
        'Reviewed sales and profit across Consumer, Corporate, and Home Office segments, alongside target achievement.'
      ],
      insights: [
        {
          title: 'Sales recovered after the 2015 decline',
          finding: 'Sales fell 2.8% in 2015, from $484.2K to $470.5K, before recovering to $733.2K in 2017.',
          recommendation: 'Investigate the factors behind the 2015 decline and identify what supported the later recovery.'
        },
        {
          title: 'Sales are growing faster than profit',
          finding: 'In 2017, sales increased by 20.4%, while profit increased by 14.2% compared with 2016.',
          recommendation: 'Protect profit margins by reviewing discounts, pricing, and low-profit products.'
        },
        {
          title: 'Profitability differs across sub-categories',
          finding: 'Technology generated the highest category profit at $145.5K, while the Tables sub-category recorded a loss of $17.7K.',
          recommendation: 'Prioritize high-profit categories and review pricing, discounts, and costs for loss-making sub-categories.'
        },
        {
          title: 'Regional target performance is inconsistent',
          finding: 'In 2017, East, South, and West exceeded their targets. Central achieved 91.9% ($147,098 in sales against a $160,000 target).',
          recommendation: 'Investigate Central’s performance gap and learn from the approaches used in regions that exceeded their targets.'
        }
      ]
    },
    stats: [
      { label: 'Total Sales', value: '$2,297,200.86' },
      { label: 'Total Profit', value: '$286,397.02' },
      { label: 'Profit Margin', value: '12.47%' },
      { label: 'Target Achievement', value: '100.10%' },
      { label: 'Sales Growth vs 2016', value: '+20.4%' },
      { label: 'Profit Growth vs 2016', value: '+14.2%' },
      { label: 'Largest Sub-Category Loss', value: 'Tables · $17,725.48' },
      { label: 'Central Target Achievement', value: '91.9%' },
    ],
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const;
