import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { MapSection } from '@/components/site/map-section'

export const metadata: Metadata = {
  title: 'Contact and Enquiries | Narendar Home Tuitions',
  description:
    'Contact Narendar Home Tuitions in Bollaram to ask about a private tutor, subject-wise home tuition or availability in your area.'
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about tuition"
        description="Tell us the student’s class, subjects and locality. We’ll answer your questions and discuss the tutor options currently available."
        breadcrumbItems={[{ label: 'Contact Us' }]}
      />
      <MapSection />
    </PageShell>
  )
}
