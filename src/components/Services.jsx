import { useEffect, useRef, useState } from 'react'

const cards = [
  { img: '/service1.svg', bg: '#D3FEE8', alt: 'Website development illustration' },
  { img: '/service2.svg', bg: '#C5E7FF', alt: 'Web application development illustration' },
  { img: '/service3.svg', bg: '#C5E7FF', alt: 'POS and inventory system illustration' },
  { img: '/service4.svg', bg: '#D3FEE8', alt: 'Internal business systems illustration' },
]

const Services = () => {
  const [current, setCurrent] = useState(0)
  const [stage, setStage] = useState('visible') // 'visible' | 'exit' | 'enter'

  const timeoutRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setStage('exit')
      timeoutRef.current = setTimeout(() => {
        setCurrent((prev) => (prev + 1) % cards.length)
        setStage('enter')
        timeoutRef.current = setTimeout(() => setStage('visible'), 50)
      }, 500)
    }, 3000)
    return () => {
      clearInterval(interval)
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const getTransform = () => {
    if (stage === 'exit') return 'translateX(110%)'
    if (stage === 'enter') return 'translateX(-110%)'
    return 'translateX(0)'
  }

  const getTransition = () =>
    stage === 'enter' ? 'none' : 'transform 2s cubic-bezier(0.4,0,0.2,1), opacity 0.55s ease'

  return (
    <section id="services" className="bg-black w-full overflow-hidden relative min-h-[500px] md:h-screen flex items-center">

      {/* Left – Text, constrained to max-width */}
      <div className="w-full max-w-[1140px] mx-auto px-6 relative z-10">
        <div className="w-full md:w-1/2 flex flex-col justify-center gap-6 py-16">
          <p className="text-[#41FF9E] text-sm font-semibold uppercase tracking-widest">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Our Services</h2>
          <p className="text-gray-400 text-[15px] leading-relaxed max-w-md">
            VUELTA TECH delivers custom digital solutions — from responsive websites and web applications to POS systems, inventory tools, and internal business platforms. We help you build, automate, and scale.
          </p>
          <ul className="flex flex-col gap-2 text-sm text-gray-300">
            {['Website Development', 'Web Applications', 'POS & Inventory Systems', 'Internal Business Systems'].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#41FF9E] inline-block" />
                {s}
              </li>
            ))}
          </ul>
          <a href="#contact" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E] rounded-full">
            <button className="mt-2 w-fit border border-[#41FF9E] text-[#41FF9E] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#41FF9E] hover:text-black active:scale-95 transition-all duration-200">
              Learn More
            </button>
          </a>
        </div>
      </div>

      {/* Right – bleeds to viewport edge, hidden on mobile */}
      <div
        className="hidden md:flex absolute top-0 right-0 h-full w-1/2 overflow-hidden items-center justify-center transition-colors duration-700"
        style={{ backgroundColor: cards[current].bg }}
      >
        <svg
          className="absolute left-0 top-0 h-full w-16 z-10"
          viewBox="0 0 64 800"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M64,0 C20,200 20,600 64,800 L0,800 L0,0 Z" fill="black" />
        </svg>
        <div
          className="h-full w-full"
          style={{
            transform: getTransform(),
            opacity: stage === 'exit' ? 0 : 1,
            transition: getTransition(),
          }}
        >
          <img src={cards[current].img} alt={cards[current].alt} loading={current === 0 ? 'eager' : 'lazy'} className="h-full w-full object-contain" />
        </div>
      </div>

    </section>
  )
}

export default Services
