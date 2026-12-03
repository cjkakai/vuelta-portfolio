const Contact = () => (
  <section id="contact" className="bg-white py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl px-8 md:px-14 py-14 border border-gray-900 shadow-2xl">

        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-[#41FF9E]">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl font-bold text-black">Let's Build Something</h2>
          <p className="text-gray-500 text-sm mt-3 max-w-md">Have a project in mind? Reach out and let's talk about how we can help your business grow.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">

          {/* Form */}
          <form action="mailto:cjkakai5@gmail.com" method="get" encType="text/plain" className="flex-1 flex flex-col gap-4">
            <style>{`
              .contact-input::placeholder { color: #9ca3af; }
              .contact-input { color: #111; background: #fff; border: 1px solid #111; }
              .contact-input:focus { border-color: #41FF9E; background: #fff; box-shadow: 0 0 0 3px rgba(65,255,158,0.15); outline: none; }
            `}</style>
            <div className="flex flex-col sm:flex-row gap-4">
              <input type="text" name="name" placeholder="Your Name" className="contact-input flex-1 rounded-xl px-4 py-3 text-sm transition-all duration-200" />
              <input type="email" name="email" placeholder="Your Email" className="contact-input flex-1 rounded-xl px-4 py-3 text-sm transition-all duration-200" />
            </div>
            <input type="text" name="subject" placeholder="Subject" className="contact-input w-full rounded-xl px-4 py-3 text-sm transition-all duration-200" />
            <textarea rows={5} name="body" placeholder="Your Message" className="contact-input w-full rounded-xl px-4 py-3 text-sm transition-all duration-200 resize-none" />
            <button type="submit" className="bg-black text-white py-3 rounded-full font-semibold text-sm hover:bg-[#41FF9E] hover:text-black active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E]">
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="flex flex-col gap-4 md:w-60">
            <a href="tel:+254704919850" className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 hover:border-[#41FF9E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E]">
              <span className="w-10 h-10 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#41FF9E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Call Us</p>
                <p className="text-sm text-black font-medium">+254 704 919 850</p>
              </div>
            </a>

            <a href="https://wa.me/254704919850" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 hover:border-[#41FF9E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#41FF9E]">
              <span className="w-10 h-10 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#41FF9E]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">WhatsApp</p>
                <p className="text-sm text-black font-medium">+254 704 919 850</p>
              </div>
            </a>

            <div className="flex items-start gap-4 bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4">
              <span className="w-10 h-10 rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#41FF9E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Office</p>
                <p className="text-sm text-black font-medium leading-relaxed">Office 113, 1st Floor, Applewood Adams, Ngong Road, Nairobi</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
)

export default Contact
