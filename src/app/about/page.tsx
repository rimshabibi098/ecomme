// src/app/about/page.tsx

export default function About() {
  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-5 sm:px-8">

      {/* Container */}
      <div className="max-w-5xl mx-auto">

        {/* Heading with neon glow */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-center mb-14 md:mb-16 neon-glow">
          About Me
        </h1>

        {/* Main content card */}
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 lg:p-16 card-hover shadow-2xl">

          <div className="space-y-7 md:space-y-9 text-base sm:text-lg md:text-xl leading-relaxed text-gray-200">

            <p>
              Hello! I'm <span className="text-pink-400 font-semibold">Rimsha Sher</span>, 
              a passionate <strong>e-commerce developer</strong> from Lahore, Pakistan.
            </p>

            <p>
              For the last <strong>7+ years</strong>, I have been building online stores that actually make money — 
              from custom Next.js shops to premium Shopify stores and headless commerce solutions.
            </p>

            <p>
              I love creating fast, beautiful, mobile-friendly, and high-converting e-commerce experiences 
              that help businesses grow and customers enjoy shopping.
            </p>

            {/* What I focus on */}
            <div className="py-6 md:py-8">
              <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-6 md:mb-8 text-center md:text-left">
                What I Focus On
              </h3>

              <ul className="space-y-5 list-none">
                <li className="flex items-start gap-4">
                  <span className="text-2xl mt-1">⚡</span>
                  <span>High-performance stores (90+ Lighthouse score, excellent Core Web Vitals)</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-2xl mt-1">🛍️</span>
                  <span>Modern headless e-commerce with Next.js + TypeScript + Tailwind CSS</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-2xl mt-1">🛒</span>
                  <span>Custom Shopify themes, apps, Liquid & Hydrogen development</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-2xl mt-1">🔄</span>
                  <span>Migrations (WooCommerce → Shopify, custom → headless, etc.)</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-2xl mt-1">📈</span>
                  <span>Conversion rate optimization (CRO) & mobile-first design</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-2xl mt-1">🔍</span>
                  <span>SEO-friendly structure & fast loading times</span>
                </li>
              </ul>
            </div>

            <p>
              My mission is simple: <strong>build online stores that look amazing, load lightning fast, and generate real revenue</strong> for my clients.
            </p>

            {/* Call to action */}
            <div className="pt-8 md:pt-10 text-center">
              <a
                href="/contact"
                className="inline-block px-10 py-5 rounded-full text-lg md:text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-xl shadow-purple-900/50 transform hover:scale-105"
              >
                Let's Work Together →
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}