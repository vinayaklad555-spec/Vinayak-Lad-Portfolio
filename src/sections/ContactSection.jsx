import { ArrowUpRight } from 'lucide-react'
import blueButterfly from '../assets/Animated Blue Butterfly Wingbeats (1).gif'
import monarchButterfly from '../assets/Animated Monarch Butterfly Flap Cycle.gif'
import shinchan from '../assets/Shinchan 1.svg'
import vinayakWordmark from '../assets/Vinayak.svg'
import gardenBackground from '../assets/Vibrant 3D Garden Rock Garden 2.svg'
import ellipseGlow from '../assets/Ellipse 2.svg'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import './contact-section.css'

function ContactSection() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__inner">
        <img className="contact__garden" src={gardenBackground} alt="" aria-hidden="true" />
        <img className="contact__ellipse contact__ellipse--upper" src={ellipseGlow} alt="" aria-hidden="true" />
        <img className="contact__ellipse contact__ellipse--lower" src={ellipseGlow} alt="" aria-hidden="true" />
        <img className="contact__butterfly contact__butterfly--monarch" src={monarchButterfly} alt="" aria-hidden="true" />
        <SectionHeading title="Thanks for watching" id="contact-title" />
        <div className="contact__details">
          <div>
            <p className="contact__label">Email</p>
            <a className="contact__email" href="mailto:vinayaklad796@gmail.com">vinayaklad796@gmail.com</a>
          </div>
          <div>
            <p className="contact__label">Socials</p>
            <p className="contact__social-links">
              <a href="https://www.linkedin.com/in/vinayak-lad-283b412aa/" target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="https://dribbble.com/vinayak-lad" target="_blank" rel="noreferrer">
                Dribbble <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="https://www.behance.net/vinayaklad555" target="_blank" rel="noreferrer">
                Behance <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
        <div className="contact__rule" />
        <p className="contact__copyright">@2026 all rights reserved</p>
        <img className="contact__butterfly contact__butterfly--blue" src={blueButterfly} alt="" aria-hidden="true" />
        <img className="contact__signature" src={vinayakWordmark} alt="" aria-hidden="true" />
        <img className="contact__illustration" src={shinchan} alt="Shinchan relaxing in a beach chair." />
      </div>
    </footer>
  )
}

export default ContactSection
