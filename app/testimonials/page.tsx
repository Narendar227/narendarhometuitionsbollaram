import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'

export const metadata: Metadata = {
  title: 'Family and Tutor Feedback | Narendar Home Tuitions',
  description:
    'Explore feedback shared by the Narendar Home Tuitions community in Bollaram, with stories published only when contributors give permission.',
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Testimonials"
        title="Experiences from our learning community"
        description="We value the perspectives of parents, students and tutors. Shared stories belong here once contributors choose to provide them."
        breadcrumbItems={[{ label: 'Testimonials' }]}
      />
      <Testimonials />
    </PageShell>
  )
}
