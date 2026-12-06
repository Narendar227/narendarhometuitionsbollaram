import {
  BookOpenCheck,
  GraduationCap,
  Home,
  PencilRuler,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const SERVICES = [
  {
    icon: Home,
    title: 'One-to-one home tuition',
    desc: 'Arrange focused lessons at home, with a tutor matched to the subject, class and learning priorities you share.',
  },
  {
    icon: UserRound,
    title: 'Subject-focused private tutors',
    desc: 'Share the topics your child is studying and the goals you have in mind so we can discuss a suitable tutor profile.',
  },
  {
    icon: GraduationCap,
    title: 'Individual learning sessions',
    desc: 'A one-to-one setting gives students room to ask questions, revisit difficult ideas and practise at a comfortable pace.',
  },
  {
    icon: BookOpenCheck,
    title: 'Board and exam preparation',
    desc: 'Build a revision routine around the syllabus, key concepts and practice questions for the student’s upcoming assessments.',
  },
  {
    icon: PencilRuler,
    title: 'Concept building and practice',
    desc: 'Work through challenging ideas step by step, then strengthen understanding with guided examples and regular practice.',
  },
  {
    icon: TrendingUp,
    title: 'Support for academic goals',
    desc: 'Whether the goal is to strengthen a subject or keep up with classwork, discuss a plan suited to the student’s current needs.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Tuition shaped around the way your child learns"
          description="Explore home tutoring for everyday learning, subject practice and exam preparation. We’ll discuss the student’s needs and the options available in your area."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ScrollReveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <span
                className="absolute right-5 top-5 font-serif text-5xl font-semibold text-secondary transition-colors group-hover:text-gold/20"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-brand-foreground shadow-lg shadow-brand/20">
                <service.icon className="size-7" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
