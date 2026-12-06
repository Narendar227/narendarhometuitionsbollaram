import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { WhyChooseUs } from '@/components/site/why-choose-us'

export const metadata: Metadata = {
  title: 'Why Narendar Home Tuitions | Bollaram',
  description:
    'See how Narendar Home Tuitions approaches tutor enquiries, one-to-one learning, local availability and clear conversations with families.'
}

export default function WhyChooseUsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="A practical way to find a tutor"
        description="We focus on listening first: what the student is learning, where support is needed and what arrangements suit the family."
        breadcrumbItems={[{ label: 'Why Choose Us' }]}
      />
      <WhyChooseUs />
    </PageShell>
  )
}
