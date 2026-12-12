
export const projects = [
{
  "id": 6,
  "slug": "sales-performance-dashboard",
  "title": "Sales Performance Dashboard",
  "category": "Business Intelligence",
  "featured": true,
  "description": "An interactive Power BI dashboard for analyzing sales performance, profitability, regional trends and customer segments.",
  "businessProblem": "Understanding sales performance across products, regions and customer segments requires a centralized and interactive reporting solution.",
  "objectives": [
    "Monitor overall sales and profitability",
    "Analyze monthly sales trends",
    "Compare regional sales performance",
    "Understand product and customer segments",
    "Present key business metrics visually"
  ],
  "technologies": [
    "Power BI",
    "Data Visualization",
    "Business Intelligence",
    "Sales Analytics"
  ],
  "features": [
    "Interactive KPI cards",
    "Monthly sales trend analysis",
    "Regional performance comparison",
    "Product category analysis",
    "Customer segmentation",
    "Interactive dashboard filters"
  ],
  "workflow": [
    "Review the sales dataset",
    "Prepare data for analysis",
    "Define key performance indicators",
    "Build interactive visualizations",
    "Analyze sales and profitability trends",
    "Present findings through a dashboard"
  ],
  "github": null,
  "liveUrl": null,
  "image": "/images/projects/sales-performance-dashboard.jpeg",
  "screenshots": [
    "/images/projects/sales-performance-dashboard.jpeg"
  ],
  "codeExamples": [],
  "results": [
    "Total sales displayed: 15.12M",
    "Total profit displayed: 2.89M",
    "Total orders displayed: 635",
    "Total quantity displayed: 4K",
    "Profit margin displayed: 19.11%"
  ]
},

  {
    id: 1,
    slug: 'ecommerce-data-pipeline',

    title: 'E-commerce Data Pipeline',
    category: 'Data Engineering',
    featured: true,

    description:
      'An e-commerce ETL pipeline designed to extract, clean, transform, and load data into PostgreSQL using Python and PySpark.',

    businessProblem:
      'Raw e-commerce data requires structured processing before it can be used for reliable analytical queries.',

    objectives: [
      'Process raw e-commerce data',
      'Improve data quality through validation',
      'Transform data for analytical use',
      'Support incremental database loading',
    ],

    technologies: [
      'Python',
      'PySpark',
      'PostgreSQL',
      'Parquet',
      'ETL',
    ],

    features: [
      'Data extraction',
      'Data inspection',
      'Data cleaning',
      'Rejected records handling',
      'Data transformation',
      'Analytical aggregations',
      'PostgreSQL loading',
      'Incremental loading',
      'Watermark management',
      'UPSERT operations',
    ],

    workflow: [
      'Raw Data',
      'Data Extraction',
      'Data Inspection',
      'Data Cleaning',
      'Data Transformation',
      'Analytical Aggregation',
      'PostgreSQL',
    ],

    github:
      'https://github.com/mayankchoudhary-dev/pyspark-ecommerce-pipeline',

    liveUrl: null,
    image: null,
    screenshots: [],
    codeExamples: [],
    results: [
  'Processed 10,000+ records through data cleaning, transformation, and validation.',
],
  },

  {
    id: 2,
    slug: 'india-data-analyst-job-market',

    title: 'India Data Analyst Job Market Intelligence',
    category: 'Data Analytics',
    featured: true,

    description:
      'A data analytics project focused on collecting, processing, and analyzing Data Analyst job market information in India.',

    businessProblem:
      'Job market information requires structured collection and analysis to understand employment trends and technical requirements.',

    objectives: [
      'Collect job market information',
      'Process and clean job data',
      'Store structured data in PostgreSQL',
      'Explore job market trends',
    ],

    technologies: [
      'Python',
      'SQL',
      'APIs',
      'PostgreSQL',
      'Data Analysis',
    ],

    features: [
      'API data collection',
      'Data cleaning',
      'Database storage',
      'Job market analysis',
    ],

    workflow: [
      'Job Market Data',
      'API Extraction',
      'Data Cleaning',
      'PostgreSQL',
      'Data Analysis',
    ],

    github: null,
    liveUrl: null,
    image: null,
    screenshots: [],
    codeExamples: [],
    results: [],
  },

  {
    id: 3,
    slug: 'csv-to-postgresql-pipeline',

    title: 'CSV to PostgreSQL Pipeline',
    category: 'Data Engineering',
    featured: true,

    description:
      'A Python-based pipeline for extracting CSV data, processing it using Pandas, and loading it into PostgreSQL.',

    businessProblem:
      'CSV files need to be processed and stored in a structured database for easier querying and analysis.',

    objectives: [
      'Extract data from CSV files',
      'Process data using Pandas',
      'Establish a database connection',
      'Load structured data into PostgreSQL',
    ],

    technologies: [
      'Python',
      'Pandas',
      'PostgreSQL',
      'Psycopg',
    ],

    features: [
      'CSV extraction',
      'Data processing',
      'Database connection',
      'PostgreSQL data loading',
    ],

    workflow: [
      'CSV File',
      'Python',
      'Pandas',
      'Psycopg',
      'PostgreSQL',
    ],

    github:
      'https://github.com/mayankchoudhary-dev/csv-to-postgres',

    liveUrl: null,
    image: null,
    screenshots: [],
    codeExamples: [],
    results: [],
  },

  {
    id: 4,
    slug: 'api-to-postgresql-pipeline',

    title: 'API to PostgreSQL Pipeline',
    category: 'Data Engineering',
    featured: false,

    description:
      'A Python-based data pipeline that extracts API responses, processes JSON data, and loads structured information into PostgreSQL.',

    businessProblem:
      'API responses need to be transformed into structured data suitable for relational database storage.',

    objectives: [
      'Extract data from APIs',
      'Process JSON responses',
      'Load structured records into PostgreSQL',
    ],

    technologies: [
      'Python',
      'REST APIs',
      'JSON',
      'PostgreSQL',
    ],

    features: [
      'API data extraction',
      'JSON processing',
      'Database loading',
    ],

    workflow: [
      'API',
      'Python',
      'JSON Processing',
      'PostgreSQL',
    ],

    github: null,
    liveUrl: null,
    image: null,
    screenshots: [],
    codeExamples: [],
    results: [],
  },

  {
    id: 5,
    slug: 'fhotic-website-analytics',

    title: 'FHOTIC Website Analytics',
    category: 'Business Analytics',
    featured: false,

    description:
      'Website and e-commerce analytics focused on understanding website user data and customer order information.',

    businessProblem:
      'Website activity and e-commerce order data need to be analyzed to support business understanding.',

    objectives: [
      'Analyze website user data',
      'Explore e-commerce order information',
      'Support website and business analysis',
    ],

    technologies: [],

    features: [
      'Website analytics',
      'User data analysis',
      'E-commerce order analysis',
    ],

    workflow: [],

    github: null,
    liveUrl: 'https://fhotic.com/',
    image: null,
    screenshots: [],
    codeExamples: [],
    results: [],
  },
]

export const featuredProjects = projects.filter(
  (project) => project.featured,
)

export const projectCategories = [
  'All',
  ...new Set(projects.map((project) => project.category)),
]

export const getProjectBySlug = (slug) => {
  return projects.find((project) => project.slug === slug)
}
