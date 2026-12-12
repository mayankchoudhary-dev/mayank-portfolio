import { Link } from 'react-router-dom'
import { GraduationCap, BriefcaseBusiness, MapPin, Download, ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import ArticulationSection from '../components/articulation/ArticulationSection'
import { PageHeader, Panel, Tags, PageCTA } from '../components/ProfessionalUI'

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Get to know me"
        title="About"
        accent="Me"
        description="My background, professional journey and passion for solving business problems through data."
      />

      <section className="section-padding">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[30px] p-[3px]" style={{ background: 'var(--brand-gradient)' }}>
              <img src={profile.assets.profileImage} alt={profile.fullName}
                width="1016" height="935"
                className="aspect-[4/4.5] w-full rounded-[27px] object-cover object-top"
              />
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-sm text-brand-orange">MY PROFESSIONAL STORY</p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Hello, I'm <span className="gradient-text">{profile.fullName}</span>
            </h2>
            <p className="mt-4 text-xl font-semibold">{profile.title}</p>
            <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">
              {profile.about}
            </p>
            <p className="my-6 flex items-center gap-2 text-[var(--text-muted)]">
              <MapPin size={18} aria-hidden="true" />
              {Object.values(profile.location).join(', ')}
            </p>
            <Tags items={profile.specialization} />

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.assets.resume} download
                className="inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold"
                style={{ background: 'var(--brand-gradient)', color: '#111827' }}
              >
                <Download size={18} aria-hidden="true" /> Download CV
              </a>
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-6 py-4 font-semibold">
                View Projects <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container grid gap-6 pb-20 sm:grid-cols-3">
        {[
          [experience.length, 'Organizations'],
          [projects.length, 'Portfolio Projects'],
          [profile.education.graduationYear, 'Graduation Year']
        ].map(([value, label]) => (
          <Panel key={label} className="text-center">
            <p className="gradient-text text-4xl font-bold">{value}</p>
            <p className="mt-3 text-[var(--text-secondary)]">{label}</p>
          </Panel>
        ))}
      </section>

      <section className="site-container grid gap-6 pb-20 md:grid-cols-2">
        <Panel>
          <GraduationCap size={36} className="mb-5 text-brand-orange" />
          <h2 className="mb-4 text-2xl font-bold">Education</h2>
          <h3 className="text-lg font-semibold">{profile.education.degree}</h3>
          <p className="mt-2 text-brand-orange">{profile.education.university}</p>
          <p className="mt-3 text-[var(--text-muted)]">
            {profile.education.startYear} – {profile.education.graduationYear}
          </p>
        </Panel>
        <Panel>
          <BriefcaseBusiness size={36} className="mb-5 text-brand-orange" />
          <h2 className="mb-4 text-2xl font-bold">Current Role</h2>
          <h3 className="text-lg font-semibold">{profile.currentEmployment.position}</h3>
          <p className="mt-2 text-brand-orange">{profile.currentEmployment.company}</p>
          <p className="mt-3 text-[var(--text-muted)]">{profile.currentEmployment.startDate} – Present</p>
        </Panel>
      </section>

      <ArticulationSection />

      <PageCTA title="Explore my professional journey"
        description="Learn more about my experience and practical responsibilities."
        to="/experience" label="View Experience"
      />
    </>
  )
}
