import HeroSection from '../sections/HeroSection.jsx'
import AboutSection from '../sections/AboutSection.jsx'
import WorkSection from '../sections/WorkSection.jsx'
import ResumeSection from '../sections/ResumeSection.jsx'
import CreativeCornerSection from '../sections/CreativeCornerSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import './home-page.css'

function HomePage() {
  return (
    <div className="home-page">
      <SiteHeader revealAfterHero />
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <ResumeSection />
      <CreativeCornerSection />
      <ContactSection />
    </div>
  )
}

export default HomePage
