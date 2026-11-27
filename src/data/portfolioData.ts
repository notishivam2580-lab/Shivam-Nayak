import type { Project, Service, ProcessStage, Testimonial, TechTool, StatItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Shivam Nayak',
  firstName: 'SHIVAM',
  lastName: 'NAYAK',
  role: 'DATA ANALYST',
  status: 'AVAILABLE FOR FREELANCE & FULL-TIME',
  headline: 'I AM SHIVAM NAYAK — TRANSLATING COMPLEX DATASETS INTO STRATEGIC INSIGHTS, PREDICTIVE MODELS & HIGH-IMPACT BI DASHBOARDS.',
  aboutHeading: 'I TRANSFORM DATA INTO ACTIONABLE INTELLIGENCE.',
  aboutBio: "I'm Shivam Nayak, a Data Analyst and business intelligence specialist decoding complex datasets into strategic insights and high-impact visual stories. I love extracting hidden patterns from raw numbers to engineer predictive decisions that empower organizations.",
  extendedBio: "With 1+ years of focused industry experience specializing in statistical analysis, automated ETL pipelines, predictive modeling, and executive dashboard design. Working across SQL, Python (Pandas, NumPy, Scikit-Learn), Power BI, and Tableau, I translate complex enterprise datasets into clear visual narratives and revenue-driving decisions.",
  email: 'notishivam2580@gmail.com',
  phone: '+91 7982762776',
  location: 'Remote Worldwide',
  availability: 'Open for Projects',
  socials: [
    { name: 'GitHub', url: 'https://github.com/', handle: '@shivamnayak' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/feed/', handle: 'shivam-nayak' }
  ]
};

export const STATS: StatItem[] = [
  { value: '01+', number: 1, suffix: '+', label: 'YEARS EXPERIENCE' },
  { value: '15+', number: 15, suffix: '+', label: 'PROJECTS COMPLETED' },
  { value: '10+', number: 10, suffix: '+', label: 'HAPPY CLIENTS' },
  { value: '03', number: 3, suffix: '', label: 'AWARDS WON' }
];

export const SERVICES: Service[] = [
  {
    id: 'exploratory-data-analysis',
    title: 'EXPLORATORY DATA ANALYSIS',
    shortDesc: 'Statistical profiling, pattern recognition, and data auditing to uncover critical business trends.',
    fullDesc: 'Transforming raw unstructured data into actionable insights through rigorous statistical profiling, outlier detection, hypothesis testing, and deep-dive correlation matrices.',
    iconName: 'TrendingUp',
    features: ['Statistical Distribution & Variance', 'Anomaly & Outlier Detection', 'Hypothesis & A/B Test Modeling', 'Correlation & Cohort Analysis'],
    deliverables: ['Comprehensive EDA Python Notebook', 'Executive Summary Insights Report', 'Data Quality & Imputation Scripts', 'Key Findings Presentation'],
    timeline: '1 - 2 Weeks'
  },
  {
    id: 'bi-interactive-dashboards',
    title: 'BI & INTERACTIVE DASHBOARDS',
    shortDesc: 'Executive-grade Power BI & Tableau dashboards with real-time KPI tracking and automated reporting.',
    fullDesc: 'Designing intuitive, high-impact business intelligence dashboards that convert millions of data points into interactive visual stories with automated daily refreshes and drill-down metrics.',
    iconName: 'BarChart',
    features: ['Power BI & Tableau Semantic Models', 'Dynamic KPI & Trend Telemetry', 'Automated Scheduled Refreshes', 'Cross-Filtering & Drill-Down Views'],
    deliverables: ['Published Interactive Dashboard', 'Optimized DAX / Calculated Fields', 'Executive User Access Guide', 'Automated Email Alert Triggers'],
    timeline: '2 - 3 Weeks'
  },
  {
    id: 'predictive-modeling-ml',
    title: 'PREDICTIVE MODELING & ML',
    shortDesc: 'Machine learning regression, classification, and forecasting models engineered for strategic foresight.',
    fullDesc: 'Leveraging Python, Scikit-Learn, and statistical forecasting to predict customer churn, revenue growth, demand fluctuations, and user behavioral patterns with measurable precision.',
    iconName: 'Cpu',
    features: ['Time-Series Forecasting (ARIMA/Prophet)', 'Customer Churn & LTV Prediction', 'Scikit-Learn ML Pipelines', 'Feature Importance & SHAP Insights'],
    deliverables: ['Trained ML Production Pipelines', 'Model Accuracy & Validation Specs', 'Automated Inference Scripts', 'Strategic Recommendations Roadmap'],
    timeline: '3 - 5 Weeks'
  },
  {
    id: 'sql-etl-pipelines',
    title: 'SQL & DATA ARCHITECTURE',
    shortDesc: 'High-performance SQL queries, automated ETL pipelines, and clean data warehouse modeling.',
    fullDesc: 'Architecting robust data transformation pipelines from raw ingestion to analytical data marts. Query optimization, schema normalization, and automated ETL workflows that ensure 99.9% data reliability.',
    iconName: 'Database',
    features: ['Complex SQL Query Optimization', 'Automated Python/Airflow ETL Workflows', 'Star/Snowflake Schema Architecture', 'Data Cleansing & Validation Guards'],
    deliverables: ['Optimized SQL Query Scripts', 'Automated ETL Pipeline Architecture', 'Data Dictionary & Entity Diagrams', 'Performance Benchmark Report'],
    timeline: '2 - 4 Weeks'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'employee-performance-payroll',
    title: 'EMPLOYEE PERFORMANCE',
    category: 'HR ANALYTICS',
    image: '/assets/proj_employee_performance.png',
    description: 'Interactive HR telemetry dashboard tracking workforce categories, payroll forecast, and MoM KPIs.',
    longDescription: 'An executive workforce intelligence dashboard visualizing $127K+ monthly payroll allocation, departmental distribution across Management, Logistics, and Production, working-time heatmaps, and radar performance metrics.',
    tags: ['Power BI', 'DAX', 'HR Analytics', 'Data Modeling'],
    year: '2025',
    client: 'Enterprise Workforce Group',
    role: 'Lead Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: '35% faster monthly payroll auditing'
  },
  {
    id: 'fy-2025-financial-expenses',
    title: 'FY 2025 EXPENSES DASHBOARD',
    category: 'FINANCIAL MODELING',
    image: '/assets/proj_financial_expenses.png',
    description: 'Advanced Excel financial model analyzing $353K spend across departments with dynamic slicers & budget variance.',
    longDescription: 'A comprehensive financial expense suite engineered in Advanced Excel. Features interactive department & monthly slicers, budget vs actual variance tracking ($409K budget, $56K remaining), payment method distribution, and 100% approval rate telemetry.',
    tags: ['Excel', 'Pivot Tables', 'Financial Modeling', 'Dynamic Slicers'],
    year: '2025',
    client: 'Corporate Finance Division',
    role: 'Financial Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: '100% budget transparency across 8 departments'
  },
  {
    id: 'blinkit-delivery-eda',
    title: 'BLINKIT DELIVERY & SALES EDA',
    category: 'EXPLORATORY EDA',
    image: '/assets/proj_blinkit_eda.png',
    description: 'In-depth grocery sales & quick-commerce logistics EDA analyzing 8,500+ SKUs across multiple outlet tiers.',
    longDescription: 'Comprehensive exploratory data analysis on Blinkit quick-commerce delivery operations. Cleaned and structured raw transactional records using Pandas, treated null values in item weight and visibility, and engineered statistical plots with Matplotlib and Seaborn to evaluate outlet sales correlation and delivery fleet efficiency.',
    tags: ['Pandas', 'Matplotlib', 'Seaborn', 'Python'],
    year: '2025',
    client: 'Quick-Commerce Analytics',
    role: 'Python & Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: 'Analyzed 8,500+ SKUs across 10 outlet tiers'
  },
  {
    id: 'data-storytelling-eda',
    title: 'BUSINESS DATA STORYTELLING',
    category: 'DATA STORYTELLING',
    image: '/assets/proj_data_storytelling.png',
    description: 'Statistical exploratory data analysis, market trend plots, and executive presentations built with Python & Seaborn.',
    longDescription: 'End-to-end data analytics and visual storytelling pipeline. Cleaned multi-source transactional and customer records with Pandas, engineered distribution plots, bar charts, and heatmaps using Matplotlib and Seaborn, and delivered clear executive presentations that translated raw metrics into high-impact business strategy.',
    tags: ['Pandas', 'Matplotlib', 'Seaborn', 'Python'],
    year: '2025',
    client: 'Strategic Advisory & Stakeholders',
    role: 'Data Analyst & Storyteller',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: 'Synthesized 50K+ data points into executive roadmap'
  },
  {
    id: 'ipl-sql-analysis-2008-2025',
    title: 'IPL (2008–2025) SQL ANALYSIS',
    category: 'SQL & DATABASE',
    image: '/assets/proj_ipl_sql.png',
    imagePosition: 'left 10%',
    description: 'Comprehensive ball-by-ball SQL queries & player performance analytics across 17 IPL seasons (2008–2025).',
    longDescription: 'Historical cricket database modeling and SQL query architecture analyzing ball-by-ball match data from 2008 to 2025. Executed advanced queries, CTEs, and aggregations on batter, bowler, and delivery telemetry to uncover strike rates, boundary distribution, economy rates, and match-winning performances across 1,000+ matches.',
    tags: ['SQL', 'MySQL', 'Database Queries', 'Sports Analytics'],
    year: '2025',
    client: 'IPL Historical Tournament Analytics',
    role: 'SQL & Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: 'Queried 250,000+ ball deliveries across 1,000+ matches'
  },
  {
    id: 'credit-card-sql-analysis',
    title: 'CREDIT CARD SQL ANALYSIS',
    category: 'SQL & DATABASE',
    image: '/assets/proj_credit_card_sql.png',
    imagePosition: 'left 10%',
    description: 'Relational database querying, bank product mapping & credit card portfolio segmentation in SQL.',
    longDescription: 'Banking database modeling and financial product query architecture analyzing multi-bank credit card portfolios. Built normalized schemas (`credit`, `cc`), engineered queries for cardholder offerings, bank filtering (HDFC Bank, ICICI, SBI), reward tier indexing, and credit line telemetry across retail banking offerings.',
    tags: ['SQL', 'MySQL', 'Database Queries', 'Financial Analytics'],
    year: '2025',
    client: 'Retail Banking & Financial Intelligence',
    role: 'SQL & Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: 'Mapped 50+ banking credit tiers with optimized queries'
  },
  {
    id: 'diversification-and-test-business',
    title: 'DIVERSIFICATION-AND-TEST-BUSINESS',
    category: 'FINANCIAL MODELING',
    image: '/assets/proj_diversification_business.png',
    description: 'Interactive Excel business diversification & test dashboard tracking ROI, unit economics, breakeven forecast, and equity share.',
    longDescription: 'A dark-themed strategic business intelligence and diversification dashboard built in Microsoft Excel. Tracks multi-project performance (Project-1 to Project-3), core KPIs (81% CR, 44% Margin, 55% KPI, 87% ROI), 12-period breakeven forecast, funnel conversion steps, age segmentation, product groups, unit economics (LTV, CAC, CRR, CAGR, ER), income vs. costs, and 82% equity share.',
    tags: ['Excel', 'Dashboard Design', 'Financial Modeling', 'KPI Tracking'],
    year: '2026',
    client: 'Business Strategy & Expansion',
    role: 'Excel & Financial Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: '87% ROI & 82% equity share tracked across 3 test projects'
  },
  {
    id: 'looker-studio-finance-analytics',
    title: 'FINANCE ANALYTICS DASHBOARD',
    category: 'FINANCIAL MODELING',
    image: '/assets/proj_looker_finance_analytics.jpg',
    imagePosition: 'left center',
    description: 'Interactive Looker Studio finance dashboard tracking ₹55.39M sales, 31.6M profit, cost of sales, and regional product performance.',
    longDescription: 'An interactive business intelligence and financial analytics dashboard built in Google Looker Studio connected to Sales data. Features regional filter controls, top-level KPI scorecards (₹55.39M Sales, 31.6M Profit, 23.8M Cost of Sales, 1.9M Unit Cost, 4.4M Price, 1.6K Products), profit breakdowns by country, product category, sub-category, and promotion, plus monthly Sales & Profit trends and quarterly Cost Analysis.',
    tags: ['Looker Studio', 'Financial Analytics', 'BI Dashboard', 'KPI Tracking'],
    year: '2026',
    client: 'Retail & Sales Finance',
    role: 'BI & Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: 'Tracked ₹55.39M sales & 31.6M profit across 1.6K products'
  },
  {
    id: 'looker-studio-general-overview',
    title: 'GENERAL OVERVIEW DASHBOARD',
    category: 'DATA STORYTELLING',
    image: '/assets/proj_looker_general_overview.png',
    imagePosition: 'left center',
    description: 'Interactive Looker Studio retail overview dashboard with Segment, Category & Region filters, order trends, and sales breakdowns.',
    longDescription: 'A multi-dimensional retail and order analytics dashboard built in Google Looker Studio. Features interactive Segment (Home Office, Corporate, Consumer), Category (Technology, Office Supplies, Furniture), and Region (West, South, East, Central) filter panels alongside Order by State, stacked Order by Category, monthly Order Trend line chart, and Sales by City, Category, and Region visualizations.',
    tags: ['Looker Studio', 'Sales Analytics', 'BI Dashboard', 'Interactive Filters'],
    year: '2026',
    client: 'Retail & Order Operations',
    role: 'BI & Data Analyst',
    demoUrl: '#demo',
    githubUrl: 'https://github.com',
    metrics: 'Interactive slicing across 3 segments, 3 categories & 4 regions'
  }
];

export const TECH_TOOLS: TechTool[] = [
  { name: 'Python', category: 'Programming', proficiency: 'Mastery' },
  { name: 'SQL', category: 'Database', proficiency: 'Mastery' },
  { name: 'Power BI', category: 'Business Intelligence', proficiency: 'Mastery' },
  { name: 'Tableau', category: 'Data Visualization', proficiency: 'Advanced' },
  { name: 'Excel', category: 'Spreadsheets', proficiency: 'Mastery' },
  { name: 'Pandas', category: 'Data Wrangling', proficiency: 'Mastery' },
  { name: 'NumPy', category: 'Numerical Computing', proficiency: 'Advanced' },
  { name: 'R', category: 'Statistics', proficiency: 'Proficient' },
  { name: 'PostgreSQL', category: 'Relational DB', proficiency: 'Advanced' },
  { name: 'Snowflake', category: 'Data Warehouse', proficiency: 'Advanced' },
  { name: 'Jupyter', category: 'Notebooks', proficiency: 'Mastery' },
  { name: 'Git', category: 'Version Control', proficiency: 'Advanced' }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'EXTRACT',
    description: 'Querying raw datasets from SQL databases, APIs, and cloud warehouses.',
    details: 'Scoping core business questions, gathering raw tables via PostgreSQL & APIs, and establishing clean data ingestion.',
    iconName: 'Database'
  },
  {
    step: '02',
    title: 'CLEAN',
    description: 'Data wrangling, missing value treatment, and automated Python ETL.',
    details: 'Handling null values, standardizing datatypes with Pandas & NumPy, and building validated structured schemas.',
    iconName: 'Filter'
  },
  {
    step: '03',
    title: 'ANALYZE',
    description: 'Statistical EDA, correlation testing, and identifying hidden patterns.',
    details: 'Uncovering distribution anomalies, statistical hypothesis testing, tracking growth metrics, and predictive trend modeling.',
    iconName: 'TrendingUp'
  },
  {
    step: '04',
    title: 'VISUALIZE',
    description: 'Crafting interactive Power BI, Tableau, and dynamic executive dashboards.',
    details: 'Designing intuitive KPI scorecards, drill-down reports, DAX measures, and visual storytelling tailored for leaders.',
    iconName: 'BarChart3'
  },
  {
    step: '05',
    title: 'IMPACT',
    description: 'Translating analytics into strategic decisions and measurable business ROI.',
    details: 'Presenting actionable recommendations, automated KPI tracking, and driving revenue growth and cost optimization.',
    iconName: 'Rocket'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'shubhamkar-vasit',
    quote: "Shivam transformed our raw student and learning analytics into high-impact Power BI dashboards. His data-driven insights on user drop-offs and course performance helped us optimize engagement by over 35%.",
    name: 'Mr. Shubhamkar Vasit',
    role: 'Founder',
    company: 'Adwordsify',
    avatar: '/assets/avatar_shubhamkar.jpg',
    rating: 5
  },
  {
    id: 'jatinder-joshi',
    quote: "Shivam is an exceptional data analyst with deep expertise in Advanced Excel and SQL. His automated spreadsheet models, reporting pipelines, and property telemetry streamlined our daily operations and sales forecasting.",
    name: 'Jatinder Joshi',
    role: 'Team Lead',
    company: 'MR.Homes',
    avatar: '/assets/avatar_jatinder.jpg',
    rating: 5
  }
];
