import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import Certifications from './pages/Certifications'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import NotFound from './pages/NotFound'
import PagePlaceholder from './components/PagePlaceholder'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="about" element={<About />} />
          <Route path="skills" element={<Skills />} />
          <Route path="experience" element={<Experience />} />
          <Route path="certifications" element={<Certifications />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetails />} />

          <Route path="resume" element={
            <PagePlaceholder
              title="My Resume"
              description="Explore my professional qualifications and career background."
            />
          } />

          <Route path="contact" element={
            <PagePlaceholder
              title="Contact Me"
              description="Connect with me for professional opportunities and collaborations."
            />
          } />

          <Route path="blog" element={
            <PagePlaceholder
              title="Blog"
              description="Insights and articles about data analytics and technology."
            />
          } />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
