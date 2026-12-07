import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import CustomerEnquiryForm from '@/components/CustomerEnquiryForm'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Gate Repair & Metalwork Maintenance | Gatefab Bangalore',
  description: 'Request gate repair and metalwork maintenance for hinges, sliding rollers, tracks, locks, welding and gate automation in South Bangalore.',
  path: '/maintenance',
})

const services = [
  ['Gate hinges & alignment', 'Sagging gates, stiff hinges, misalignment and closing issues.'],
  ['Sliding gate rollers & tracks', 'Movement issues, worn rollers, track alignment and related mechanical faults.'],
  ['Locks, latches & welding', 'Lock and latch issues, minor welding and metalwork repairs.'],
  ['Gate automation', 'Motor, remote and control issues — subject to qualified technician availability.'],
]

export default function MaintenancePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Maintenance', path: '/maintenance' }]} />
      <section className="container-page py-12 md:py-16">
        <div className="max-w-3xl">
          <div className="eyebrow mb-3">Gatefab maintenance</div>
          <h1 className="text-4xl leading-tight md:text-6xl">Keep your gates and metalwork working safely.</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/65">Describe the issue and your location. Gatefab will review the request and coordinate with an appropriately capable service partner where available.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, description], index) => (
            <article key={title} className="border-t border-ink/20 pt-5">
              <div className="font-mono text-xs text-bronze">0{index + 1}</div>
              <h2 className="mt-3 text-xl">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{description}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl">Request maintenance support</h2>
            <p className="mt-4 leading-relaxed text-ink/65">Please describe what has failed, whether the gate is stuck open or closed, and whether there is a safety or security concern. Photos or a short video can help with initial assessment.</p>
            <div className="mt-7 border border-amber-700/20 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
              <strong>Safety first:</strong> If there is immediate danger, risk of injury, electrical danger or an unstable heavy gate, keep people away and contact the appropriate emergency service. Do not attempt unsafe repairs. Submitting this form does not create an emergency dispatch or guarantee immediate technician attendance.
            </div>
            <Link href="/get-started" className="mt-6 inline-block text-sm underline underline-offset-4">Back to all Gatefab services</Link>
          </div>
          <CustomerEnquiryForm mode="maintenance" />
        </div>
      </section>
    </>
  )
}
