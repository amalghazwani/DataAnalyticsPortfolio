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
  video?: string;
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
      'An exploratory Excel analysis of retail revenue, product categories, sales channels, and returns.',
    image: '/projects/retail-sales.png',
    video: '', // Add the walkthrough video path here when the recording is ready.
    details: {
      overview: 'This project analyzes 7,000 synthetic retail order lines in Excel to understand revenue performance, product demand, sales channels, and returned orders.',
      analysis: [
        'Prepared and reviewed the retail dataset, then summarized 7,000 order lines and 11,853 units.',
        'Compared revenue across product categories, sales channels, countries, and time periods.',
        'Reviewed return patterns to identify categories that may need closer attention.'
      ],
      insights: [
        {
          title: 'Electronics leads revenue',
          finding: 'Electronics generated the highest category revenue at $326,204.01.',
          recommendation: 'Continue monitoring Electronics performance and review the products and sales factors contributing to its revenue leadership.'
        },
        {
          title: 'Apparel has the highest return rate',
          finding: 'Apparel recorded the highest return rate at 20.70%.',
          recommendation: 'Investigate return reasons for Apparel products, including product descriptions, quality issues, and customer expectations.'
        },
        {
          title: 'Web is the leading sales channel',
          finding: 'The Web channel contributed the highest revenue among the sales channels in the analysis.',
          recommendation: 'Maintain the Web channel’s performance and compare channel-level trends to identify opportunities for improvement.'
        }
      ]
    },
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
      'An Excel analysis of Adidas sales, operating margin, product performance, regions, and sales channels.',
    image: '/projects/adidas-sales.png',
    video: '/projects/Adidas Sales_demo.mp4',
    details: {
      overview: 'This project uses Excel to review Adidas sales performance and profitability, with comparisons across products, regions, and sales channels.',
      analysis: [
        'Reviewed total sales, operating margin, and transaction volume.',
        'Compared product performance to identify the leading product category.',
        'Compared regional sales performance and the contribution of in-store, online, and other sales channels.'
      ],
      insights: [
        {
          title: 'Strong overall sales and operating margin',
          finding: 'The analysis recorded $899.9M in total sales and a 42.30% operating margin across 9,648 transactions.',
          recommendation: 'Continue monitoring both sales growth and operating margin to ensure revenue performance remains profitable.'
        },
        {
          title: 'Men’s Street Footwear is the leading product',
          finding: 'Men’s Street Footwear was the top-performing product in the analysis.',
          recommendation: 'Review the drivers behind this product’s performance and use them to inform inventory and product planning.'
        },
        {
          title: 'The West region and in-store channel lead',
          finding: 'The West was the top region, while In-store was the leading channel at 39.63%; Online had the smallest share.',
          recommendation: 'Study the factors supporting the West and in-store results, and assess opportunities to strengthen the online channel.'
        }
      ]
    },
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
      'A Power BI dashboard exploring trip patterns, destinations, accommodation preferences, and travel costs.',
    image: '/projects/travel-dashboard.png',
    video: '/projects/Travel Analytics _demo.mp4',
    details: {
      overview: 'This Power BI project explores 137 trips across 39 destinations, highlighting travel duration, destination popularity, accommodation preferences, and overall travel spending.',
      analysis: [
        'Summarized the number of trips, destinations, and average trip duration.',
        'Compared destination popularity and travel spending to identify leading destinations.',
        'Reviewed accommodation preferences and the contribution of accommodation to total travel costs.'
      ],
      insights: [
        {
          title: 'Paris leads visits and spending',
          finding: 'Paris was the most visited destination and also recorded the highest travel spending in the dataset.',
          recommendation: 'Review the cost drivers associated with Paris trips and compare them with other destinations before planning travel budgets.'
        },
        {
          title: 'Hotels are the most common accommodation',
          finding: 'Hotels represented 44% of accommodation choices and accommodation was the largest share of travel costs.',
          recommendation: 'Compare hotel costs with alternative accommodation options to identify potential savings while maintaining traveler preferences.'
        },
        {
          title: 'Trips average just over one week',
          finding: 'The dashboard covers 137 trips across 39 destinations, with an average duration of 7.6 days and total travel costs of $258,325.',
          recommendation: 'Use trip duration and destination-level spending together when setting budgets and comparing travel patterns.'
        }
      ]
    },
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
    video: '/projects/SuperStore_demo.mp4',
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
