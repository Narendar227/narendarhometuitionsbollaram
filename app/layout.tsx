import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Narendar Home Tuitions | Home Tuition in Bollaram, Hyderabad',
    template: '%s | Narendar Home Tuitions Bollaram',
  },
  description:
    'Find home tuition in Bollaram, Hyderabad. Narendar Home Tuitions helps families discuss one-to-one lessons, school subjects, class levels and local tutor availability.',
  keywords: [
    'home tuition Hyderabad',
    'home tutors Bollaram',
    'home tuition Bollaram',
    'private tutors Hyderabad',
    'CBSE tuition Hyderabad',
    'ICSE home tuition Hyderabad',
    'home tuition in Miyapur',
    'one on one tutoring Bollaram',
    'Narendar Home Tuitions Bollaram',
    'home tutors in Ameenpur',
    'tutors near Patancheru',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Narendar Home Tuitions | Home Tuition in Bollaram, Hyderabad',
    description:
      'Explore one-to-one home tuition options for school subjects in Bollaram and nearby Hyderabad neighborhoods. Share your learning needs and ask about local tutor availability.',
    images: [
      {
        url: '/images/narendar-logo.png',
        width: 1200,
        height: 1200,
        alt: 'Narendar Home Tuitions logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narendar Home Tuitions | Home Tuition in Bollaram, Hyderabad',
    description:
      'Ask about subject-wise home tuition for school students in Bollaram and nearby Hyderabad neighborhoods.',
    images: ['/images/narendar-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#053067',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: `${siteUrl}/images/narendar-logo.png`,
  url: siteUrl,
  telephone: '+91-6302267422',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in Bollaram, Hyderabad, including nearby North West Hyderabad neighborhoods.',
  address: {
    '@type': 'PostalAddress',
streetAddress: 'H84R+RJ, Bollaram',
    addressLocality: 'Bollaram',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: [
    'Bollaram',
    'Miyapur',
    'Mallampet',
    'Ameenpur',
    'Beeramguda',
    'Chandanagar',
    'Patancheru',
    'Tellapur',
    'Hafeezpet',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
