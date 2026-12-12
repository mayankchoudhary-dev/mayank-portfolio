import { useLocation } from 'react-router-dom'

import SEO from './SEO'
import { pageMetadata } from '../../config/pageMetadata'
import { getProjectBySlug } from '../../data/projects'

export default function RouteSEO() {
  const { pathname } = useLocation()

  const path = pathname.replace(/\/+$/, '') || '/'

  if (pageMetadata[path]) {
    return (
      <SEO
        {...pageMetadata[path]}
        path={path}
      />
    )
  }

  if (path.startsWith('/projects/')) {
    const slug = path.split('/')[2]
    const project = getProjectBySlug(slug)

    if (project && path === `/projects/${project.slug}`) {
      return (
        <SEO
          title={project.title}
          description={project.description}
          path={path}
          image={project.image}
        />
      )
    }
  }

  return (
    <SEO
      title="Page Not Found"
      description="The requested page could not be found."
      path={path}
      noIndex
    />
  )
}
