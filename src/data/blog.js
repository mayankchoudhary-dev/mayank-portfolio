
export const blogCategories = [
  'All',
  'Data Analytics',
  'Python',
  'SQL',
  'Power BI',
  'Data Engineering',
  'Business Intelligence',
  'Career & Learning',
]

export const blogPosts = []

export const upcomingTopics = [
  {
    id: 1,
    title: 'Building an E-commerce ETL Pipeline Using PySpark',
    category: 'Data Engineering',
    description:
      'Exploring data extraction, cleaning, transformation and loading into PostgreSQL.',
  },
  {
    id: 2,
    title: 'SQL Skills Every Data Analyst Should Know',
    category: 'SQL',
    description:
      'Understanding joins, aggregations, subqueries and window functions.',
  },
  {
    id: 3,
    title: 'Data Cleaning with Python and Pandas',
    category: 'Python',
    description:
      'Practical techniques for handling missing values, duplicates and inconsistent data.',
  },
  {
    id: 4,
    title: 'Building Interactive Power BI Dashboards',
    category: 'Power BI',
    description:
      'Exploring data modelling, DAX and business intelligence dashboards.',
  },
  {
    id: 5,
    title: 'Understanding the Indian Data Analyst Job Market',
    category: 'Data Analytics',
    description:
      'Exploring job market trends, technical skills and industry requirements.',
  },
  {
    id: 6,
    title: 'My Journey into Data Analytics',
    category: 'Career & Learning',
    description:
      'Professional learning, practical projects and career development.',
  },
]

export const getBlogPostBySlug = (slug) =>
  blogPosts.find((post) => post.slug === slug)

export const getFeaturedBlogPosts = () =>
  blogPosts.filter((post) => post.featured)

export const getBlogPostsByCategory = (category) =>
  category === 'All'
    ? blogPosts
    : blogPosts.filter((post) => post.category === category)
