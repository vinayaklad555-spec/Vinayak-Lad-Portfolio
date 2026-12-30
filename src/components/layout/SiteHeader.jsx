import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import logoMark from '../../assets/Logo Main.svg'
import './site-header.css'

function SiteHeader({ revealAfterHero = false }) {
  const [isVisible, setIsVisible] = useState(!revealAfterHero)

  const scrollToRecentWork = (event) => {
    const target = document.getElementById('work-title')
    if (!target) return

    event.preventDefault()
    const top = target.getBoundingClientRect().top + window.scrollY - 86
    window.scrollTo({ top, behavior: 'smooth' })
  }

  const returnToHome = (event) => {
    if (window.location.pathname !== '/') return

    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!revealAfterHero) {
      setIsVisible(true)
      return undefined
    }

    const hero = document.querySelector('#home')
    if (!hero) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(!entry.isIntersecting)
    })

    observer.observe(hero)
    return () => observer.disconnect()
  }, [revealAfterHero])

  return (
    <header
      className={`site-header${revealAfterHero ? ' site-header--reveal' : ''}${isVisible ? ' is-visible' : ''}`}
      aria-hidden={revealAfterHero && !isVisible}
    >
      <div className="site-header__inner">
        <Link className="site-header__brand" to="/" viewTransition onClick={returnToHome} aria-label="Vinayak Lad home">
          <span className="site-header__mark">
            <img src={logoMark} alt="" />
          </span>
          <span className="site-header__name">VINAYAK LAD</span>
        </Link>
        <nav className="site-header__nav" aria-label="Main navigation">
          <Link to="/#work-title" viewTransition onClick={scrollToRecentWork}>WORK</Link>
          <Link to="/workshop" viewTransition>WORKSHOP</Link>
          <Link className="site-header__resume" to="/resume" viewTransition>RESUME</Link>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
