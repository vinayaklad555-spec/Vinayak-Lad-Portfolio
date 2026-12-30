import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import logoMark from '../../assets/Logo Main.svg'
import './site-header.css'

function SiteHeader({ revealAfterHero = false }) {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(!revealAfterHero)

  const navigateSmoothly = (event, destination) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    const commitNavigation = () => flushSync(() => navigate(destination))

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(commitNavigation)
      return
    }

    commitNavigation()
  }

  const scrollToRecentWork = (event) => {
    const target = document.getElementById('work-title')
    if (!target) {
      navigateSmoothly(event, '/#work-title')
      return
    }

    event.preventDefault()
    const top = target.getBoundingClientRect().top + window.scrollY - 86
    window.scrollTo({ top, behavior: 'smooth' })
  }

  const returnToHome = (event) => {
    if (window.location.pathname !== '/') {
      navigateSmoothly(event, '/')
      return
    }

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
        <Link className="site-header__brand" to="/" onClick={returnToHome} aria-label="Vinayak Lad home">
          <span className="site-header__mark">
            <img src={logoMark} alt="" />
          </span>
          <span className="site-header__name">VINAYAK LAD</span>
        </Link>
        <nav className="site-header__nav" aria-label="Main navigation">
          <Link to="/#work-title" onClick={scrollToRecentWork}>WORK</Link>
          <Link to="/workshop" onClick={(event) => navigateSmoothly(event, '/workshop')}>WORKSHOP</Link>
          <Link className="site-header__resume" to="/resume" onClick={(event) => navigateSmoothly(event, '/resume')}>RESUME</Link>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
