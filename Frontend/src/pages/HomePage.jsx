import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import FloatingActions from '../components/layout/FloatingActions'
import HeroSection from '../components/sections/HeroSection'
import BrandsSection from '../components/sections/BrandsSection'
import ServicesSection from '../components/sections/ServicesSection'
import WhyUsSection from '../components/sections/WhyUsSection'
import HowItWorksSection from '../components/sections/HowItWorksSection'
import RewardsSection from '../components/sections/RewardsSection'
import DestinationsSection from '../components/sections/DestinationsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import FAQSection from '../components/sections/FAQSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pb-20 lg:pb-0">
        <HeroSection />
        <BrandsSection />
        <ServicesSection />
        <WhyUsSection />
        <HowItWorksSection />
        <RewardsSection />
        <DestinationsSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
