import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ProjectPortfolio from '@/components/ProjectPortfolio'
import { buildMetadata } from '@/lib/seo'
import { projects } from '@/data/projects'

export const metadata: Metadata = buildMetadata({
  title: 'Gatefab Project Portfolio | Gates & Architectural Metalwork',
  description: 'Explore Gatefab project work in designer gates and architectural metalwork. Verified project stories are published as customer permissions and details are confirmed.',
  path: '/projects',
})

export default function ProjectsPage() {
  const verifiedProjects = projects.filter((project) => !project.isPlaceholder)
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }]} />
      <section className="container-page pb-16 pt-10 md:pt-14">
        <div className="eyebrow mb-3">Project portfolio</div>
        <h1 className="mb-6 max-w-3xl text-4xl leading-tight md:text-6xl">Ideas, details and metalwork in context.</h1>
        <p className="mb-10 max-w-2xl leading-relaxed text-ink/65">Browse completed work and project stories. Only projects with verified details and appropriate publication permission are eligible to appear here.</p>
        <ProjectPortfolio projects={verifiedProjects} />
        <div className="mt-14 flex flex-col gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-2xl">Have a project in mind?</h2><p className="mt-2 text-sm text-ink/60">Share your requirement and explore the next step with Gatefab.</p></div>
          <Link href="/get-started" className="btn-primary">Start a request</Link>
        </div>
      </section>
    </>
  )
}
