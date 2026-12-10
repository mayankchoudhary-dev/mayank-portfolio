import { BriefcaseBusiness, CalendarDays, MapPin, ArrowUpRight } from 'lucide-react'
import { experience } from '../data/experience'
import { PageHeader, Panel, Tags, PageCTA } from '../components/ProfessionalUI'

export default function Experience() {
  return (
    <>
      <PageHeader eyebrow="Career journey" title="Professional" accent="Experience"
        description="Hands-on experience in data analytics, business intelligence, CRM and e-commerce analytics."
      />

      <section className="section-padding">
        <div className="site-container">
          <div className="relative mx-auto max-w-5xl space-y-10">
            <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px bg-[var(--border)]" />

            {experience.map(item => (
              <article key={item.id} className="relative pl-14">
                <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-brand-orange">
                  <BriefcaseBusiness size={20} />
                </div>

                <Panel>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold">{item.position}</h2>
                      <p className="mt-2 text-lg font-semibold text-brand-orange">{item.company}</p>
                    </div>
                    {item.current && (
                      <span className="rounded-full bg-brand-orange/10 px-4 py-2 text-xs font-semibold text-brand-orange">
                        Current Role
                      </span>
                    )}
                  </div>

                  <div className="my-5 flex flex-wrap gap-4 text-sm text-[var(--text-muted)]">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {item.startDate
                        ? [item.startDate, item.current ? 'Present' : item.endDate].filter(Boolean).join(' – ')
                        : item.duration}
                    </span>
                    {item.location && <span className="flex items-center gap-2"><MapPin size={16} />{item.location}</span>}
                    {item.employmentType && <span>{item.employmentType}</span>}
                  </div>

                  <p className="leading-relaxed text-[var(--text-secondary)]">{item.description}</p>

                  <h3 className="mb-4 mt-8 text-lg font-bold">Key Responsibilities</h3>
                  <ul className="list-disc space-y-3 pl-5 text-[var(--text-secondary)]">
                    {item.responsibilities.map(text => <li key={text}>{text}</li>)}
                  </ul>

                  <h3 className="mb-4 mt-8 text-lg font-bold">Technologies & Tools</h3>
                  <Tags items={item.technologies} />

                  {item.companyWebsite && (
                    <a href={item.companyWebsite} target="_blank" rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-orange">
                      Company Website <ArrowUpRight size={16} />
                    </a>
                  )}
                </Panel>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCTA title="Let's work together"
        description="Connect with me to discuss professional opportunities and data-driven projects."
        to="/contact" label="Contact Me"
      />
    </>
  )
}
