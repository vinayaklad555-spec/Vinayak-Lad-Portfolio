import { Link } from 'react-router-dom'
import logoMark from '../assets/Logo Main.svg'
import monarchButterfly from '../assets/Animated Monarch Butterfly Flap Cycle.gif'
import shinchan from '../assets/Shinchan gif.svg'
import resumeButton from '../assets/Dowonload Reusme button State=Primary.svg'
import resumeButtonHover from '../assets/Dowonload Reusme button State=hover.svg'
import emailButton from '../assets/Email me button State=Secondary.svg'
import emailButtonHover from '../assets/Email me button State=Hover.svg'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SectionDescription from '../components/ui/SectionDescription.jsx'
import './workshop-page.css'

function WorkshopPage() {
  return (
    <div className="workshop-page">
      <header className="workshop-header">
        <Link className="workshop-header__brand" to="/" aria-label="Vinayak Lad home">
          <img src={logoMark} alt="" />
          <span>VINAYAK LAD</span>
        </Link>
        <nav className="workshop-header__nav" aria-label="Main navigation">
          <Link to="/#work">WORK</Link>
          <a href="#workshop-title" aria-current="page">WORKSHOP</a>
          <Link to="/#resume">RESUME</Link>
        </nav>
      </header>

      <main className="workshop-main">
        <section className="workshop-hero" aria-labelledby="workshop-title">
          <img className="workshop-hero__butterfly" src={monarchButterfly} alt="" aria-hidden="true" />
          <SectionHeading as="h1" title="Workshop" id="workshop-title" />
          <SectionDescription className="workshop-hero__description">
            A home for side projects, spontaneous ideas, and creative rabbit holes. Think of it as a living design dump where I explore, create, and occasionally obsess over new directions. Scroll down to discover more of the work that fuels my curiosity.
          </SectionDescription>
          <div className="workshop-hero__actions">
            <Link className="workshop-button" to="/#resume" aria-label="Download resume">
              <img className="workshop-button__default" src={resumeButton} alt="" />
              <img className="workshop-button__hover" src={resumeButtonHover} alt="" />
              <span className="workshop-button__shine" aria-hidden="true" />
            </Link>
            <a className="workshop-button" href="mailto:vinayaklad796@gmail.com" aria-label="Email me">
              <img className="workshop-button__default" src={emailButton} alt="" />
              <img className="workshop-button__hover" src={emailButtonHover} alt="" />
              <span className="workshop-button__shine" aria-hidden="true" />
            </a>
          </div>
          <img className="workshop-hero__shinchan" src={shinchan} alt="Shinchan dancing." />
        </section>
      </main>
    </div>
  )
}

export default WorkshopPage
