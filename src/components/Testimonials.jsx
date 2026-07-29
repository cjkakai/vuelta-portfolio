import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const testimonials = [
  {
    name: 'Francis Njuguna',
    role: 'Director, Five Star Driving School Ltd',
    quote: 'From the moment a student enrolls to the day they complete their course, everything is handled in one place. Payments, SMS notifications, branch performance — it all just runs. VUELTA TECH built us something we did not know we needed until we had it.',
    rating: 5,
    link: 'https://www.fivestardrivingschoolltd.co.ke/',
    tag: 'Business Management System',
  },
  {
    name: 'Brian Otieno',
    role: 'Founder, Automoto',
    quote: 'The platform they built for us is clean, fast, and exactly what we envisioned. Managing vehicle listings has never been this seamless. Our customers love the experience.',
    rating: 5,
    link: 'https://automoto-nu.vercel.app/',
    tag: 'Web Application',
  },
  {
    name: 'Amina Hassan',
    role: 'Owner, Beauty Shop',
    quote: 'From product listings to checkout, everything just works. VUELTA TECH delivered a beautiful store that truly represents our brand. Sales have been great since we went live.',
    rating: 5,
    link: 'https://ecommerce-beauty-shop.vercel.app/',
    tag: 'E-Commerce',
  },
]

const Stars = ({ count }) => (
  <div className="flex gap-1 mb-4">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-4 h-4 text-[#41FF9E]" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
)

const TestimonialCard = ({ t }) => (
  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-between gap-6 h-full">
    <div>
      <span className="text-xs font-semibold uppercase tracking-widest text-[#41FF9E] bg-[#41FF9E]/10 px-3 py-1 rounded-full">{t.tag}</span>
      <Stars count={t.rating} />
      <p className="text-gray-300 text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
    </div>
    <div className="flex items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-white font-semibold text-sm">{t.name}</p>
        <p className="text-gray-500 text-xs mt-0.5 leading-snug">{t.role}</p>
      </div>
      <a
        href={t.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0 flex items-center gap-1.5 text-xs text-[#41FF9E] border border-[#41FF9E]/40 px-3 py-1.5 rounded-full hover:bg-[#41FF9E] hover:text-black transition-all duration-300"
      >
        View Project
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  </div>
)

const Testimonials = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: 'start', dragFree: true },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  )

  return (
    <section id="testimonials" className="bg-black py-20 px-6 overflow-hidden">
      <div className="max-w-[1140px] mx-auto">

        <div className="mb-12 text-center">
          <p className="text-[#41FF9E] text-sm font-semibold uppercase tracking-widest mb-3">What Clients Say</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Customer Reviews</h2>
        </div>

        {/* Mobile: stacked */}
        <div className="flex flex-col gap-6 md:hidden">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        {/* Desktop: embla carousel */}
        <div className="hidden md:block overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 items-stretch">
            {testimonials.map((t, i) => (
              <div key={i} className="flex-none w-[360px] h-full">
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Testimonials
