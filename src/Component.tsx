import { useRef } from 'react'
import type { PointerEvent, MouseEvent } from 'react'

export type GalleryItem = { text: string; href: string; category?: string; description?: string }
type Props = {
  items: GalleryItem[]
  className?: string
}

export function CircularGallery({ items, className = '' }: Props) {
  const rail = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const moved = useRef(false)
  const startX = useRef(0)
  const startScroll = useRef(0)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    dragging.current = true
    rail.current?.classList.add('is-dragging')
    moved.current = false
    startX.current = event.clientX
    startScroll.current = rail.current?.scrollLeft ?? 0
    rail.current?.setPointerCapture(event.pointerId)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !rail.current) return
    const delta = event.clientX - startX.current
    if (Math.abs(delta) > 5) moved.current = true
    if (moved.current) rail.current.scrollLeft = startScroll.current - delta
  }
  const onPointerUp = () => { dragging.current = false; rail.current?.classList.remove('is-dragging') }
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (moved.current) {
      event.preventDefault()
      event.stopPropagation()
      moved.current = false
    }
  }

  return <div className={'calculator-card-rail-wrap ' + className}>
    <div
      className="calculator-card-rail"
      ref={rail}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onLostPointerCapture={onPointerUp}
      onClickCapture={onClickCapture}
      aria-label="Swipe or drag to browse calculators"
    >
      {items.map((item, index) => <a className="calculator-feature-card" href={item.href} key={item.href} draggable={false}>
        <span className="feature-card-top"><span>{item.category ?? 'CALCULATOR'}</span><span>{String(index + 1).padStart(2, '0')}</span></span>
        <span className="feature-card-orbit" aria-hidden="true"><span>↗</span></span>
        <strong>{item.text}</strong>
        <span className="feature-card-description">{item.description ?? 'Get a clear result in seconds.'}</span>
        <span className="feature-card-bottom">Open calculator <span aria-hidden="true">↗</span></span>
      </a>)}
    </div>
    <div className="gallery-rail-note"><span>←</span> DRAG OR SWIPE TO EXPLORE <span>→</span></div>
  </div>
}
