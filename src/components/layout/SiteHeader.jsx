import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import logoMark from '../../assets/Logo Main.svg'
import './site-header.css'

function SiteHeader({ revealAfterHero = false }) {
  const [isVisible, setIsVisible] = useState(!revealAfterHero)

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
        <Link className="site-header__brand" to="/" aria-label="Vinayak Lad home">
          <span className="site-header__mark">
            <img src={logoMark} alt="" />
          </span>
          <span className="site-header__name">VINAYAK LAD</span>
        </Link>
        <nav className="site-header__nav" aria-label="Main navigation">
          <Link to="/#work">WORK</Link>
          <Link to="/workshop">WORKSHOP</Link>
          <span className="site-header__resume" aria-disabled="true">RESUME</span>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
