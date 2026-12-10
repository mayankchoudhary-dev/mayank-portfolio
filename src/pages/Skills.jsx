import { useState } from 'react'
import { Code2, ChartNoAxesCombined, Database, ChartColumn, Workflow, Cloud, Search } from 'lucide-react'
import { skillCategories, featuredSkills } from '../data/skills'
import { PageHeader, Panel, Tags, PageCTA } from '../components/ProfessionalUI'

const icons = { Code2, ChartNoAxesCombined, Database, ChartColumn, Workflow, Cloud }

export default function Skills() {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()

  const categories = skillCategories.map(category => ({
    ...category,
    skills: category.title.toLowerCase().includes(query)
      ? category.skills
      : category.skills.filter(skill => skill.name.toLowerCase().includes(query))
  })).filter(category => category.skills.length > 0)

  return (
    <>
      <PageHeader eyebrow="Technical expertise" title="Skills &" accent="Technologies"
        description="The programming languages, analytical methods, databases and tools I use to work with data."
      />

      <section className="section-padding">
        <div className="site-container">
          <Panel className="mb-10">
            <h2 className="mb-5 text-2xl font-bold">Core Technical Toolkit</h2>
            <Tags items={featuredSkills} />
          </Panel>

          <div className="relative mb-10 max-w-xl">
            <Search size={20} className="absolute left-4 top-4 text-[var(--text-muted)]" />
            <input type="search" value={search} onChange={event => setSearch(event.target.value)}
              placeholder="Search skills or technologies..."
              aria-label="Search technical skills"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-4 pl-12 pr-4"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map(category => {
              const Icon = icons[category.icon] || Code2

              return (
                <Panel key={category.id} className="transition-colors hover:border-brand-orange">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                    <Icon size={28} aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold">{category.title}</h2>
                  <p className="my-4 text-sm leading-relaxed text-[var(--text-secondary)]">{category.description}</p>
                  <div className="space-y-3">
                    {category.skills.map(skill => (
                      <div key={skill.name} className="flex items-center justify-between gap-3 rounded-lg bg-[var(--background)] p-3">
                        <span className="text-sm font-medium">{skill.name}</span>
                        {skill.level && <span className="text-xs text-brand-orange">{skill.level}</span>}
                      </div>
                    ))}
                  </div>
                </Panel>
              )
            })}
          </div>

          {categories.length === 0 && (
            <Panel className="text-center">
              <p>No matching skills found.</p>
              <button onClick={() => setSearch('')} className="mt-4 text-brand-orange">Clear search</button>
            </Panel>
          )}
        </div>
      </section>

      <PageCTA title="Skills in action"
        description="Explore how these technologies are applied in my portfolio projects."
        to="/projects" label="Explore Projects"
      />
    </>
  )
}
