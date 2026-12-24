import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Projects } from '@/components/projects'
import { Certifications } from '@/components/certifications'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { InstallPwa } from '@/components/install-pwa'
import { profile } from '@/lib/portfolio-data'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  alternateName: profile.callsign,
  jobTitle: profile.role,
  url: profile.website,
  email: profile.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Iligan City',
    addressCountry: 'PH',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: profile.institution,
  },
  sameAs: [profile.socials.github, profile.socials.linkedin],
  knowsAbout: [
    'Embedded Systems',
    'Edge AI',
    'FreeRTOS',
    'STM32',
    'ESP32',
    'IoT Telemetry',
    'Full-stack Web Development',
  ],
}

export default function Page() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <InstallPwa />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="overflow-x-clip">
        <Hero />
        <Projects />
        <About />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  )
}
