
import {
  Award,
  Trophy,
  ArrowUpRight,
  Download,
  Eye,
  CalendarDays,
  BookOpen,
} from 'lucide-react'

import { certifications } from '../data/certifications'
import { achievements } from '../data/achievements'
import AchievementGallery from '../components/achievements/AchievementGallery'

import {
  PageHeader,
  Panel,
  PageCTA,
  Tags,
} from '../components/ProfessionalUI'

export default function Certifications() {
  return (
    <>
      <PageHeader
        eyebrow="Learning & Recognition"
        title="Certifications &"
        accent="Achievements"
        description="Professional credentials, continuous learning and recognition for innovation."
      />

      <section className="section-padding">
        <div className="site-container">

          {/* Professional Certifications */}

          <div className="mb-10">
            <h2 className="text-3xl font-bold">
              Professional Certifications
            </h2>

            <p className="mt-3 text-[var(--text-secondary)]">
              Professional credentials that reflect my technical
              expertise and commitment to continuous learning.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {certifications.map((item) => (
              <Panel
                key={item.id}
                className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-brand-orange"
              >

                {/* Certificate Header */}

                <div className="flex items-start gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                    <Award size={30} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-semibold text-brand-orange">
                      {item.issuer}
                      {item.platform && ` · ${item.platform}`}
                    </p>

                    <h3 className="text-xl font-bold leading-snug sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>

                </div>

                {/* Certificate Image */}

                {item.image && (
                  <a
                    href={item.pdf || item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title}`}
                    className="group relative mt-6 block overflow-hidden rounded-2xl border border-[var(--border)] bg-white"
                  >

                    <img
                      src={item.image}
                      alt={`${item.title} awarded to Mayank Choudhary`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg bg-black/75 px-3 py-2 text-xs text-white">
                      <Eye size={15} aria-hidden="true" />
                      View Certificate
                    </div>

                  </a>
                )}

                {/* Certificate Information */}

                {(item.issueDate || item.coursesCompleted) && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">

                    {item.issueDate && (
                      <div className="rounded-xl bg-[var(--surface-secondary)] p-4">

                        <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                          <CalendarDays
                            size={16}
                            aria-hidden="true"
                          />
                          Issued on
                        </div>

                        <p className="font-semibold">
                          {item.issueDate}
                        </p>

                      </div>
                    )}

                    {item.coursesCompleted && (
                      <div className="rounded-xl bg-[var(--surface-secondary)] p-4">

                        <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
                          <BookOpen
                            size={16}
                            aria-hidden="true"
                          />
                          Courses Completed
                        </div>

                        <p className="font-semibold">
                          {item.coursesCompleted} Courses
                        </p>

                      </div>
                    )}

                  </div>
                )}

                {/* Certificate Description */}

                {item.description && (
                  <p className="mt-6 leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                )}

                {/* Skills Acquired */}

                {item.skills?.length > 0 && (
                  <div className="mt-6">

                    <h4 className="mb-4 font-semibold">
                      Skills Acquired
                    </h4>

                    <Tags items={item.skills} />

                  </div>
                )}

                {/* Credential ID */}

                {item.credentialId && (
                  <div className="mt-6 rounded-xl border border-[var(--border)] p-4">

                    <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Credential ID
                    </p>

                    <p className="mt-2 break-all font-mono text-sm font-medium">
                      {item.credentialId}
                    </p>

                  </div>
                )}

                {/* Certificate Action Buttons */}

                <div className="mt-auto pt-8">

                  <div className="flex flex-wrap gap-3">

                    {(item.pdf || item.image) && (
                      <a
                        href={item.pdf || item.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#111827] transition-transform hover:-translate-y-1"
                        style={{
                          background: 'var(--brand-gradient)',
                        }}
                      >
                        <Eye size={17} aria-hidden="true" />
                        View Certificate
                      </a>
                    )}

                    {item.pdf && (
                      <a
                        href={item.pdf}
                        download
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold transition-colors hover:border-brand-orange"
                      >
                        <Download
                          size={17}
                          aria-hidden="true"
                        />
                        Download PDF
                      </a>
                    )}

                    {item.credentialUrl && (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-brand-orange transition-colors hover:border-brand-orange"
                      >
                        Verify Credential
                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                        />
                      </a>
                    )}

                  </div>

                </div>

              </Panel>
            ))}

          </div>

          {/* Awards & Achievements */}

          <div className="mb-10 mt-20">

            <h2 className="text-3xl font-bold">
              Awards & Achievements
            </h2>

            <p className="mt-3 text-[var(--text-secondary)]">
              Recognition for innovation, practical problem-solving
              and professional accomplishments.
            </p>

          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {achievements.map((item) => (
              <Panel
                key={item.id}
                className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:border-brand-orange"
              >

                {/* Award Header */}

                <div className="flex items-start gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow/10 text-brand-orange">
                    <Trophy size={30} aria-hidden="true" />
                  </div>

                  <div>

                    <p className="mb-2 text-sm font-semibold text-brand-orange">
                      {item.event}
                    </p>

                    <h3 className="text-xl font-bold leading-snug sm:text-2xl">
                      {item.title}
                    </h3>

                  </div>

                </div>

                {/* Award Location */}

                {item.location && (
                  <p className="mt-4 text-sm text-[var(--text-muted)]">
                    {item.location}
                  </p>
                )}

                {/* Award Image */}

                {item.image && (
                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 block overflow-hidden rounded-2xl border border-[var(--border)]"
                  >

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-[280px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:h-[340px]"
                    />

                  </a>
                )}

                {/* Award Description */}

                {item.description && (
                  <p className="mt-6 leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                )}

                {/* Startup Project */}

                {item.project && (
                  <div className="mt-6 rounded-xl bg-[var(--surface-secondary)] p-5">

                    <p className="text-sm text-[var(--text-muted)]">
                      Startup Project
                    </p>

                    <p className="mt-2 text-lg font-bold">
                      {item.project}
                    </p>

                  </div>
                )}

                {/* Award Credential */}

                {item.credentialUrl && (
                  <div className="mt-auto pt-6">

                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-brand-orange transition-colors hover:border-brand-orange"
                    >
                      View Credential
                      <ArrowUpRight
                        size={17}
                        aria-hidden="true"
                      />
                    </a>

                  </div>
                )}

              </Panel>
            ))}

          </div>

          <AchievementGallery />

          {/* Projects CTA */}

          <div className="mt-20">

            <PageCTA
              title="Continuous Learning Through Practical Work"
              description="Discover my data analytics, business intelligence and data engineering projects."
              to="/projects"
              label="View Projects"
            />

          </div>

        </div>
      </section>
    </>
  )
}
