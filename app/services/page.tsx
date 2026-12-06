import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Services } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'

export const metadata: Metadata = {
  title: 'Home Tuition Services | Narendar Home Tuitions',
  description:
    'Explore one-to-one home tuition options in Bollaram, from subject support and homework guidance to exam preparation for school students.',
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Home tuition for the work ahead"
        description="Whether a student needs help with a topic, regular subject practice or an upcoming exam, start with a conversation about what would help most."
        breadcrumbItems={[{ label: 'Services' }]}
      />
      <Services />
      <HowItWorks />
    </PageShell>
  )
}
