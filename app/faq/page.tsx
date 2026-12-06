import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Faq } from '@/components/site/faq'

export const metadata: Metadata = {
  title: 'Home Tuition FAQs | Narendar Home Tuitions',
  description:
    'Find practical answers about tutor enquiries, subjects, service areas, scheduling and fees for home tuition in Bollaram.'
}

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQ"
        title="Questions before you get started?"
        description="Here are answers to common questions families ask when looking for a private home tutor."
        breadcrumbItems={[{ label: 'FAQ' }]}
      />
      <Faq />
    </PageShell>
  )
}
