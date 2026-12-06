import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinParentForm } from '@/components/site/join-parent-form'

export const metadata: Metadata = {
  title: 'Find a Home Tutor | Parent Enquiry',
  description:
    'Share your child’s class, subjects, locality and preferred schedule to enquire about home tuition with Narendar Home Tuitions in Bollaram.',
}

export default function JoinParentPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Parent"
        title="Start with your child’s learning needs"
        description="Share a few details about the student and the support you’re looking for. We’ll review your enquiry and follow up to discuss next steps."
        breadcrumbItems={[{ label: 'Join as Parent' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinParentForm />
        </div>
      </section>
    </PageShell>
  )
}
