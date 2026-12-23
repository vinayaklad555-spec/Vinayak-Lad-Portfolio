import { Link } from 'react-router-dom'
import logoMark from '../../assets/Logo Main.svg'
import './site-header.css'

function SiteHeader() {
  return (
    <header className="site-header">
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
          <Link to="/#resume">RESUME</Link>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
