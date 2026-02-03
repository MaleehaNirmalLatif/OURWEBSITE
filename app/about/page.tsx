"use client";

import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">

      {/* Header with gradient design */}
      <header className="w-full bg-indigo-700 text-white py-6 px-10 relative overflow-hidden shadow-lg">
        {/* Decorative gradient line behind header */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-700 opacity-20 -z-10"></div>

        <div className="flex justify-between items-center">
          {/* Brand on left */}
          <Link href="/">
            <h1 className="text-4xl font-bold z-10 cursor-pointer hover:opacity-90 transition">
              Brand
            </h1>
          </Link>

          {/* Navigation on right */}
          <nav className="z-10">
            <ul className="flex gap-8 font-medium">
              <li className="text-xl hover:text-gray-200 cursor-pointer">
                <Link href="/#services">Services</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* About Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-5xl font-bold mb-10">About Us</h1>

        <p className="max-w-6xl mb-4 text-lg md:text-xl leading-relaxed">
          We are a team of dedicated professionals committed to delivering exceptional digital solutions.
        </p>
        <p className="max-w-6xl mb-4 text-lg md:text-xl leading-relaxed">
          Our goal is to help businesses grow through innovative strategies and cutting-edge technologies.
        </p>
        <p className="max-w-6xl mb-4 text-lg md:text-xl leading-relaxed">
          We believe in transparency, quality, and building long-lasting relationships with our clients.
        </p>
        <p className="max-w-6xl text-lg md:text-xl leading-relaxed">
          With years of experience, we transform ideas into impactful digital experiences that drive results.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-purple-800 text-gray-300 py-12 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">

          <div>
            <Link href="/">
              <h5 className="text-4xl font-bold text-white mb-3 cursor-pointer hover:opacity-90 transition">
                Brand
              </h5>
            </Link>
            <p className="text-gray-200 max-w-sm">
              Delivering quality services with passion and precision.
            </p>
          </div>

          <div className="flex gap-16">
            <ul className="space-y-2">
              <li className="text-3xl font-bold text-white">Company</li>
              <li>
                <Link href="/about" className="hover:text-white font-bold">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white font-bold">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white font-bold">
                  Privacy
                </Link>
              </li>
            </ul>

            <ul className="space-y-2">
              <li className="font-bold text-white">Support</li>
              <li>
                <Link href="/contact" className="hover:text-white font-bold">
                  Book Your Appointment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center text-gray-300 mt-10">
          © {new Date().getFullYear()} Brand. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
