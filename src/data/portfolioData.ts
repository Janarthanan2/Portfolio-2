export interface HeroMetric {
  value: string;
  label: string;
  context: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  phaseLabel: string;
  badgeLabel: string;
  subtitle: string;
  description: string;
  tools: string[];
  outcome: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  projectTitle: string;
  stack: string[];
  highlights: string[];
  pipelineStages: PipelineStage[];
}

export type ProjectCategory = 'Power BI & Analytics' | 'Machine Learning';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  visualType: 'ecommerce' | 'churn' | 'funnel';
  summary: string;
  details: string[];
  metricsOrDrivers: string[];
  stack: string[];
  githubUrl: string;
}

export type SkillGroupFilter =
  | 'All'
  | 'AI & ML'
  | 'Data & BI'
  | 'Engineering & Cloud'
  | 'CS & Soft Skills';

export interface SkillCategory {
  id: string;
  name: string;
  group: Exclude<SkillGroupFilter, 'All'>;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  scores: string[];
  highlight: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  tag: string;
  detail: string;
}

export const profile = {
  name: 'Janarthanan V K',
  monogram: 'JVK.',
  role: 'Data Science & AI Graduate',
  availabilityBadge: 'B.Tech AI & Data Science · Class of 2026',
  summary:
    'Data Science graduate with a strong foundation in Python, machine learning, and data analytics. During my internship, I fine-tuned a DistilBERT model to classify financial transactions, and I enjoy turning raw data into clear, actionable insights through predictive models and Power BI dashboards.',
  email: 'janartanan47@gmail.com',
  phone: '+91 84383 73774',
  linkedinUrl: 'https://linkedin.com/in/janarthananvk-57b9b3256',
  linkedinLabel: 'linkedin.com/in/janarthananvk',
  githubUrl: 'https://github.com/janarthanan2',
  githubLabel: 'github.com/janarthanan2',
  resumePath: '/Janarthanan-VK-Data-Science-Resume.docx',
  resumeFilename: 'Janarthanan-VK-Data-Science-Resume.docx',
};

export const heroMetrics: HeroMetric[] = [
  {
    value: '92%',
    label: 'Classification Accuracy',
    context: 'Fine-tuned DistilBERT on financial transactions',
  },
  {
    value: '+15%',
    label: 'Performance Lift',
    context: 'Via preprocessing & data augmentation',
  },
  {
    value: '10,000+',
    label: 'Records Processed',
    context: 'Cleaned & augmented with Pandas and NumPy',
  },
  {
    value: '8.27 / 10',
    label: 'B.Tech AI & DS CGPA',
    context: 'Saveetha Engineering College (2022–2026)',
  },
];

export const experience: ExperienceItem = {
  role: 'Machine Learning Intern',
  company: 'Arjun Vision Tech Solution',
  period: 'June 2024 – July 2024',
  projectTitle: 'Financial Transaction Classification using NLP',
  stack: ['Python', 'DistilBERT', 'Pandas', 'NumPy', 'Scikit-learn'],
  highlights: [
    'Built an end-to-end data science pipeline, from data cleaning and EDA to model training, that classifies financial transactions with 92% accuracy using a fine-tuned DistilBERT model.',
    'Improved model performance by 15% through preprocessing and augmenting 10,000+ records with Pandas and NumPy, and evaluated results using precision, recall, and F1-score.',
  ],
  pipelineStages: [
    {
      id: 'eda',
      step: '01',
      title: 'Data Cleaning & EDA',
      phaseLabel: 'Ingestion & EDA',
      badgeLabel: 'EDA',
      subtitle: 'Raw Transaction Text Auditing',
      description:
        'Inspected noisy financial transaction descriptions, normalized text formatting, removed malformed entries, and analyzed class distributions prior to modeling.',
      tools: ['Python', 'Pandas', 'EDA'],
      outcome: 'Clean baseline dataset ready for feature & text preprocessing',
    },
    {
      id: 'augment',
      step: '02',
      title: 'Preprocessing & Augmentation',
      phaseLabel: 'Data Augmentation',
      badgeLabel: '10k+ · +15%',
      subtitle: '10,000+ Financial Records',
      description:
        'Structured and augmented over 10,000 transaction records with Pandas and NumPy to strengthen underrepresented categories and reduce variance.',
      tools: ['Pandas', 'NumPy', 'Data Augmentation'],
      outcome: '+15% model performance improvement over baseline',
    },
    {
      id: 'distilbert',
      step: '03',
      title: 'DistilBERT Fine-Tuning',
      phaseLabel: 'Transformer Training',
      badgeLabel: 'DistilBERT',
      subtitle: 'Transformer Sequence Classification',
      description:
        'Tokenized transaction narratives and fine-tuned a DistilBERT transformer model in Python to learn contextual signals across financial categories.',
      tools: ['DistilBERT', 'NLP', 'Python'],
      outcome: 'Domain-adapted classifier for financial transaction text',
    },
    {
      id: 'evaluate',
      step: '04',
      title: 'Model Evaluation',
      phaseLabel: 'Model Validation',
      badgeLabel: '92% Acc',
      subtitle: 'Precision, Recall & F1-Score',
      description:
        'Validated model generalization across held-out test splits using Scikit-learn classification metrics—tracking accuracy alongside per-class precision, recall, and F1-score.',
      tools: ['Scikit-learn', 'Precision / Recall', 'F1-Score'],
      outcome: '92% classification accuracy verified across evaluation metrics',
    },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: 'ecommerce-sales-dashboard',
    title: 'E-Commerce Sales Analytics Dashboard',
    category: 'Power BI & Analytics',
    visualType: 'ecommerce',
    summary:
      'Interactive Power BI dashboard built to analyse e-commerce sales performance, revenue trends, product quality, and customer purchasing behaviour.',
    details: [
      'Developed an interactive Power BI dashboard to analyse e-commerce sales performance, revenue trends, product quality, and customer purchasing behaviour.',
      'Implemented DAX measures and interactive visualizations to track key performance indicators, including total revenue, profit, orders, average order value, return rate, and cancellation rate across regions, products, and sales channels.',
    ],
    metricsOrDrivers: [
      'Total Revenue',
      'Profit',
      'Orders',
      'Average Order Value',
      'Return Rate',
      'Cancellation Rate',
    ],
    stack: ['Power BI', 'DAX', 'Data Modeling', 'KPI Design', 'Business Intelligence'],
    githubUrl: 'https://github.com/janarthanan2',
  },
  {
    id: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning',
    visualType: 'churn',
    summary:
      'Predictive classification pipeline comparing Logistic Regression, Random Forest, and XGBoost to identify customers likely to stop purchasing.',
    details: [
      'Built classification models (Logistic Regression, Random Forest, XGBoost) to predict customers likely to stop purchasing based on order frequency, spending, and engagement.',
      'Identified key churn drivers using feature importance analysis to support customer retention efforts.',
    ],
    metricsOrDrivers: [
      'Order Frequency',
      'Customer Spending',
      'Engagement Level',
      'Feature Importance Analysis',
    ],
    stack: ['Python', 'Logistic Regression', 'Random Forest', 'XGBoost', 'Scikit-learn'],
    githubUrl: 'https://github.com/janarthanan2',
  },
  {
    id: 'marketing-funnel-dashboard',
    title: 'Marketing Campaign & Funnel Analysis Dashboard',
    category: 'Power BI & Analytics',
    visualType: 'funnel',
    summary:
      'End-to-end customer journey dashboard in Power BI tracking conversion from website visits through cart additions, checkouts, and purchases.',
    details: [
      'Designed a Power BI dashboard to track the customer journey from website visits to cart additions, checkouts, and purchases.',
      'Monitored KPIs such as conversion rate, cart abandonment rate, customer acquisition cost, and ROI across marketing channels.',
    ],
    metricsOrDrivers: [
      'Conversion Rate',
      'Cart Abandonment Rate',
      'Customer Acquisition Cost',
      'Channel ROI',
    ],
    stack: ['Power BI', 'Funnel Analytics', 'DAX', 'Channel Attribution', 'KPI Reporting'],
    githubUrl: 'https://github.com/janarthanan2',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming Languages',
    group: 'Engineering & Cloud',
    items: ['Python', 'SQL', 'Java'],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis & Manipulation',
    group: 'Data & BI',
    items: [
      'NumPy',
      'Pandas',
      'SciPy',
      'Exploratory Data Analysis (EDA)',
      'Data Cleaning',
      'Feature Engineering',
    ],
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    group: 'AI & ML',
    items: ['Scikit-learn', 'Regression', 'Classification', 'Clustering', 'Model Evaluation'],
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning & AI',
    group: 'AI & ML',
    items: [
      'TensorFlow',
      'Keras',
      'PyTorch',
      'Natural Language Processing (NLP)',
      'Computer Vision (YOLO)',
    ],
  },
  {
    id: 'statistics',
    name: 'Statistics & Mathematics',
    group: 'AI & ML',
    items: ['Probability', 'Hypothesis Testing'],
  },
  {
    id: 'visualization',
    name: 'Data Visualization',
    group: 'Data & BI',
    items: ['Matplotlib', 'Seaborn', 'Plotly', 'Power BI', 'Tableau', 'MS Excel'],
  },
  {
    id: 'big-data-cloud',
    name: 'Big Data & Cloud',
    group: 'Engineering & Cloud',
    items: ['Databricks', 'Apache Spark (PySpark)', 'AWS', 'Azure', 'Google Cloud basics'],
  },
  {
    id: 'databases',
    name: 'Databases',
    group: 'Engineering & Cloud',
    items: ['PostgreSQL', 'MongoDB', 'Database Design'],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    group: 'Engineering & Cloud',
    items: ['Jupyter Notebook', 'Google Colab', 'VS Code', 'Git', 'GitHub', 'Postman'],
  },
  {
    id: 'core-cs',
    name: 'Core Computer Science',
    group: 'CS & Soft Skills',
    items: ['DSA', 'OOPS', 'DBMS', 'SDLC'],
  },
  {
    id: 'behavioural',
    name: 'Behavioural Skills',
    group: 'CS & Soft Skills',
    items: [
      'Analytical Thinking',
      'Problem Solving',
      'Storytelling with Data',
      'Communication',
      'Time Management',
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Saveetha Engineering College',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    period: '2022 – 2026',
    scores: ['CGPA: 8.27 / 10'],
    highlight: 'Undergraduate Specialization in AI & Data Science',
  },
  {
    institution: 'Velammal Matriculation Hr. Sec. School',
    degree: 'Higher Secondary & Secondary Education',
    period: '2020 – 2022',
    scores: ['Higher Secondary Education: 85.83%', 'SSLC: 80%'],
    highlight: 'Strong Quantitative & Computing Foundation',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Azure AI Engineer Associate',
    issuer: 'ICT',
    tag: 'Cloud & AI',
    detail: 'Designing and implementing AI solutions on Microsoft Azure',
  },
  {
    title: 'Efficient Large Language Model (LLM) Customization',
    issuer: 'NVIDIA',
    tag: 'LLMs & NLP',
    detail: 'Parameter-efficient adaptation and optimization for large language models',
  },
  {
    title: 'Deep Learning',
    issuer: 'Infosys',
    tag: 'Neural Networks',
    detail: 'Foundational and applied deep neural network architectures',
  },
  {
    title: 'NAT (Nihongo Achievement Test) N5 Certification',
    issuer: 'Japanese Language',
    tag: 'Language · N5',
    detail: 'Certified foundational proficiency in Japanese reading and comprehension',
  },
];
