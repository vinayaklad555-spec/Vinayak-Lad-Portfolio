import { motion, useReducedMotion } from 'framer-motion'
import typewriter from '../assets/Retro Blue Typewriter Resume Template.png'
import resumePreview from '../assets/vinayak-resume.png'
import resumePdf from '../assets/Vinayak Lad - Product Designer Resume (1).pdf'
import SectionHeading from '../components/ui/SectionHeading.jsx'

function ResumeSection() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="resume section-wrap"
      id="resume"
      aria-labelledby="resume-title"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="resume__heading">
        <SectionHeading title="Resume" id="resume-title" />
      </div>
      <div className="resume__composition">
        <img className="resume__typewriter" src={typewriter} alt="Pastel blue vintage typewriter with a resume on its paper" />
        <a
          className="resume__paper-link"
          href={resumePdf}
          target="_blank"
          rel="noreferrer"
          aria-label="Open Vinayak Lad’s complete resume PDF in a new tab"
        >
          <img className="resume__paper-preview" src={resumePreview} alt="Preview of Vinayak Lad’s resume" />
        </a>
      </div>
      <a className="resume__open-link" href={resumePdf} target="_blank" rel="noreferrer">
        View full resume <span aria-hidden="true">↗</span>
      </a>
    </motion.section>
  )
}

export default ResumeSection
