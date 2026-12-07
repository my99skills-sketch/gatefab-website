import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'
const columns = [
 { title:'Fabrication', links:[{label:'Designer Gates',href:'/designer-gates-bangalore'},{label:'Laser Cut Gates',href:'/laser-cut-gates-bangalore'},{label:'Railings',href:'/architectural-railings-bangalore'},{label:'Laser Cut Facades',href:'/laser-cut-facades-bangalore'},{label:'Request a Quote',href:'/request-quote'}]},
 { title:'Services', links:[{label:'Maintenance & Repairs',href:'/maintenance'},{label:'How Gatefab Works',href:'/#how-it-works'},{label:'Projects',href:'/projects'},{label:'Architects & Builders',href:'/architects-builders'}]},
 { title:'Company', links:[{label:'About Gatefab',href:'/about'},{label:'Contact',href:'/contact'}]},
]
export default function Footer() {
 return <footer className="mt-24 bg-ink text-paper"><div className="container-page grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
  <div className="col-span-2 md:col-span-1"><div className="mb-3 font-display text-2xl">GATEFAB</div><p className="text-sm leading-relaxed text-paper/60">A managed network for metal fabrication and maintenance enquiries.</p></div>
  {columns.map(col=><div key={col.title}><div className="eyebrow mb-4 text-bronze-light">{col.title}</div><ul className="space-y-2 text-sm text-paper/70">{col.links.map(link=><li key={link.href}><Link href={link.href} className="transition-colors hover:text-paper">{link.label}</Link></li>)}</ul></div>)}
  <div><div className="eyebrow mb-4 text-bronze-light">Contact</div><ul className="space-y-2 text-sm text-paper/70"><li>{siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}</li><li>{siteConfig.phone}</li><li>{siteConfig.email}</li></ul></div>
 </div><div className="border-t border-paper/10 py-6 text-center text-xs text-paper/40">© {new Date().getFullYear()} Gatefab. Fabrication & maintenance coordination, Bangalore.</div></footer>
}
