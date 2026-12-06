import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinTutorForm } from '@/components/site/join-tutor-form'

export const metadata: Metadata = {
  title: 'Teach with Narendar Home Tuitions | Tutor Enquiry',
  description:
    'Share your teaching subjects, qualifications, experience and preferred areas with Narendar Home Tuitions in Bollaram.'
}

export default function JoinTutorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Tutor"
        title="Bring your teaching experience to local families"
        description="Tell us about the subjects and classes you teach, your experience and the areas you can reach. We’ll review your details and get in touch if there’s a suitable opening."
        breadcrumbItems={[{ label: 'Join as Tutor' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinTutorForm />
        </div>
      </section>
    </PageShell>
  )
}
