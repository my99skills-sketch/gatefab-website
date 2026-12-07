import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Start a Gatefab Request | Fabrication & Maintenance',
  description: 'Choose a Gatefab customer journey: request a metal fabrication quotation or get help with a gate and metalwork repair in Bangalore.',
  path: '/get-started',
})

export default function GetStartedPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Get Started', path: '/get-started' }]} />
      <section className="container-page py-12 md:py-20">
        <div className="eyebrow mb-3">How can we help?</div>
        <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">One starting point. The right metalwork service.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/65">Choose what you need. We’ll collect the details, understand the scope and guide you to the next step.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="blueprint-frame border border-ink/15 bg-paper p-7 md:p-10">
            <div className="eyebrow mb-4">01 / New project</div>
            <h2 className="text-3xl md:text-4xl">I need fabrication</h2>
            <p className="mt-4 leading-relaxed text-ink/65">For new gates, railings, safety doors, facades, pergolas, staircases and custom metalwork.</p>
            <ul className="mt-6 space-y-2 text-sm text-ink/70">
              <li>— Share your project category and location</li>
              <li>— Add dimensions and material preferences</li>
              <li>— Share drawings or reference images on WhatsApp</li>
            </ul>
            <Link href="/request-quote" className="btn-primary mt-8">Request fabrication quotes</Link>
          </article>
          <article className="blueprint-frame border border-ink/15 bg-paper p-7 md:p-10">
            <div className="eyebrow mb-4">02 / Existing installation</div>
            <h2 className="text-3xl md:text-4xl">I need maintenance</h2>
            <p className="mt-4 leading-relaxed text-ink/65">For gate hinges, rollers, tracks, locks, welding, gate automation and other metalwork repairs.</p>
            <ul className="mt-6 space-y-2 text-sm text-ink/70">
              <li>— Describe the fault and urgency</li>
              <li>— Tell us where the work is required</li>
              <li>— Share photos or a short video on WhatsApp</li>
            </ul>
            <Link href="/maintenance" className="btn-primary mt-8">Request maintenance support</Link>
          </article>
        </div>
        <p className="mt-8 text-xs text-ink/50">Gatefab coordinates customer enquiries with suitable service partners. Partner availability, quotation and service timing are confirmed only after review and acceptance.</p>
      </section>
    </>
  )
}
