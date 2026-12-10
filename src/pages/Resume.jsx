
import { Link } from 'react-router-dom'
import {
  Download,
  ArrowUpRight,
  FileText,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  MapPin,
  Mail,
  ArrowRight,
} from 'lucide-react'

import { profile } from '../data/profile'
import { experience } from '../data/experience'
import { featuredSkills } from '../data/skills'

import {
  PageHeader,
  Panel,
  Tags,
  PageCTA,
} from '../components/ProfessionalUI'

export default function Resume() {
  const resumeUrl = profile.assets.resume

  return (
    <>
      {/* Page Header */}

      <PageHeader
        eyebrow="Professional profile"
        title="My"
        accent="Resume"
        description="Explore my professional qualifications, technical expertise, education and hands-on experience in data analytics and data engineering."
      />

      {/* Main Resume Section */}

      <section className="section-padding">
        <div className="site-container">

          {/* Resume Introduction */}

          <Panel className="mb-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                <img
                  src={profile.assets.profileImage}
                  alt={profile.fullName}
                  width="96"
                  height="96"
                  className="h-24 w-24 shrink-0 rounded-2xl border-2 border-brand-orange object-cover object-top"
                />

                <div>
                  <h2 className="text-2xl font-bold sm:text-3xl">
                    {profile.fullName}
                  </h2>

                  <p className="mt-2 text-lg font-semibold text-brand-orange">
                    {profile.title}
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                    <MapPin size={16} aria-hidden="true" />

                    {profile.location.city},{' '}
                    {profile.location.state},{' '}
                    {profile.location.country}
                  </p>
                </div>
              </div>

              {/* Resume Actions */}

              <div className="flex flex-wrap gap-3">

                <a
                  href={resumeUrl}
                  download="Mayank-Choudhary-Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    background: 'var(--brand-gradient)',
                    color: '#111827',
                  }}
                >
                  <Download size={19} aria-hidden="true" />
                  Download Resume
                </a>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-4 font-semibold transition-colors hover:border-brand-orange"
                >
                  Open PDF
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

              </div>
            </div>

            <div className="mt-8 border-t border-[var(--border)] pt-6">
              <p className="max-w-4xl leading-relaxed text-[var(--text-secondary)]">
                {profile.introduction}
              </p>
            </div>

          </Panel>

          {/* Resume Grid */}

          <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">

            {/* PDF Viewer */}

            <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] p-5">

                <div className="flex items-center gap-3">
                  <FileText
                    size={24}
                    className="text-brand-orange"
                    aria-hidden="true"
                  />

                  <div>
                    <h2 className="font-bold">
                      Resume Preview
                    </h2>

                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      PDF Document
                    </p>
                  </div>
                </div>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange"
                >
                  Full View
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

              </div>

              <iframe
                src={resumeUrl}
                title="Mayank Choudhary Professional Resume"
                loading="lazy"
                className="hidden h-[850px] w-full border-0 bg-white md:block"
              />

              {/* Mobile PDF Alternative */}

              <div className="p-8 text-center md:hidden">

                <FileText
                  size={64}
                  className="mx-auto mb-6 text-brand-orange"
                  aria-hidden="true"
                />

                <h3 className="text-xl font-bold">
                  View My Resume
                </h3>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                  Open the PDF directly for a better reading
                  experience on your mobile device.
                </p>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold"
                  style={{
                    background: 'var(--brand-gradient)',
                    color: '#111827',
                  }}
                >
                  Open Resume PDF
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

              </div>

              <div className="border-t border-[var(--border)] p-4 text-center">

                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  Having trouble viewing the PDF?{' '}

                  <a
                    href={resumeUrl}
                    download
                    className="font-semibold text-brand-orange"
                  >
                    Download the resume directly.
                  </a>
                </p>

              </div>

            </div>

            {/* Professional Sidebar */}

            <aside className="space-y-6">

              {/* Current Employment */}

              <Panel>

                <BriefcaseBusiness
                  size={32}
                  className="mb-5 text-brand-orange"
                  aria-hidden="true"
                />

                <h2 className="mb-5 text-xl font-bold">
                  Current Position
                </h2>

                <h3 className="font-semibold">
                  {profile.currentEmployment.position}
                </h3>

                <p className="mt-2 font-medium text-brand-orange">
                  {profile.currentEmployment.company}
                </p>

                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  {profile.currentEmployment.startDate} – Present
                </p>

                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {profile.currentEmployment.location}
                </p>

              </Panel>

              {/* Education */}

              <Panel>

                <GraduationCap
                  size={32}
                  className="mb-5 text-brand-orange"
                  aria-hidden="true"
                />

                <h2 className="mb-5 text-xl font-bold">
                  Education
                </h2>

                <h3 className="font-semibold">
                  {profile.education.degree}
                </h3>

                <p className="mt-2 font-medium text-brand-orange">
                  {profile.education.university}
                </p>

                <p className="mt-3 text-sm text-[var(--text-muted)]">
                  {profile.education.startYear} –{' '}
                  {profile.education.graduationYear}
                </p>

              </Panel>

              {/* Technical Skills */}

              <Panel>

                <Code2
                  size={32}
                  className="mb-5 text-brand-orange"
                  aria-hidden="true"
                />

                <h2 className="mb-5 text-xl font-bold">
                  Core Technical Skills
                </h2>

                <Tags items={featuredSkills} />

                <Link
                  to="/skills"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange"
                >
                  View All Skills
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

              </Panel>

              {/* Contact Information */}

              <Panel>

                <Mail
                  size={32}
                  className="mb-5 text-brand-orange"
                  aria-hidden="true"
                />

                <h2 className="mb-4 text-xl font-bold">
                  Get in Touch
                </h2>

                <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Connect with me for professional
                  opportunities and collaborations.
                </p>

                <a
                  href={profile.socialLinks.email}
                  className="break-all text-sm font-medium text-brand-orange"
                >
                  {profile.email}
                </a>

                <div className="mt-5 flex flex-wrap gap-4">

                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold"
                  >
                    GitHub
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>

                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold"
                  >
                    LinkedIn
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>

                </div>

              </Panel>

            </aside>

          </div>

          {/* Professional Experience Summary */}

          <section className="mt-20">

            <p className="mb-3 font-mono text-sm uppercase tracking-widest text-brand-orange">
              Career overview
            </p>

            <h2 className="mb-8 text-3xl font-bold">
              Professional Experience
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {experience.map((item) => (
                <Panel key={item.id}>

                  <BriefcaseBusiness
                    size={28}
                    className="mb-5 text-brand-orange"
                    aria-hidden="true"
                  />

                  <h3 className="text-xl font-bold">
                    {item.position}
                  </h3>

                  <p className="mt-2 font-semibold text-brand-orange">
                    {item.company}
                  </p>

                  <p className="mt-3 text-sm text-[var(--text-muted)]">
                    {item.startDate
                      ? [
                          item.startDate,
                          item.current
                            ? 'Present'
                            : item.endDate,
                        ]
                          .filter(Boolean)
                          .join(' – ')
                      : item.duration}
                  </p>

                  <p className="my-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  <Tags items={item.technologies} />

                </Panel>
              ))}

            </div>

            <Link
              to="/experience"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-orange"
            >
              View Detailed Experience
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

          </section>

        </div>
      </section>

      {/* Final Contact CTA */}

      <PageCTA
        title="Interested in working together?"
        description="Let's connect and discuss how data analytics, business intelligence and data engineering can support your business objectives."
        to="/contact"
        label="Contact Me"
      />

    </>
  )
}
