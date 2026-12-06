import {
  Award,
  BadgeCheck,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  IndianRupee,
  UserRound,
  Users,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FEATURES = [
  {
    icon: Award,
    title: 'A considered tutor match',
    desc: 'We begin with the student’s class, subjects and goals, then discuss tutor options that fit the request.',
  },
  {
    icon: BadgeCheck,
    title: 'Clear tutor information',
    desc: 'Ask us about a tutor’s subject experience and the information available before making a decision.',
  },
  {
    icon: UserRound,
    title: 'Individual attention',
    desc: 'One-to-one lessons give students space to ask questions and work through topics at their own pace.',
  },
  {
    icon: CalendarClock,
    title: 'A schedule that fits',
    desc: 'Share the days and times that work for your family so availability can be considered from the start.',
  },
  {
    icon: IndianRupee,
    title: 'Fees discussed upfront',
    desc: 'Discuss the expected fee and lesson arrangement directly with us before you decide.',
  },
  {
    icon: BrainCircuit,
    title: 'Learn with understanding',
    desc: 'Encourage students to understand how ideas connect, not just memorise an answer.',
  },
  {
    icon: ClipboardCheck,
    title: 'Progress conversations',
    desc: 'Keep parents informed about lesson priorities and the topics the student is practising.',
  },
  {
    icon: Users,
    title: 'Lessons with a clear focus',
    desc: 'Set practical lesson priorities around the student’s current coursework, questions and goals.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Thoughtful home tuition, built around your family"
          description="A local enquiry, a clear conversation about your needs and a tutor option to consider—without a one-size-fits-all pitch."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={(i % 4) * 80}
              className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-brand/5"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold text-brand">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
