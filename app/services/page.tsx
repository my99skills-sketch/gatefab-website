import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import ServiceCatalogue from '@/components/ServiceCatalogue'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Metal Fabrication Services | Gates, Railings & Facades | Gatefab',
  description: 'Explore Gatefab metalwork services including designer gates, sliding gates, railings, safety doors, laser-cut facades and custom fabrication in Bangalore.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} />
      <section className="container-page py-12 md:py-16">
        <div className="eyebrow mb-3">Gatefab service catalogue</div>
        <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">Explore metalwork built around your project.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/65">Browse the service categories, understand the scope and start an enquiry. Final design, material, dimensions, technical suitability and pricing are confirmed for each project.</p>
        <div className="mt-10"><ServiceCatalogue /></div>
        <div className="mt-14 grid gap-6 border-t border-ink/15 pt-8 md:grid-cols-2">
          <div><div className="eyebrow mb-2">Existing installation</div><h2 className="text-2xl">Need a repair instead?</h2><p className="mt-2 text-sm text-ink/60">Request maintenance for supported gate and metalwork issues.</p><Link href="/maintenance" className="mt-4 inline-block text-xs font-mono uppercase underline underline-offset-4">Maintenance support</Link></div>
          <div><div className="eyebrow mb-2">Have a custom requirement?</div><h2 className="text-2xl">Tell us what you want to build.</h2><p className="mt-2 text-sm text-ink/60">Share your dimensions, drawings or reference ideas to begin a project enquiry.</p><Link href="/request-quote" className="mt-4 inline-block text-xs font-mono uppercase underline underline-offset-4">Request a quotation</Link></div>
        </div>
      </section>
    </>
  )
}
