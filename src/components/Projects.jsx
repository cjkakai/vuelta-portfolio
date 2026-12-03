const projects = [
  { title: 'Retail POS System', img: '/pos.svg', desc: 'A full-featured point-of-sale system built for a Nairobi-based retail chain with inventory tracking and sales reporting.' },
  { title: 'Business Management Dashboard', img: '/businessmgt.svg', desc: 'Internal dashboard for managing staff, tasks, and operations for a logistics company.' },
  { title: 'E-Commerce Web App', img: '/ecommerce.webp', desc: 'Custom online store with product management, cart, and M-Pesa payment integration.' },
  { title: 'Five Star Driving School', img: '/FiveStar.webp', desc: 'A professional website for a driving school in Kenya featuring course listings, scheduling, and contact information.', link: 'https://www.fivestardrivingschoolltd.co.ke/' },
  { title: 'Automoto', img: '/Automoto.webp', desc: 'An automotive platform for browsing and managing vehicle listings with a modern responsive interface.', link: 'https://automoto-nu.vercel.app/' },
  { title: 'Beauty Shop', img: '/Cosmetics.webp', desc: 'An e-commerce store for beauty and cosmetic products with a clean shopping experience.', link: 'https://ecommerce-beauty-shop.vercel.app/' },
  { title: 'Vuelta Tech', img: '/Vuelta.webp', desc: 'The official Vuelta Technologies website — showcasing our services, portfolio, and tech solutions for businesses across Kenya.', link: 'https://www.vueltatech.co.ke/' },
]

const Card = ({ p }) => {
  const inner = (
    <>
      {/* Photo with zoom on hover via group */}
      <div className="bg-gray-100 h-48 overflow-hidden relative">
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {p.link && (
          <span className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-black mb-2">{p.title}</h3>
        <p className="text-[#4c4c4c] text-sm leading-relaxed">{p.desc}</p>
      </div>
    </>
  )

  const sharedCardClass =
    'group rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md h-full'

  return p.link
    ? (
      <a
        href={p.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`${sharedCardClass} block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E]`}
      >
        {inner}
      </a>
    )
    : (
      <div className={sharedCardClass}>
        {inner}
      </div>
    )
}

const Projects = () => (
  <section id="projects" className="py-20 px-6 bg-white overflow-hidden">
    <div className="max-w-[1140px] mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">Our Projects</h2>

      {/* Mobile: grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:hidden">
        {projects.map((p, i) => (
          <Card key={i} p={p} />
        ))}
      </div>

      {/* Desktop: looping carousel — pauses on hover */}
      <div className="hidden md:block">
        <style>{`
          @keyframes projectsLoop {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .projects-track {
            display: flex;
            gap: 24px;
            width: max-content;
            animation: projectsLoop 18s linear infinite;
          }
          .projects-track:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="projects-track items-stretch">
          {[...Array(2)].flatMap((_, set) =>
            projects.map((p, i) => (
              <div key={`${set}-${i}`} className="flex-shrink-0 w-[360px]">
                <Card p={p} />
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  </section>
)

export default Projects
