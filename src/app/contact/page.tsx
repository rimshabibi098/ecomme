// src/app/contact/page.tsx

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-5 sm:px-8">

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-center mb-14 md:mb-16 neon-glow">
          Contact Me
        </h1>

        {/* Main contact card */}
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 lg:p-16 card-hover shadow-2xl">

          <div className="space-y-10 md:space-y-12">

            {/* Intro text */}
            <div className="text-center">
              <p className="text-xl sm:text-2xl text-gray-200 mb-4">
                Let's create something amazing together
              </p>
              <p className="text-lg text-gray-400">
                I'm available for new projects, collaborations, and exciting e-commerce challenges.
              </p>
            </div>

            {/* Contact information */}
            <div className="grid sm:grid-cols-2 gap-6 md:gap-10">

              {/* Email */}
              <div className="bg-gradient-to-br from-gray-900/60 to-black/60 rounded-2xl p-7 border border-cyan-900/40 hover:border-cyan-500/60 transition-colors">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="text-4xl mb-2">✉️</div>
                  <h3 className="text-xl md:text-2xl font-bold text-cyan-400">
                    Email
                  </h3>
                  <a 
                    href="mailto:yourname@example.com" 
                    className="text-lg text-gray-200 hover:text-cyan-300 transition-colors break-all"
                  >
                    rimshasher.dev@gmail.com
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="bg-gradient-to-br from-gray-900/60 to-black/60 rounded-2xl p-7 border border-emerald-900/40 hover:border-emerald-500/60 transition-colors">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="text-4xl mb-2">💬</div>
                  <h3 className="text-xl md:text-2xl font-bold text-emerald-400">
                    WhatsApp
                  </h3>
                  <a 
                    href="https://wa.me/923001234567" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-gray-200 hover:text-emerald-300 transition-colors"
                  >
                    +92 300 1234567
                  </a>
                </div>
              </div>

            </div>

            {/* Location */}
            <div className="bg-gradient-to-br from-gray-900/60 to-black/60 rounded-2xl p-8 border border-purple-900/40 hover:border-purple-500/60 transition-colors text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="text-4xl mb-2">📍</div>
                <h3 className="text-xl md:text-2xl font-bold text-purple-400">
                  Location
                </h3>
                <p className="text-lg text-gray-200">
                  Lahore, Punjab, Pakistan
                </p>
              </div>
            </div>

            {/* Call to action */}
            <div className="text-center pt-6">
              <a
                href="mailto:yourname@example.com"
                className="inline-block px-10 py-5 rounded-full text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 transition-all duration-300 shadow-xl shadow-cyan-900/50 transform hover:scale-105"
              >
                Send me a message →
              </a>
            </div>

            {/* Optional small note */}
            <div className="text-center text-gray-500 text-sm md:text-base pt-4">
              <p>Usually reply within 24 hours</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}