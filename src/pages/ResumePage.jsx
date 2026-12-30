import SiteHeader from '../components/layout/SiteHeader.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import resumeTypewriter from '../assets/Resume Typerwriter.svg'
import resumeGradient from '../assets/Rectangle gradient.svg'
import resumePdf from '../assets/Vinayak-Lad-Resume.pdf'
import resumePreview from '../assets/Vinayak-Lad-Resume-preview.png'
import blueButterfly from '../assets/Animated Blue Butterfly Wingbeats (1).gif'
import './resume-page.css'

function ResumePage() {
  return (
    <div className="resume-screen">
      <SiteHeader />
      <section className="resume-screen__main" aria-label="Resume">
        <img className="resume-screen__butterfly" src={blueButterfly} alt="" aria-hidden="true" />
        <div className="resume-screen__artwork">
          <img
            className="resume-screen__typewriter"
            src={resumeTypewriter}
            alt="Blue vintage typewriter with blank paper"
          />
          <a
            className="resume-screen__paper"
            href={resumePdf}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Vinayak Lad’s complete resume PDF in a new tab"
          >
            <img className="resume-screen__paper-image" src={resumePreview} alt="Resume preview" />
          </a>
          <img
            className="resume-screen__typewriter-front"
            src={resumeTypewriter}
            alt=""
            aria-hidden="true"
          />
          <img className="resume-screen__gradient" src={resumeGradient} alt="" aria-hidden="true" />
        </div>
        <div className="resume-screen__actions" aria-label="Resume PDF actions">
          <a className="resume-screen__action" href={resumePdf} target="_blank" rel="noreferrer">
            Open full PDF <span aria-hidden="true">↗</span>
          </a>
          <a className="resume-screen__action resume-screen__action--download" href={resumePdf} download="Vinayak-Lad-Resume.pdf">
            Download PDF <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <ContactSection />
    </div>
  )
}

export default ResumePage
