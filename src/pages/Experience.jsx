import {
  PageHeader,
  PageCTA,
} from '../components/ProfessionalUI'

import ExperienceTimeline from '../components/experience/ExperienceTimeline'

export default function Experience() {
  return (
    <>

      <PageHeader
        eyebrow="Professional Journey"
        title="Professional"
        accent="Experience"
        description="Explore my professional journey across data analytics, business intelligence and data engineering."
      />

      <section className="section-padding">

        <div className="site-container">

          <ExperienceTimeline />

          <div className="mx-auto mt-20 max-w-5xl">

            <PageCTA
              title="Let's Build Something Meaningful"
              description="Connect with me to discuss professional opportunities, data analytics and collaborations."
              to="/contact"
              label="Get In Touch"
            />

          </div>

        </div>

      </section>

    </>
  )
}
