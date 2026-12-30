import { useLayoutEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'

function AppLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const routeKey = location.pathname

  useLayoutEffect(() => {
    if (routeKey === '/' && location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 86
        window.scrollTo({ top, behavior: 'smooth' })
      }
      return
    }
    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    requestAnimationFrame(() => {
      root.style.scrollBehavior = previousScrollBehavior
    })
  }, [location.hash, routeKey])

  return (
    <main className="app-layout">
      <div className="app-layout__route" key={routeKey}>{outlet}</div>
    </main>
  )
}

export default AppLayout
