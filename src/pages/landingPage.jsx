import Services from '../components/Services'
import Projects from '../components/Projects'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <div className="bg-white min-h-screen font-inter">

      {/* Skip navigation — visible only on focus */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#41FF9E] focus:text-black focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold focus:text-sm focus:ring-2 focus:ring-black"
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <nav className="flex flex-wrap items-center justify-between max-w-[1140px] mx-auto px-6 py-8 gap-4">
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-black tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E] rounded-sm">
          <img src="/logo.svg" alt="Vuelta Tech Logo" className="w-12 h-12" />
          <span>VUELTA TECH</span>
        </a>

        <div className="hidden md:flex gap-8 text-[16px] text-[#101010]">
          {['Services', 'Projects', 'Testimonials', 'Contact'].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="hover:opacity-70 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E] rounded-sm"
            >
              {label}
            </a>
          ))}
        </div>

        <a href="#contact" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E] rounded-full">
          <button className="bg-black text-white px-5 py-2 rounded-full text-[16px] font-medium hover:bg-gray-800 active:scale-95 transition-all duration-150">
            Get Started
          </button>
        </a>
      </nav>

      {/* Hero — fills the first screen, no images */}
      <main
        id="main-content"
        className="min-h-[calc(100vh-96px)] flex items-center justify-center"
      >
        <section
          id="home"
          aria-label="Vuelta Tech — software agency"
          className="w-full max-w-[680px] mx-auto text-center px-6 py-16 hero-enter"
        >
          {/* Badge */}
          <div className="inline-block bg-[#92f4ae] px-4 py-2 rounded-full mb-6">
            <p className="text-[14px] text-black font-medium">
              Custom software solutions for businesses in Kenya
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-[52px] font-bold leading-[1.15] tracking-tight text-black mb-5">
            We build Websites, Web Apps &amp; Business Systems that work for you
          </h1>

          {/* Sub-copy */}
          <p className="text-[16px] leading-[26px] text-[#4c4c4c] mb-10">
            <span className="font-semibold text-black">VUELTA TECH</span> helps businesses build custom websites, web applications, POS systems, inventory tools, and internal business systems — so you can automate operations, reduce manual work, and grow efficiently.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center items-center">
            <a href="#services" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E] rounded-full">
              <button className="bg-black text-white px-6 py-3 rounded-full text-[17px] font-medium hover:bg-gray-800 active:scale-95 transition-all duration-150">
                Our Services
              </button>
            </a>

            <a href="#projects" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E] rounded-full">
              <button className="border-2 border-black rounded-full px-6 py-3 flex items-center gap-2 text-[17px] font-medium text-black hover:bg-gray-50 active:scale-95 transition-all duration-150">
                View Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </a>
          </div>
        </section>
      </main>

      {/* Work strip — three proof photographs below the fold */}
      <section id="work" aria-label="Our work in progress" className="bg-white py-6 px-6 pb-16">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/img1coding.webp"
              alt="Developer reviewing code on a widescreen monitor"
              fetchpriority="high"
              className="w-full h-[260px] object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/img2coding.webp"
              alt="Team working on a web application at a standing desk"
              fetchpriority="high"
              className="w-full h-[260px] object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img
              src="/img3coding.webp"
              alt="Developers collaborating around a laptop in a Nairobi office"
              loading="lazy"
              className="w-full h-[260px] object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />

    </div>
  )
}

export default LandingPage
