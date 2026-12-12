import CustomCursor from './components/animations/CustomCursor'
import ScrollReveal from './components/animations/ScrollReveal'
import CinematicIntro from './components/animations/CinematicIntro'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import RouteSEO from './components/seo/RouteSEO'

import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Skills = lazy(() => import('./pages/Skills'))
const Experience = lazy(() => import('./pages/Experience'))
const Certifications = lazy(() => import('./pages/Certifications'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))
const Resume = lazy(() => import('./pages/Resume'))
const Contact = lazy(() => import('./pages/Contact'))
const Blog = lazy(() => import('./pages/Blog'))
const Books = lazy(() => import('./pages/Books'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoader() {
  return (
    <div
      role="status"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-5"
    >
      <div
        aria-hidden="true"
        className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--border)] border-t-brand-orange motion-reduce:animate-none"
      />

      <p className="text-sm text-[var(--text-secondary)]">
        Loading page...
      </p>
    </div>
  )
}

function LazyPage({ children }) {
  return (
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>

      <RouteSEO />

      <Routes>
        <Route element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route
            path="about"
            element={<LazyPage><About /></LazyPage>}
          />

          <Route
            path="skills"
            element={<LazyPage><Skills /></LazyPage>}
          />

          <Route
            path="experience"
            element={<LazyPage><Experience /></LazyPage>}
          />

          <Route
            path="certifications"
            element={<LazyPage><Certifications /></LazyPage>}
          />

          <Route
            path="projects"
            element={<LazyPage><Projects /></LazyPage>}
          />

          <Route
            path="projects/:slug"
            element={<LazyPage><ProjectDetails /></LazyPage>}
          />

          <Route
            path="resume"
            element={<LazyPage><Resume /></LazyPage>}
          />

          <Route
            path="contact"
            element={<LazyPage><Contact /></LazyPage>}
          />

          <Route
            path="blog"
            element={<LazyPage><Blog /></LazyPage>}
          />

          <Route
            path="books"
            element={<LazyPage><Books /></LazyPage>}
          />

          <Route
            path="*"
            element={<LazyPage><NotFound /></LazyPage>}
          />

        </Route>
      </Routes>

      <CinematicIntro />
      <ScrollReveal />
      <CustomCursor />
    </BrowserRouter>
  )
}
