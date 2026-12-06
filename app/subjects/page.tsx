import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Curriculum } from '@/components/site/curriculum'

export const metadata: Metadata = {
  title: 'Subjects and School Levels | Narendar Home Tuitions',
  description:
    'Ask about home tuition for Maths, Science, languages, commerce and other school subjects across classes and boards in Bollaram.',
}

export default function SubjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Subjects"
        title="Subject-wise tuition, shaped to the student"
        description="From Maths and Science to languages and commerce, tell us the class, board and topics where a student would value extra support."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Subjects' },
        ]}
      />
      <Curriculum />
    </PageShell>
  )
}
