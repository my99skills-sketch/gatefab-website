'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { products } from '@/data/products'

const groups = [
  { id: 'all', label: 'All services' },
  { id: 'gates', label: 'Gates' },
  { id: 'architectural', label: 'Architectural metalwork' },
]

function groupFor(slug: string) {
  if (slug.includes('gate')) return 'gates'
  return 'architectural'
}

export default function ServiceCatalogue() {
  const [active, setActive] = useState('all')
  const filtered = useMemo(
    () => products.filter((product) => active === 'all' || groupFor(product.slug) === active),
    [active],
  )

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter services">
        {groups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setActive(group.id)}
            aria-pressed={active === group.id}
            className={active === group.id
              ? 'border border-ink bg-ink px-4 py-2.5 text-xs uppercase tracking-wide text-paper'
              : 'border border-ink/20 px-4 py-2.5 text-xs uppercase tracking-wide text-ink/65 hover:border-bronze hover:text-ink'}
          >
            {group.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product, index) => (
          <article key={product.slug} className="flex min-h-[250px] flex-col border border-ink/15 bg-paper p-6 transition-colors hover:border-bronze">
            <div className="font-mono text-xs text-bronze">SERVICE / {String(index + 1).padStart(2, '0')}</div>
            <h2 className="mt-4 text-2xl">{product.name}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">{product.intro}</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href={`/${product.slug}`} className="text-xs font-mono uppercase underline underline-offset-4 hover:text-bronze">Explore service</Link>
              <Link href="/request-quote" className="text-xs font-mono uppercase underline underline-offset-4 hover:text-bronze">Request quote</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
