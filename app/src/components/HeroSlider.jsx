import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'
import heroIstanbul from '../assets/hero-istanbul.jpg'
import heroTea from '../assets/hero-tea.jpg'
import heroChocolate from '../assets/hero-chocolate.jpg'

const SLIDES = [
  {
    image: heroIstanbul,
    title: 'اصالت و طعم استانبول',
    subtitle: 'کالکشن اختصاصی محصولات ترکیه',
    cta: 'کشف کالکشن',
    to: '/shop',
  },
  {
    image: heroTea,
    title: 'چای و قهوه اصیل ترکیه',
    subtitle: 'از باغات کارادنیز تا فنجان شما',
    cta: 'مشاهده چای و قهوه',
    to: '/shop?category=tea',
  },
  {
    image: heroChocolate,
    title: 'شکلات و شیرینی ترکی',
    subtitle: 'باقلوا، شکلات و لوکوم با ضمانت اصالت',
    cta: 'مشاهده شیرینی‌جات',
    to: '/shop?category=chocolate',
  },
]

const INTERVAL_MS = 5000

/**
 * Hero slider — fixes the legacy bugs from js/sliderScript.js:
 * no out-of-bounds reads, cleanup on unmount, pause on hover/focus,
 * RTL-correct arrow directions, keyboard support.
 */
export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const navigate = useNavigate()
  const touchStartX = useRef(null)

  const go = useCallback((next) => {
    setIndex((i) => (next + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused])

  function onTouchStart(e) {
    touchStartX.current = e.touches[0].clientX
  }
  function onTouchEnd(e) {
    if (touchStartX.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(dx) < 40) return
    // In an RTL layout, swiping right advances to the previous slide visually.
    go(dx > 0 ? index - 1 : index + 1)
  }

  const slide = SLIDES[index]

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="پیشنهادهای ویژه"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index + 1)
        if (e.key === 'ArrowRight') go(index - 1)
      }}
    >
      <div className="hero-track" style={{ transform: `translateX(${index * 100}%)` }}>
        {SLIDES.map((s, i) => (
          <div
            key={s.title}
            className="hero-slide"
            role="group"
            aria-roledescription="اسلاید"
            aria-label={`${i + 1} از ${SLIDES.length}`}
            aria-hidden={i !== index}
          >
            <img src={s.image} alt="" width="1200" height="500" fetchPriority={i === 0 ? 'high' : 'auto'} />
            <div className="hero-content container">
              <h1>{s.title}</h1>
              <p>{s.subtitle}</p>
              <button
                className="btn btn-primary"
                onClick={() => navigate(s.to)}
                tabIndex={i === index ? 0 : -1}
              >
                {s.cta}
                <Icon name="arrowLeft" size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="hero-arrow prev" onClick={() => go(index - 1)} aria-label="اسلاید قبلی">
        <Icon name="chevronRight" size={22} />
      </button>
      <button className="hero-arrow next" onClick={() => go(index + 1)} aria-label="اسلاید بعدی">
        <Icon name="chevronLeft" size={22} />
      </button>

      <div className="hero-dots" role="tablist" aria-label="انتخاب اسلاید">
        {SLIDES.map((s, i) => (
          <button
            key={s.title}
            role="tab"
            aria-selected={i === index}
            aria-label={`اسلاید ${i + 1}`}
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <span className="sr-only" aria-live="polite">
        اسلاید {index + 1} از {SLIDES.length}: {slide.title}
      </span>
    </section>
  )
}
