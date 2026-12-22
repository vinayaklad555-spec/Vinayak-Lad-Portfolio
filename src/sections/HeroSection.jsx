import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import landingPage from '../assets/Landing page.svg'
import steam from '../assets/steam_transparent.gif'
import logoMain from '../assets/Logo Main.svg'
import daySwitch from '../assets/Porcelain switch Day.svg'
import menuBackground from '../assets/Menu BG box.svg'
import heartIcon from '../assets/Heart Icon.svg'
import blueButterfly from '../assets/Animated Blue Butterfly Wingbeats (1).gif'
import offsetBlueButterfly from '../assets/Animated Blue Butterfly Wingbeats Offset.gif'
import monarchButterfly from '../assets/Animated Monarch Butterfly Flap Cycle.gif'
import offsetMonarchButterfly from '../assets/Animated Monarch Butterfly Flap Cycle Offset.gif'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

function HeroSection() {
  const reduceMotion = useReducedMotion()
  const [hoveredSection, setHoveredSection] = useState(null)
  const selectedSection = hoveredSection ?? navigation[0].href

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <motion.div
        className="hero__stage"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img
          className="hero__scene"
          src={landingPage}
          alt="Vinayak Lad’s home page illustration: a vintage beige computer in a flower-filled garden under a bright blue sky, with a keyboard and a small cartoon character."
          fetchPriority="high"
        />
        <a className="hero__brand" href="#home" aria-label="Vinayak Lad home">
          <img src={logoMain} alt="" />
        </a>
        <img
          className="hero__day-switch"
          src={daySwitch}
          alt="Day theme"
          draggable="false"
        />
        <img
          className="hero__blue-butterfly"
          src={blueButterfly}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <header className="hero__copy">
          <p className="hero__greeting">Hi, I’m</p>
          <h1 id="hero-title">Vinayak Hiru Lad</h1>
          <p className="hero__tagline">
            Designing digital products that make<br className="hero__desktop-break" />
            complex things feel simple.
          </p>
        </header>
        <img
          className="hero__title-butterfly"
          src={offsetBlueButterfly}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <img
          className="hero__monarch hero__monarch--large"
          src={monarchButterfly}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <img
          className="hero__monarch hero__monarch--small"
          src={offsetMonarchButterfly}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <img
          className="hero__steam"
          src={steam}
          alt=""
          aria-hidden="true"
          draggable="false"
        />
        <nav
          className="desktop-menu"
          aria-label="Portfolio sections"
          style={{ '--menu-background': `url("${menuBackground}")` }}
          onPointerLeave={() => setHoveredSection(null)}
        >
          {navigation.map((item, index) => (
            <a
              className={`desktop-menu__link desktop-menu__link--${index + 1}${selectedSection === item.href ? ' is-selected' : ''}`}
              key={item.href}
              href={item.href}
              aria-current={selectedSection === item.href ? 'location' : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setHoveredSection(item.href)
              }}
              onFocus={() => setHoveredSection(item.href)}
              onBlur={() => setHoveredSection(null)}
            >
              <img className="desktop-menu__heart" src={heartIcon} alt="" aria-hidden="true" />
              <span className="desktop-menu__label">{item.label}</span>
            </a>
          ))}
        </nav>
      </motion.div>
      <nav className="mobile-menu" aria-label="Portfolio sections">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
    </section>
  )
}

export default HeroSection
