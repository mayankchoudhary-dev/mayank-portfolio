import { siteConfig } from '../../config/site'
import { profile } from '../../data/profile'

export default function PersonSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: 'Data Analyst',
    description: siteConfig.description,

    ...(siteConfig.url && {
      url: siteConfig.url,
      image: new URL(
        profile.assets.profileImage,
        siteConfig.url
      ).href,
    }),

    sameAs: [
      profile.socialLinks.github,
      profile.socialLinks.linkedin,
    ].filter(Boolean),

    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },

    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Medi-Caps University',
    },

    knowsAbout: [
      'Data Analytics',
      'Python',
      'SQL',
      'Power BI',
      'PostgreSQL',
      'PySpark',
      'Business Intelligence',
      'Data Visualization',
      'ETL Pipelines',
    ],
  }

  return (
    <script type="application/ld+json">
      {JSON.stringify(schema).replace(/</g, '\\u003c')}
    </script>
  )
}
