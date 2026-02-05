// src/app/page.tsx

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* ── FIXED NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 md:py-5 flex items-center justify-between flex-wrap gap-4">
          <div className="text-2xl md:text-3xl font-bold neon-glow">
            Rimsha<span className="text-cyan-400">.dev</span>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3 md:gap-4 justify-end">
            <a href="#home">
              <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 transition-all shadow-lg shadow-purple-900/40">
                Home
              </button>
            </a>
            <a href="#about">
              <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-pink-600 to-rose-700 hover:from-pink-700 hover:to-rose-800 transition-all shadow-lg shadow-pink-900/40">
                About
              </button>
            </a>
            <a href="#skills">
              <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-cyan-600 to-teal-700 hover:from-cyan-700 hover:to-teal-800 transition-all shadow-lg shadow-cyan-900/40">
                Skills
              </button>
            </a>
            <a href="#services">
              <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800 transition-all shadow-lg shadow-amber-900/40">
                Services
              </button>
            </a>
            <a href="#contact">
              <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 transition-all shadow-lg shadow-emerald-900/40">
                Contact
              </button>
            </a>
          </div>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      <main className="pt-28 pb-24 px-5 sm:px-8">

        <div className="max-w-6xl mx-auto space-y-32 md:space-y-44">

          {/* ── HERO / HOME ── */}
          <section id="home" className="relative min-h-[80vh] flex items-center justify-center text-center rounded-3xl overflow-hidden">

            <div className="absolute inset-0">
              <img
                src="ai.jpg"   // ← your hero background image
                alt="E-commerce background"
                className="w-full h-full object-cover brightness-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
            </div>

            <div className="relative z-10 space-y-8 max-w-4xl px-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight neon-glow">
                Rimsha Sher
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl text-cyan-300 font-light">
                E-commerce Developer & Store Creator
              </p>
              <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto">
                I build fast, beautiful and high-converting online stores using Next.js, Shopify, headless commerce and modern payment solutions.
              </p>

              <div className="flex flex-wrap justify-center gap-6 pt-10">
                <a href="#contact">
                  <button className="px-10 py-5 rounded-full text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all shadow-xl shadow-purple-900/50 transform hover:scale-105">
                    Start Your Project →
                  </button>
                </a>
                <a href="#services">
                  <button className="px-10 py-5 rounded-full text-lg font-semibold border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-950/40 transition-all">
                    See Services
                  </button>
                </a>
              </div>
            </div>
          </section>
          {/* ── NEW: E-COMMERCE SHOWCASE IMAGES (right after hero - upper part) ── */}
          <section className="space-y-10 md:space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center neon-glow">
              What I Build
            </h2>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">

              {/* Image Card 1 */}
              <div className="group relative rounded-2xl overflow-hidden card-hover border border-white/10 shadow-xl">
                <img
                  src="auto.jpg"   // ← your product grid image
                  alt="Modern product showcase"
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    Beautiful Product Pages
                  </h3>
                </div>
              </div>

              {/* Image Card 2 */}
              <div className="group relative rounded-2xl overflow-hidden card-hover border border-white/10 shadow-xl">
                <img
                  src="cart.jpg"   // ← your cart / checkout image
                  alt="Smooth checkout experience"
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    Fast & Simple Checkout
                  </h3>
                </div>
              </div>

              {/* Image Card 3 */}
              <div className="group relative rounded-2xl overflow-hidden card-hover border border-white/10 shadow-xl">
                <img
                  src="mob.jpg"    // ← your mobile shopping image
                  alt="Mobile responsive store"
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    Perfect on Mobile
                  </h3>
                </div>
              </div>

            </div>
          </section>

          {/* ── ABOUT ── */}
          <section id="about">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-12 neon-glow">
              About Me
            </h2>
            <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 card-hover">
              <div className="space-y-6 text-lg md:text-xl leading-relaxed text-gray-300">
                <p>
                  Hi! I'm <span className="text-pink-400 font-semibold">Rimsha</span>, an e-commerce developer from Lahore, Pakistan.
                </p>
                <p>
                  I specialize in creating high-performance online stores — from custom Next.js + TypeScript projects to premium Shopify stores with clean code, fast loading, mobile-first design, and strong conversion focus.
                </p>
                <p>
                  My goal is simple: build stores that customers love to shop from and that actually generate real revenue for businesses.
                </p>
              </div>
            </div>
          </section>

          {/* ── SKILLS ── */}
          <section id="skills">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-12 neon-glow">
              Skills
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-6">
              {[
                "Next.js", "TypeScript", "Tailwind CSS", "React",
                "Shopify", "Liquid", "Headless Commerce", "Stripe",
                "PayPal", "SEO", "Performance", "Responsive Design",
                "Core Web Vitals", "Git", "Figma", "UI/UX", "CRO"
              ].map((skill) => (
                <div
                  key={skill}
                  className="bg-gradient-to-br from-gray-900/70 to-black/70 border border-cyan-900/50 rounded-2xl p-6 text-center font-medium text-base md:text-lg card-hover min-h-[110px] flex items-center justify-center"
                >
                  {skill}
                </div>
              ))}
            </div>
          </section>

          {/* ── SERVICES ── */}
          <section id="services">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-12 neon-glow">
              Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
              {[
                { title: "Custom Next.js Store", desc: "Modern, fast, SEO-friendly headless e-commerce" },
                { title: "Premium Shopify Development", desc: "Custom themes, sections, apps, Liquid & fast performance" },
                { title: "Store Migration", desc: "Woo → Shopify, custom → Shopify, Shopify → Headless" },
                { title: "Speed Optimization", desc: "Lighthouse 90+, Core Web Vitals, image & code optimization" },
                { title: "Payment & Checkout", desc: "Stripe, PayPal, local gateways, smooth checkout experience" },
                { title: "Conversion Optimization", desc: "Product pages, trust signals, upsells, urgency & CRO" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 card-hover flex flex-col"
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-base md:text-lg flex-grow">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── CONTACT ── */}
          <section id="contact" className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 neon-glow">
              Let's Work Together
            </h2>
            <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-10 md:p-14 max-w-3xl mx-auto card-hover">
              <div className="space-y-6 text-xl md:text-2xl text-gray-200">
                <p>📧 rimshasher.dev@gmail.com</p>
                <p>💬 WhatsApp: +92 300 1234567</p>
                <p>📍 Lahore, Pakistan</p>
              </div>
              <a
                href="mailto:rimshasher.dev@gmail.com"
                className="mt-10 inline-block px-12 py-6 rounded-full text-xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 transition-all shadow-2xl shadow-cyan-900/50 transform hover:scale-105"
              >
                Get in Touch →
              </a>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-12 text-gray-600 border-t border-white/10">
        <p>© {new Date().getFullYear()} Rimsha Sher • E-commerce Developer</p>
      </footer>

    </div>
  );
}