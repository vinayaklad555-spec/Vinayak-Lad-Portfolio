import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

function AppLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const routeKey = `${location.pathname}${location.search}${location.hash}`

  const finishPageTransition = (definition) => {
    if (definition?.opacity !== 1) return

    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 86
        window.scrollTo({ top, behavior: 'smooth' })
      }
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="app-layout">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={finishPageTransition}
        >
          {outlet}
        </motion.div>
      </AnimatePresence>
    </main>
  )
}

export default AppLayout
