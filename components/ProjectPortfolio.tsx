'use client'

import { useMemo, useState } from 'react'
import type { Project } from '@/data/projects'

const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'gate', label: 'Gates' },
  { id: 'railing', label: 'Railings' },
  { id: 'facade', label: 'Facades & screens' },
  { id: 'other', label: 'Other metalwork' },
]

function matches(project: Project, filter: string) {
  if (filter === 'all') return true
  const text = `${project.title} ${project.gateType} ${project.propertyType}`.toLowerCase()
  if (filter === 'gate') return text.includes('gate')
  if (filter === 'railing') return text.includes('railing')
  if (filter === 'facade') return text.includes('facade') || text.includes('screen')
  return !/(gate|railing|facade|screen)/.test(text)
}

export default function ProjectPortfolio({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState('all')
  const filtered = useMemo(() => projects.filter((project) => matches(project, active)), [projects, active])

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter project portfolio">
        {filters.map((filter) => (
          <button key={filter.id} type="button" onClick={() => setActive(filter.id)} aria-pressed={active === filter.id}
            className={active === filter.id
              ? 'border border-ink bg-ink px-4 py-2.5 text-xs uppercase tracking-wide text-paper'
              : 'border border-ink/20 px-4 py-2.5 text-xs uppercase tracking-wide text-ink/65 hover:border-bronze hover:text-ink'}>
            {filter.label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article key={project.slug} className="border border-ink/10">
              <div className="blueprint-frame flex aspect-[4/3] items-center justify-center bg-ink/5">
                <span className="px-5 text-center font-mono text-xs text-ink/35">Project photography to be added</span>
              </div>
              <div className="p-5">
                <div className="mb-1 font-mono text-xs text-ink/45">{project.location}</div>
                <h2 className="text-xl">{project.title}</h2>
                <p className="mt-2 text-sm text-ink/60">{project.gateType} · {project.material} · {project.finish}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-ink/25 bg-paper px-6 py-14 text-center">
          <div className="font-mono text-xs uppercase tracking-widest text-bronze">Portfolio being prepared</div>
          <h2 className="mt-4 text-2xl">Verified project stories will appear here.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/60">
            Gatefab will publish project photographs and specifications after the work and publication permissions are verified. We do not display sample projects as completed customer work.
          </p>
        </div>
      )}
    </>
  )
}
