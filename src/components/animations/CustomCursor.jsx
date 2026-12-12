import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current

    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    )

    let frame
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let visible = false

    function animate() {
      x += (targetX - x) * 0.25
      y += (targetY - y) * 0.25

      cursor.style.transform =
        `translate3d(${x}px, ${y}px, 0)`

      frame = requestAnimationFrame(animate)
    }

    function handleMove(event) {
      if (!media.matches || event.pointerType !== 'mouse') {
        hideCursor()
        return
      }

      targetX = event.clientX
      targetY = event.clientY

      if (!visible) {
        x = targetX
        y = targetY
      }

      const target = event.target

      const isInput = target.closest(
        'input, textarea, select, [contenteditable="true"]'
      )

      if (isInput) {
        hideCursor()
        return
      }

      visible = true

      document.documentElement.classList.add(
        'custom-cursor-enabled'
      )

      cursor.classList.add('cursor-visible')

      cursor.classList.toggle(
        'cursor-hover',
        Boolean(
          target.closest(
            'a, button, [role="button"], label'
          )
        )
      )

      if (!frame) {
        frame = requestAnimationFrame(animate)
      }
    }

    function hideCursor() {
      visible = false

      cursor.classList.remove(
        'cursor-visible',
        'cursor-hover',
        'cursor-click'
      )

      document.documentElement.classList.remove(
        'custom-cursor-enabled'
      )

      cancelAnimationFrame(frame)
      frame = undefined
    }

    function handleDown() {
      cursor.classList.add('cursor-click')
    }

    function handleUp() {
      cursor.classList.remove('cursor-click')
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerdown', handleDown)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('blur', hideCursor)

    document.documentElement.addEventListener(
      'pointerleave',
      hideCursor
    )

    media.addEventListener('change', hideCursor)

    return () => {
      hideCursor()

      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('blur', hideCursor)

      document.documentElement.removeEventListener(
        'pointerleave',
        hideCursor
      )

      media.removeEventListener('change', hideCursor)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="portfolio-cursor"
      aria-hidden="true"
    >
      <div className="portfolio-cursor-orb" />
    </div>
  )
}
