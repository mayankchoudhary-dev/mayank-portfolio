import HeroSection from '../components/home/HeroSection'
import ProfessionalOverview from '../components/home/ProfessionalOverview'
import SkillsPreview from '../components/home/SkillsPreview'
import FeaturedProjects from '../components/home/FeaturedProjects'
import ExperiencePreview from '../components/home/ExperiencePreview'
import AchievementsPreview from '../components/home/AchievementsPreview'
import ContactCTA from '../components/home/ContactCTA'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProfessionalOverview />
      <SkillsPreview />
      <FeaturedProjects />
      <ExperiencePreview />
      <AchievementsPreview />
      <ContactCTA />
    </>
  )
}
