import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Home Tuition Areas | Bollaram and Nearby',
  description:
    'Check home tuition availability in Bollaram, Miyapur, Mallampet, Ameenpur, Beeramguda and nearby neighborhoods with Narendar Home Tuitions.',
  keywords: [
    'service zones',
    'coverage areas',
    'Hyderabad neighborhoods',
    'home tuition areas',
    'Narendar Home Tuitions',
  ],
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Tuition enquiries around Bollaram"
        description="Based in Bollaram, we hear from families across nearby localities. Send us your area and requirements, and we’ll let you know whether tutor availability matches."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
