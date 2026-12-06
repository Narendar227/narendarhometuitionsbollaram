import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const AREAS = [
  'Bollaram',
  'Miyapur',
  'Mallampet',
  'Bachupally',
  'Ameenpur',
  'Beeramguda',
  'Chandanagar',
  'Patancheru',
  'Tellapur',
  'Hafeezpet',
  'Ramachandrapuram',
  'Rudraram',
  'Sultanpur',
  'Bhanur',
  'Isnapur',
]

export function Areas({ isHomepage = true }: { isHomepage?: boolean }) {
  // Show only 12 areas on homepage, all on dedicated page
  const displayAreas = isHomepage ? AREAS.slice(0, 12) : AREAS

  return (
    <section id="areas" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Zones"
          title={isHomepage ? 'Local home tuition, close to home' : 'Areas we serve around Bollaram'}
          description={isHomepage
            ? 'Based in Bollaram, Narendar Home Tuitions welcomes enquiries from nearby communities. Choose your locality and tell us the class, subjects and timing you’re looking for.'
            : 'Looking for a tutor in Bollaram or a neighboring area? Send us your locality and tuition needs, and we’ll confirm whether a suitable tutor is available.'
          }
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {displayAreas.map((area, i) => (
            <ScrollReveal
              key={area}
              delay={(i % 3) * 80}
              className="group flex items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <MapPin className="size-4" />
              </span>
              <span className="text-sm font-medium text-brand">{area}</span>
            </ScrollReveal>
          ))}
        </div>

        {isHomepage && (
          <ScrollReveal delay={200} className="mt-10 flex justify-center">
            <Button
              render={<Link href="/services-zones" />}
              className="h-12 gap-2 rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand/90"
            >
              See all nearby areas
              <ArrowRight className="size-5" />
            </Button>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
