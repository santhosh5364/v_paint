import { Hero } from '../components/Hero'
import { ServiceList } from '../components/ServiceList'
import { WhyChooseUs } from '../components/WhyChooseUs'
import { OurWork } from '../components/OurWork'
import { WorkShowcase } from '../components/WorkShowcase'
import { Testimonials } from '../components/Testimonials'
import { FounderStrip } from '../components/FounderStrip'
import { GalleryGrid } from '../components/GalleryGrid'
import { HowItWorks } from '../components/HowItWorks'
import { FaqSection } from '../components/FaqSection'
import { ServiceMap } from '../components/ServiceMap'
import { FinalCta } from '../components/FinalCta'

export function HomePage() {
  return (
    <>
      <Hero />
      <ServiceList showAllLink limited />
      <WhyChooseUs />
      <OurWork limited />
      <WorkShowcase />
      <Testimonials />
      <FounderStrip />
      <GalleryGrid limited />
      <HowItWorks />
      <FaqSection />
      <ServiceMap />
      <FinalCta />
    </>
  )
}
