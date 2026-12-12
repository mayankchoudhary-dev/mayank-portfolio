import { siteConfig } from '../../config/site'

export default function SEO({
  title,
  description = siteConfig.description,
  path = '/',

  image = '/images/profile/mayank-choudhary.webp',
  noIndex = false,
}) {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title

  const canonical = siteConfig.url
    ? new URL(path, siteConfig.url).href
    : null

  const socialImage = image && siteConfig.url
    ? new URL(image, siteConfig.url).href
    : null

  return (
    <>
      <title>{pageTitle}</title>

      <meta name="description" content={description} />
      <meta name="author" content={siteConfig.author} />

      <meta
        name="robots"
        content={noIndex ? 'noindex, follow' : 'index, follow'}
      />

      {canonical && (
        <link rel="canonical" href={canonical} />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content="en_IN" />

      {canonical && (
        <meta property="og:url" content={canonical} />
      )}

      {socialImage && (
        <meta property="og:image" content={socialImage} />
      )}

      <meta
        name="twitter:card"
        content={socialImage ? 'summary_large_image' : 'summary'}
      />

      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />

      {socialImage && (
        <meta name="twitter:image" content={socialImage} />
      )}
    </>
  )
}
