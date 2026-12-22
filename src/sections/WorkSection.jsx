import { motion, useReducedMotion } from 'framer-motion'
import growveImage from '../assets/Grwove Logistics.png'
import supplierImage from '../assets/Grwove Supplier & Seller.png'
import leadleyImage from '../assets/Leadley.png'
import hyntImage from '../assets/Hynt.png'
import growveWebsiteImage from '../assets/Growve Logistics Website.png'
import yourDartExpressImage from '../assets/YourDartExpress Gateway.png'
import monarchButterfly from '../assets/Animated Monarch Butterfly Flap Cycle.gif'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const DEFAULT_PROJECT_DESCRIPTION =
  'Hey, I’m Vinayak Hiru Lad — a Product Designer with 2.5 + years of experience designing digital products across SaaS, CRM, web and mobile.'

const projects = [
  {
    title: 'Growve Logistics CRM',
    description: DEFAULT_PROJECT_DESCRIPTION,
    image: growveImage,
    className: 'project-card--wide',
  },
  {
    title: 'Growve Supplier CRM',
    description: DEFAULT_PROJECT_DESCRIPTION,
    image: supplierImage,
    className: 'project-card--wide',
  },
  {
    title: 'Leadley Mobile App',
    description: DEFAULT_PROJECT_DESCRIPTION,
    image: leadleyImage,
  },
  {
    title: 'HYNT Mobile App',
    description: DEFAULT_PROJECT_DESCRIPTION,
    image: hyntImage,
  },
  {
    title: 'Growve Logistics Website',
    description: DEFAULT_PROJECT_DESCRIPTION,
    image: growveWebsiteImage,
  },
  {
    title: 'YourDartExpress Gateway',
    description: DEFAULT_PROJECT_DESCRIPTION,
    image: yourDartExpressImage,
  },
]

function WorkSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="work section-wrap" id="work" aria-labelledby="work-title">
      <img className="work__butterfly" src={monarchButterfly} alt="" aria-hidden="true" draggable="false" />
      <SectionHeading title="Recent Work" id="work-title" />
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.className ?? ''}`}
            key={project.title}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <div className="project-card__image-wrap">
              <img src={project.image} alt={`${project.title} product design preview`} loading="lazy" />
            </div>
            <div className="project-card__caption">
              <h3>{project.title}</h3>
              <p className="project-card__description">{project.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default WorkSection
