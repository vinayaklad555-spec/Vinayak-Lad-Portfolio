import { useEffect, useRef, useState } from 'react'
import backPanel from '../assets/Back Panel.svg'
import albumCover from '../assets/Album Cover.svg'
import hydr8 from '../assets/Hydr8.svg'
import lokalogy from '../assets/Lokalogy.svg'
import frontGlass from '../assets/Front Glass.svg'
import stickers from '../assets/Stickers.svg'
import blueButterfly from '../assets/Animated Blue Butterfly Wingbeats (1).gif'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { Link, useNavigate } from 'react-router-dom'

function ResumeSection() {
  const navigate = useNavigate()
  const [isFolderOpen, setIsFolderOpen] = useState(false)
  const [isNavigating, setIsNavigating] = useState(false)
  const navigationTimer = useRef(null)

  useEffect(() => () => window.clearTimeout(navigationTimer.current), [])

  const openWorkshop = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    if (isNavigating) return

    setIsFolderOpen(true)
    setIsNavigating(true)
    navigationTimer.current = window.setTimeout(() => {
      navigate('/workshop', { viewTransition: true })
    }, 560)
  }

  return (
    <section className="resume section-wrap" id="resume" aria-labelledby="resume-title">
      <div className="resume__heading">
        <SectionHeading title="Some other work" id="resume-title" />
      </div>
      <img className="resume__butterfly" src={blueButterfly} alt="" aria-hidden="true" />
      <Link
        to="/workshop"
        className={`resume__folder${isFolderOpen || isNavigating ? ' is-open' : ''}${isNavigating ? ' is-navigating' : ''}`}
        onClick={openWorkshop}
        onPointerEnter={(event) => { if (event.pointerType !== 'touch') setIsFolderOpen(true) }}
        onPointerLeave={() => { if (!isNavigating) setIsFolderOpen(false) }}
        onFocus={() => setIsFolderOpen(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsFolderOpen(false)
        }}
        aria-label="Open the Workshop page"
      >
        <img className="resume__back-panel" src={backPanel} alt="" />
        <div className="resume__folder-album-wrap">
          <img className="resume__folder-album" src={albumCover} alt="" />
          <img className="resume__folder-hydr8" src={hydr8} alt="" />
          <img className="resume__folder-lokalogy" src={lokalogy} alt="" />
        </div>
        <svg className="resume__glass-clip-defs" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="resume-glass-clip" clipPathUnits="objectBoundingBox">
              <path d="M0 .12C0 .05 .028 0 .065 0H.345C.418 0 .426 .162 .502 .162H.935C.971 .162 1 .211 1 .273V.89C1 .951 .971 1 .935 1H.065C.028 1 0 .951 0 .89V.12Z" />
            </clipPath>
          </defs>
        </svg>
        <div className="resume__glass-blur" aria-hidden="true" />
        <img className="resume__front-glass" src={frontGlass} alt="" />
        <img className="resume__stickers" src={stickers} alt="" />
      </Link>
      <div className="resume__copy project-card__caption">
        <h3>The Creative Corner</h3>
        <p className="project-card__description">A little collection of things I love, explore and enjoy beyond pixels. From side projects and favourite reads to music, art and random creative experiments.</p>
      </div>
    </section>
  )
}

export default ResumeSection
