import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import profileCardAnimation from '../assets/Card.gif'
import cardHolder from '../assets/Card holder.svg'
import profilePhoto from '../assets/Profile image.svg'
import titleButterfly from '../assets/Animated Blue Butterfly Wingbeats Offset.gif'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SectionDescription from '../components/ui/SectionDescription.jsx'
import PixelDissolve from '../components/ui/PixelDissolve.jsx'

function AboutSection() {
  const reduceMotion = useReducedMotion()
  const [showProfilePhoto, setShowProfilePhoto] = useState(false)

  return (
    <section className="about section-wrap" id="about" aria-labelledby="about-title">
      <img className="about__butterfly" src={titleButterfly} alt="" aria-hidden="true" />
      <motion.div
        className="about__copy"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <SectionHeading title="A little about me" id="about-title" />
        <SectionDescription className="about__description">
          Hey, I’m Vinayak Hiru Lad — a Product Designer with 2.5+ years of experience
          designing digital products across SaaS, CRM, web and mobile. I enjoy turning
          complex problems into simple, intuitive experiences. From crafting user-friendly
          interfaces to building design systems from scratch, I love bringing ideas to life
          through thoughtful design. Currently, I’m working at Groww, where I design
          products that simplify business workflows and create meaningful experiences for
          users. Beyond design, I’m a curious learner, a tech enthusiast and someone who
          enjoys exploring new ideas, discovering cool tools and finding inspiration in the
          little things.
        </SectionDescription>
      </motion.div>
      <motion.div
        className="about__portrait"
        tabIndex={0}
        role="img"
        aria-label="Animated profile card for Vinayak Lad. Hover or focus to reveal his photo."
        onPointerEnter={(event) => {
          if (event.pointerType !== 'touch') setShowProfilePhoto(true)
        }}
        onPointerLeave={() => setShowProfilePhoto(false)}
        onFocus={() => setShowProfilePhoto(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setShowProfilePhoto(false)
        }}
        initial={reduceMotion ? false : { opacity: 0, rotate: 2, y: 16 }}
        whileInView={{ opacity: 1, rotate: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <img className="about__portrait-holder" src={cardHolder} alt="" aria-hidden="true" />
        <div className="about__portrait-crop" aria-hidden="true">
          <img className="about__portrait-image" src={profileCardAnimation} alt="" loading="lazy" />
          <PixelDissolve
            src={profilePhoto}
            active={showProfilePhoto}
            className="about__portrait-photo"
          />
        </div>
      </motion.div>
    </section>
  )
}

export default AboutSection
