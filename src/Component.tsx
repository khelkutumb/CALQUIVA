import { useEffect, useRef, useState } from 'react'
import type { PointerEvent, MouseEvent } from 'react'
import { ArrowLeft, ArrowRight, Calculator, CalendarDays, GraduationCap, Percent, Receipt, Ruler, TrendingUp, Wallet } from 'lucide-react'

export type GalleryItem = { text: string; href: string; category?: string; description?: string }
type Props = { items: GalleryItem[]; className?: string }

const iconFor = (category?: string) => {
  const value = (category ?? '').toLowerCase()
  if (value.includes('finance') || value.includes('business')) return Wallet
  if (value.includes('education')) return GraduationCap
  if (value.includes('date')) return CalendarDays
  if (value.includes('unit')) return Ruler
  if (value.includes('basic')) return Percent
  if (value.includes('house')) return Receipt
  return Calculator
}

export function CircularGallery({ items, className = '' }: Props) {
  const rail = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const dragging = useRef(false)
  const moved = useRef(false)
  const startX = useRef(0)
  const startScroll = useRef(0)

  const sync = () => {
    const el = rail.current
    if (!el) return
    const max = Math.max(1, el.scrollWidth - el.clientWidth)
    setPage(Math.min(2, Math.max(0, Math.round((el.scrollLeft / max) * 2))))
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft < max - 8)
  }
  useEffect(() => { sync(); const el = rail.current; if (!el) return; const observer = new ResizeObserver(sync); observer.observe(el); return () => observer.disconnect() }, [items.length])
  const move = (direction: number) => {
    const el = rail.current
    if (!el) return
    el.scrollBy({ left: direction * Math.max(260, el.clientWidth * .78), behavior: 'smooth' })
  }
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    dragging.current = true; moved.current = false; startX.current = event.clientX
    startScroll.current = rail.current?.scrollLeft ?? 0
    rail.current?.classList.add('is-dragging')
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !rail.current) return
    const delta = event.clientX - startX.current
    if (Math.abs(delta) > 5) moved.current = true
    if (moved.current) rail.current.scrollLeft = startScroll.current - delta
  }
  const onPointerUp = () => { dragging.current = false; rail.current?.classList.remove('is-dragging'); sync() }
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (moved.current) { event.preventDefault(); event.stopPropagation(); moved.current = false }
  }

  return <div className={'calculator-card-rail-wrap ' + className}>
    <div className="gallery-rail-toolbar">
      <span>POPULAR TOOLS</span>
      <div className="gallery-arrows">
        <button type="button" aria-label="Previous calculators" onClick={() => move(-1)} disabled={!canPrev}><ArrowLeft size={17}/></button>
        <button type="button" aria-label="Next calculators" onClick={() => move(1)} disabled={!canNext}><ArrowRight size={17}/></button>
      </div>
    </div>
    <div className="calculator-card-rail" ref={rail} onScroll={sync} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onLostPointerCapture={onPointerUp} onClickCapture={onClickCapture} aria-label="Swipe or drag to browse calculators">
      {items.map((item, index) => { const Icon = iconFor(item.category); return <a className="calculator-feature-card" href={item.href} key={item.href} draggable={false}>
        <span className="feature-card-top"><span>{item.category ?? 'CALCULATOR'}</span><span>{String(index + 1).padStart(2, '0')}</span></span>
        <span className="feature-card-icon"><Icon size={30} strokeWidth={1.8}/></span>
        <strong>{item.text}</strong>
        <span className="feature-card-description">{item.description ?? 'Get a clear result in seconds.'}</span>
        <span className="feature-card-bottom">Open calculator <span><ArrowRight size={17}/></span></span>
      </a>})}
    </div>
    <div className="gallery-rail-footer"><span>SWIPE OR DRAG TO EXPLORE</span><div className="gallery-dots" aria-label="Carousel position">{[0,1,2].map(n=><button key={n} type="button" aria-label={'Go to carousel section '+(n+1)} aria-current={page===n?'true':undefined} className={page===n?'active':''} onClick={()=>{const el=rail.current;if(el)el.scrollTo({left:(Math.max(0,el.scrollWidth-el.clientWidth)*n)/2,behavior:'smooth'})}}/>)}</div></div>
  </div>
}

type FeaturedItem = { title: string; subtitle: string; href: string; image: 'car'|'home'|'savings'|'math'|'business'; tag: string }
const featured: FeaturedItem[] = [
  { title: 'Auto Loan Calculator', subtitle: 'Plan your next drive', href: '/calculator/emi', image: 'car', tag: 'FINANCE' },
  { title: 'Mortgage Calculator', subtitle: 'Plan your dream home', href: '/calculator/emi', image: 'home', tag: 'FINANCE' },
  { title: 'Savings Calculator', subtitle: 'Grow your savings', href: '/calculator/sip', image: 'savings', tag: 'SAVINGS' },
  { title: 'Math Calculators', subtitle: 'Solve, learn and explore', href: '/#calculators', image: 'math', tag: 'MATH' },
  { title: 'Business Calculators', subtitle: 'Make every number count', href: '/#calculators', image: 'business', tag: 'BUSINESS' }
]

export function FeaturedCarousel() {
  const [active, setActive] = useState(1)
  const start = useRef<number | null>(null)
  const moved = useRef(false)
  const [drag, setDrag] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const previous = () => setActive(v => (v - 1 + featured.length) % featured.length)
  const next = () => setActive(v => (v + 1) % featured.length)
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if(e.pointerType==='mouse'&&e.button!==0)return
    start.current=e.clientX;moved.current=false;setDrag(true);setDragOffset(0)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if(start.current===null)return
    const dx=e.clientX-start.current
    if(Math.abs(dx)>5)moved.current=true
    setDragOffset(Math.max(-90,Math.min(90,dx*.22)))
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if(start.current!==null){const dx=e.clientX-start.current;if(Math.abs(dx)>42){moved.current=true;dx<0?next():previous()}}
    start.current=null;setDrag(false);setDragOffset(0)
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)
  }
  const items = [-1,0,1].map(offset => ({ offset, item: featured[(active+offset+featured.length)%featured.length] }))
  return <div className={'featured-carousel'+(drag?' is-dragging':'')} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={()=>{start.current=null;setDrag(false);setDragOffset(0)}} onClickCapture={e=>{if(moved.current){e.preventDefault();e.stopPropagation();moved.current=false}}}>
    <button className="featured-arrow featured-prev" type="button" aria-label="Previous featured calculator" onClick={previous}><ArrowLeft size={19}/></button>
    <div className="featured-stage" style={{transform:`translateX(${dragOffset}px)`}}>
      {items.map(({offset,item})=><a key={item.image} href={item.href} className={'showcase-card '+(offset===0?'is-active':'')+' position-'+(offset<0?'left':offset>0?'right':'center')+' image-'+item.image} onClick={e=>{if(moved.current){e.preventDefault();moved.current=false}}}>
        <span className="showcase-image"/>
        <span className="showcase-icon">{offset===0?'✦':'↗'}</span>
        <span className="showcase-card-copy"><small>{item.tag}</small><strong>{item.title}</strong><em>{item.subtitle}</em></span>
        <span className="showcase-arrow"><ArrowRight size={19}/></span>
      </a>)}
    </div>
    <button className="featured-arrow featured-next" type="button" aria-label="Next featured calculator" onClick={next}><ArrowRight size={19}/></button>
    <div className="featured-pagination">{featured.map((item,i)=><button key={item.image} type="button" aria-label={'Show '+item.title} aria-current={active===i?'true':undefined} className={active===i?'active':''} onClick={()=>setActive(i)}/>)}</div>
  </div>
}
