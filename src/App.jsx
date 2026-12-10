import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PagePlaceholder from './components/PagePlaceholder'
import { getProjectBySlug } from './data/projects'

function ProjectDetailsPlaceholder() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) {
    return <NotFound />
  }

  return (
    <PagePlaceholder
      title={project.title}
      description={project.description}
    />
  )
}

const pages = [
  {
    path: 'about',
    title: 'About Me',
    description:
      'Learn more about my background, education and professional journey.',
  },
  {
    path: 'skills',
    title: 'Technical Skills',
    description:
      'Explore my skills in data analytics, programming and data engineering.',
  },
  {
    path: 'projects',
    title: 'My Projects',
    description:
      'Explore my data analytics and data engineering projects.',
  },
  {
    path: 'experience',
    title: 'Professional Experience',
    description:
      'Discover my professional work experience and internship journey.',
  },
  {
    path: 'resume',
    title: 'My Resume',
    description:
      'Explore my professional qualifications and career background.',
  },
  {
    path: 'contact',
    title: 'Contact Me',
    description:
      'Connect with me for professional opportunities and collaborations.',
  },
  {
    path: 'certifications',
    title: 'Certifications',
    description:
      'Explore my professional learning and certifications.',
  },
  {
    path: 'blog',
    title: 'Blog',
    description:
      'Insights and articles about data analytics and technology.',
  },
]

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />

          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={
                <PagePlaceholder
                  title={page.title}
                  description={page.description}
                />
              }
            />
          ))}

          <Route
            path="projects/:slug"
            element={<ProjectDetailsPlaceholder />}
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
