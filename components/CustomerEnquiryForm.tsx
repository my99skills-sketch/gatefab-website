'use client'

import { FormEvent, useState } from 'react'
import { whatsappLink } from '@/lib/site-config'

type Mode = 'fabrication' | 'maintenance'

const field = 'w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-bronze focus:outline-none'
const label = 'mb-2 block text-xs font-mono uppercase tracking-wider text-ink/55'

export default function CustomerEnquiryForm({ mode }: { mode: Mode }) {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (key: string) => String(form.get(key) || '').trim()
    const common = [
      'New Gatefab ' + (mode === 'fabrication' ? 'fabrication enquiry' : 'maintenance request'),
      'Name: ' + value('name'),
      'Phone: ' + value('phone'),
      'Location: ' + value('location'),
    ]
    const details = mode === 'fabrication'
      ? [
          'Project category: ' + value('category'),
          'Material preference: ' + value('material'),
          'Approx. dimensions: ' + value('dimensions'),
          'Project type: ' + value('property'),
          'Requirement: ' + value('details'),
        ]
      : [
          'Service required: ' + value('category'),
          'Urgency: ' + value('urgency'),
          'Issue description: ' + value('details'),
          'Safety concern: ' + value('safety'),
        ]
    const message = [...common, ...details, '', 'I will share drawings/photos in this WhatsApp chat if required.'].join('\n')
    setStatus('Opening WhatsApp. Please send the prepared message to submit your enquiry.')
    window.location.assign(whatsappLink(message))
  }

  const isFabrication = mode === 'fabrication'

  return (
    <form onSubmit={handleSubmit} className="border border-ink/10 bg-paper p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="customer-name">Your name *</label>
          <input className={field} id="customer-name" name="name" required autoComplete="name" placeholder="Full name" />
        </div>
        <div>
          <label className={label} htmlFor="customer-phone">Phone / WhatsApp *</label>
          <input className={field} id="customer-phone" name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="customer-location">Project location *</label>
          <input className={field} id="customer-location" name="location" required placeholder="Area / locality / city" />
        </div>

        {isFabrication ? (
          <>
            <div>
              <label className={label} htmlFor="project-category">What do you need? *</label>
              <select className={field} id="project-category" name="category" required defaultValue="">
                <option value="" disabled>Select a category</option>
                <option>Main / villa gate</option>
                <option>Sliding / swing gate</option>
                <option>Railing</option>
                <option>Safety door</option>
                <option>Laser-cut facade / screen</option>
                <option>Pergola / staircase</option>
                <option>Other metal fabrication</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="project-property">Property / project type</label>
              <select className={field} id="project-property" name="property" defaultValue="Home / villa">
                <option>Home / villa</option>
                <option>Apartment / community</option>
                <option>Commercial</option>
                <option>Builder / architect project</option>
                <option>Industrial</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="project-material">Material preference</label>
              <select className={field} id="project-material" name="material" defaultValue="Not sure — advise me">
                <option>Not sure — advise me</option>
                <option>Mild steel (MS)</option>
                <option>Stainless steel (SS)</option>
                <option>Aluminium</option>
                <option>Combination / other</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="project-size">Approx. dimensions</label>
              <input className={field} id="project-size" name="dimensions" placeholder="e.g. 14 ft wide × 6 ft high" />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className={label} htmlFor="repair-category">What needs repair? *</label>
              <select className={field} id="repair-category" name="category" required defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Gate hinges / alignment</option>
                <option>Sliding gate rollers / track</option>
                <option>Gate lock / latch</option>
                <option>Gate welding / minor fabrication</option>
                <option>Gate motor / automation</option>
                <option>Railing / safety door</option>
                <option>Facade / pergola / other</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="repair-urgency">How urgent is it?</label>
              <select className={field} id="repair-urgency" name="urgency" defaultValue="Routine">
                <option>Routine</option>
                <option>Urgent — needs attention soon</option>
                <option>Security concern</option>
                <option>Possible safety hazard</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="repair-safety">Is anyone at immediate risk?</label>
              <select className={field} id="repair-safety" name="safety" defaultValue="No immediate danger known">
                <option>No immediate danger known</option>
                <option>Yes — immediate danger / injury risk</option>
                <option>Unsure</option>
              </select>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label className={label} htmlFor="customer-details">{isFabrication ? 'Tell us about your project' : 'Describe the problem'} *</label>
          <textarea className={field} id="customer-details" name="details" required rows={4} placeholder={isFabrication ? 'Design idea, approximate quantity, finish, timeline…' : 'What happened? Which part is affected? When did the issue start?'} />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        {isFabrication ? 'Continue to WhatsApp enquiry' : 'Request maintenance support'}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink/50">
        This opens WhatsApp with your enquiry details. Review and send the message to contact Gatefab. You can attach drawings or photos directly in the WhatsApp chat. Enquiry submission does not confirm a quotation, appointment or technician availability.
      </p>
      {status && <p className="mt-3 text-sm text-bronze" role="status">{status}</p>}
    </form>
  )
}
