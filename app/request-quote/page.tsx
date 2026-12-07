import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import CustomerEnquiryForm from '@/components/CustomerEnquiryForm'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Request a Metal Fabrication Quote | Gatefab Bangalore',
  description: 'Request quotations for gates, railings, safety doors, laser-cut facades and custom metal fabrication through Gatefab.',
  path: '/request-quote',
})

export default function RequestQuotePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Get Started', path: '/get-started' }, { name: 'Fabrication Enquiry', path: '/request-quote' }]} />
      <section className="container-page py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="eyebrow mb-3">Fabrication enquiry</div>
            <h1 className="text-4xl leading-tight md:text-5xl">Tell us what you want to build.</h1>
            <p className="mt-5 leading-relaxed text-ink/65">Share the basics of your project. Gatefab will review the requirement and guide you through the next step, including suitable partner options and quotation details where available.</p>
            <div className="mt-8 border-t border-ink/15 pt-5">
              <h2 className="text-xl">Useful information to keep ready</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/65">
                <li>— Approximate width, height and quantity</li>
                <li>— Material and finish preference, if known</li>
                <li>— Site area and expected timeline</li>
                <li>— Drawing, elevation or inspiration image</li>
              </ul>
            </div>
            <div className="mt-7 bg-stone p-5 text-sm leading-relaxed text-ink/65">You do not need complete technical drawings to start. Do not send confidential or highly sensitive drawings until the sharing scope has been discussed and approved.</div>
          </div>
          <div>
            <CustomerEnquiryForm mode="fabrication" />
          </div>
        </div>
      </section>
    </>
  )
}
