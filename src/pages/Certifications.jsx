import { Award, Trophy, ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/certifications'
import { achievements } from '../data/achievements'
import { PageHeader, Panel, PageCTA } from '../components/ProfessionalUI'

export default function Certifications() {
  return (
    <>
      <PageHeader eyebrow="Learning and recognition" title="Certifications &" accent="Achievements"
        description="Professional credentials, continuous learning and recognition for innovation."
      />

      <section className="section-padding">
        <div className="site-container">
          <h2 className="mb-8 text-3xl font-bold">Professional Certifications</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map(item => (
              <Panel key={item.id}>
                <Award size={44} className="mb-6 text-brand-orange" />
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-brand-orange">{item.issuer} · {item.platform}</p>
                {item.issueDate && <p className="mt-3">Issued: {item.issueDate}</p>}
                {item.credentialId && <p className="mt-3 text-sm">Credential ID: {item.credentialId}</p>}
                {item.image && <img src={item.image} alt={item.title} loading="lazy" className="mt-6 w-full rounded-xl" />}
                {item.credentialUrl && (
                  <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-brand-orange">
                    Verify Credential <ArrowUpRight size={16} />
                  </a>
                )}
              </Panel>
            ))}
          </div>

          <h2 className="mb-8 mt-20 text-3xl font-bold">Awards & Achievements</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {achievements.map(item => (
              <Panel key={item.id}>
                <Trophy size={44} className="mb-6 text-brand-orange" />
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 font-semibold text-brand-orange">{item.event}</p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{item.location}</p>
                <p className="mt-6 leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
                {item.project && (
                  <div className="mt-6 rounded-xl bg-[var(--background)] p-4">
                    <p className="text-sm text-[var(--text-muted)]">Startup Project</p>
                    <p className="mt-2 text-lg font-bold">{item.project}</p>
                  </div>
                )}
                {item.image && <img src={item.image} alt={item.title} loading="lazy" className="mt-6 w-full rounded-xl" />}
                {item.credentialUrl && (
                  <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-brand-orange">
                    View Credential <ArrowUpRight size={16} />
                  </a>
                )}
              </Panel>
            ))}
          </div>
        </div>
      </section>

      <PageCTA title="Continuous learning through practical work"
        description="Discover my data analytics and data engineering projects."
        to="/projects" label="View Projects"
      />
    </>
  )
}
