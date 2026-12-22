import { useEffect, useRef } from 'react'

function PixelDissolve({ src, active, className = '' }) {
  const canvasRef = useRef(null)
  const imageRef = useRef(null)
  const drawRef = useRef(null)
  const progressRef = useRef(0)
  const frameRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) return undefined
    const image = new Image()
    let grid = null

    imageRef.current = image

    const draw = (progress) => {
      if (!grid || !image.complete || !image.naturalWidth) return

      const { width, height, columns, rows, thresholds, ratio } = grid
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, width, height)

      const sourceCellWidth = image.naturalWidth / columns
      const sourceCellHeight = image.naturalHeight / rows

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          if (thresholds[row * columns + column] > progress) continue

          const x = (column / columns) * width
          const y = (row / rows) * height
          const nextX = ((column + 1) / columns) * width
          const nextY = ((row + 1) / rows) * height

          context.drawImage(
            image,
            column * sourceCellWidth,
            row * sourceCellHeight,
            sourceCellWidth,
            sourceCellHeight,
            x,
            y,
            nextX - x + 0.5,
            nextY - y + 0.5,
          )
        }
      }
    }

    drawRef.current = draw

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return

      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(bounds.width * ratio)
      canvas.height = Math.round(bounds.height * ratio)

      // A denser grid keeps the dissolve crisp and close to the fine pixel
      // texture in the reference animation at every responsive card size.
      const cellSize = Math.max(2, bounds.width / 48)
      const columns = Math.max(1, Math.ceil(bounds.width / cellSize))
      const rows = Math.max(1, Math.ceil(bounds.height / cellSize))
      const thresholds = Array.from({ length: columns * rows }, (_, index) => {
        const column = index % columns
        const row = Math.floor(index / columns)
        const random = Math.abs(Math.sin((column + 1) * 127.1 + (row + 1) * 311.7) * 43758.5453) % 1
        return (column / columns) * 0.72 + random * 0.28
      })

      grid = { width: bounds.width, height: bounds.height, columns, rows, thresholds, ratio }
      drawRef.current?.(progressRef.current)
    }

    image.onload = () => drawRef.current?.(progressRef.current)
    image.src = src

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameRef.current)
      image.onload = null
    }
  }, [src])

  useEffect(() => {
    cancelAnimationFrame(frameRef.current)

    const startProgress = progressRef.current
    const endProgress = active ? 1 : 0
    const startedAt = performance.now()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reduceMotion ? 0 : 1050 * Math.abs(endProgress - startProgress)

    if (!duration) {
      progressRef.current = endProgress
      drawRef.current?.(endProgress)
      return undefined
    }

    const animate = (now) => {
      const fraction = Math.min(1, (now - startedAt) / duration)
      const eased = fraction < 0.5
        ? 4 * fraction * fraction * fraction
        : 1 - (-2 * fraction + 2) ** 3 / 2

      progressRef.current = startProgress + (endProgress - startProgress) * eased
      drawRef.current?.(progressRef.current)

      if (fraction < 1) frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

export default PixelDissolve
