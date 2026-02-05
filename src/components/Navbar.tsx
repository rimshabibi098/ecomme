// src/components/Navbar.tsx

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 md:py-5 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-2xl md:text-3xl font-bold neon-glow">
          Rimsha<span className="text-cyan-400">.dev</span>
        </Link>

        {/* Navigation buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 flex-wrap justify-end">

          <Link href="/">
            <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 transition-all duration-300 shadow-lg shadow-purple-900/40">
              Home
            </button>
          </Link>

          <Link href="/about">
            <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-pink-600 to-rose-700 hover:from-pink-700 hover:to-rose-800 transition-all duration-300 shadow-lg shadow-pink-900/40">
              About
            </button>
          </Link>

          <Link href="/skills">
            <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-cyan-600 to-teal-700 hover:from-cyan-700 hover:to-teal-800 transition-all duration-300 shadow-lg shadow-cyan-900/40">
              Skills
            </button>
          </Link>

          <Link href="/services">
            <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800 transition-all duration-300 shadow-lg shadow-amber-900/40">
              Services
            </button>
          </Link>

          <Link href="/contact">
            <button className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm sm:text-base font-medium bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 transition-all duration-300 shadow-lg shadow-emerald-900/40">
              Contact
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}