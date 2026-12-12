import PersonSchema from '../components/seo/PersonSchema'
import HeroSection from '../components/home/HeroSection'
import ProfessionalOverview from '../components/home/ProfessionalOverview'
import SkillsPreview from '../components/home/SkillsPreview'
import FeaturedProjects from '../components/home/FeaturedProjects'
import ExperiencePreview from '../components/home/ExperiencePreview'
import AchievementsPreview from '../components/home/AchievementsPreview'
import ArticulationSection from '../components/articulation/ArticulationSection'
import BooksPreview from '../components/books/BooksPreview'
import ContactCTA from '../components/home/ContactCTA'

export default function Home() {
  return (
    <>
      <PersonSchema />
      <HeroSection />
      <ProfessionalOverview />
      <SkillsPreview />
      <FeaturedProjects />
      <ExperiencePreview />
      <AchievementsPreview />
      <ArticulationSection />
      <BooksPreview />
      <ContactCTA />
    </>
  )
}
