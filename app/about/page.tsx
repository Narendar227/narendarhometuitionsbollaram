import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { About } from '@/components/site/about'

export const metadata: Metadata = {
  title: 'About Narendar Home Tuitions | Bollaram',
  description:
    'Meet Narendar Home Tuitions, a local Bollaram service helping families explore one-to-one home tuition options for school subjects and study goals.',
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="A local approach to learning at home"
        description="Narendar Home Tuitions helps families in Bollaram find home tuition options shaped around a student’s subjects, class and learning priorities."
        breadcrumbItems={[{ label: 'About Us' }]}
      />
      <About />
    </PageShell>
  )
}
