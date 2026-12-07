import Link from 'next/link'
import ProcessTimeline from '@/components/ProcessTimeline'
import FAQSection from '@/components/FAQSection'

const faqs = [
 { question: 'How does Gatefab work?', answer: 'Share your fabrication requirement. Gatefab reviews the scope, identifies suitable partners where available, helps compare quotations and coordinates agreed project milestones.' },
 { question: 'Will I receive multiple quotations?', answer: 'Gatefab aims to provide a useful comparison from suitable available partners. The number of quotations depends on project type, location, capability and availability; a fixed number is not guaranteed.' },
 { question: 'Can I share drawings?', answer: 'You can share drawings or reference images during the enquiry. Discuss intended recipients and use before sharing confidential technical files.' },
 { question: 'Can Gatefab help with repairs?', answer: 'Submit a maintenance request for supported gate and metalwork categories. Provider, scope, charges and timing are confirmed before service.' },
]
const categories = [
 ['Designer & main gates','Custom gates for villas, homes and commercial properties.'],
 ['Sliding & swing gates','Gate systems planned around opening, site and usage.'],
 ['Railings & safety doors','Architectural and functional metalwork for properties.'],
 ['Laser-cut facades & screens','Patterned metal panels and architectural screens.'],
 ['Pergolas & staircases','Custom metal structures assessed project by project.'],
 ['Custom metal fabrication','Special requirements reviewed case by case.'],
]
export default function HomePage() {
 return <>
  <section className="container-page grid items-center gap-10 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-2">
   <div>
    <div className="eyebrow mb-5">A managed metalwork marketplace · Bangalore</div>
    <h1 className="max-w-2xl text-5xl leading-[1.05] md:text-6xl">Your metalwork project. The right partner. One coordinated journey.</h1>
    <p className="mb-8 mt-6 max-w-xl text-lg leading-relaxed text-ink/65">From a new designer gate to a repair on an existing installation, Gatefab helps you explain the requirement, connect with suitable fabrication partners and keep the work organised.</p>
    <div className="flex flex-wrap gap-3"><Link href="/get-started" className="btn-primary">Start a request</Link><Link href="/projects" className="btn-secondary">Explore projects</Link></div>
    <p className="mt-6 text-xs font-mono text-ink/45">Bangalore service network · Fabrication & maintenance enquiries</p>
   </div>
   <div className="blueprint-frame overflow-hidden border border-ink/10 bg-ink/5"><img src="/images/gatefab-hero.jpg" alt="Architectural metal gate design by Gatefab" className="aspect-[4/3] w-full object-cover" /></div>
  </section>
  <section className="border-y border-ink/10 bg-paper"><div className="container-page grid gap-6 py-10 md:grid-cols-2">
   <Link href="/request-quote" className="group border border-ink/15 p-7 transition-colors hover:border-bronze md:p-9"><div className="eyebrow mb-3">01 / New project</div><h2 className="text-3xl">I need fabrication</h2><p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/60">Gates, railings, safety doors, facades, pergolas, staircases and custom metalwork.</p><span className="mt-6 inline-block text-sm font-mono underline underline-offset-4 group-hover:text-bronze">Request a quotation →</span></Link>
   <Link href="/maintenance" className="group border border-ink/15 p-7 transition-colors hover:border-bronze md:p-9"><div className="eyebrow mb-3">02 / Existing installation</div><h2 className="text-3xl">I need maintenance</h2><p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/60">Gate hinges, rollers, tracks, locks, welding, automation and metalwork repairs.</p><span className="mt-6 inline-block text-sm font-mono underline underline-offset-4 group-hover:text-bronze">Request service support →</span></Link>
  </div></section>
  <section className="container-page py-20"><div className="eyebrow mb-3">What we coordinate</div><h2 className="max-w-2xl text-4xl md:text-5xl">Metalwork for the built environment.</h2><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map(([title,desc],i)=><article key={title} className="border-t border-ink/20 pt-5"><div className="font-mono text-xs text-bronze">0{i+1}</div><h3 className="mt-3 text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ink/60">{desc}</p></article>)}</div><div className="mt-8 flex flex-wrap gap-4"><Link href="/services" className="text-sm underline underline-offset-4">Browse all services</Link><Link href="/designer-gates-bangalore" className="text-sm underline underline-offset-4">Explore gates</Link><Link href="/architectural-railings-bangalore" className="text-sm underline underline-offset-4">Explore railings</Link><Link href="/laser-cut-facades-bangalore" className="text-sm underline underline-offset-4">Explore facades</Link></div></section>
  <section id="how-it-works" className="border-y border-ink/10 bg-paper py-4"><div className="container-page py-16"><div className="eyebrow mb-3">The Gatefab process</div><h2 className="mb-10 text-4xl md:text-5xl">A clearer way to get work done.</h2><ProcessTimeline /></div></section>
  <section className="container-page py-20"><div className="grid gap-8 lg:grid-cols-2 lg:items-center"><div><div className="eyebrow mb-3">A managed network</div><h2 className="text-4xl md:text-5xl">More than a list of fabricators.</h2></div><p className="leading-relaxed text-ink/65">Gatefab helps structure the enquiry, identify partners whose stated capabilities fit the requirement, organise quotation details and coordinate agreed milestones. Final scope, technical suitability, price and schedule are confirmed with the customer and service provider before work begins.</p></div><div className="mt-10 grid gap-6 md:grid-cols-3">{[['Clear requirements','A guided enquiry captures the project details needed for a useful review.'],['Suitable partner options','Suggestions depend on category capability, location and current availability.'],['Documented coordination','Keep agreed scope, quotation, updates and handover information together.']].map(([title,body])=><article key={title} className="border-t border-ink/15 pt-5"><h3 className="text-xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ink/60">{body}</p></article>)}</div></section>
  <section className="bg-ink text-paper"><div className="container-page py-20 text-center"><div className="eyebrow text-bronze-light">Start with your requirement</div><h2 className="mx-auto mt-4 max-w-3xl text-4xl md:text-5xl">Tell us what you need. We’ll help with the next step.</h2><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/get-started" className="btn-primary bg-bronze hover:bg-bronze-dark">Get started</Link><Link href="/maintenance" className="btn-secondary border-paper/40 text-paper hover:border-paper">Maintenance support</Link></div></div></section>
  <section className="container-page py-16"><FAQSection faqs={faqs} /></section>
 </>
}
