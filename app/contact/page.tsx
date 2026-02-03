"use client";

import Link from "next/link";

export default function Book() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">

      {/* Header with gradient design */}
      <header className="w-full bg-indigo-700 text-white py-6 px-6 md:px-10 relative overflow-hidden shadow-lg">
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
            <ul className="flex gap-6 md:gap-8 font-medium">
              <li className="text-xl hover:text-gray-200 cursor-pointer">
                <Link href="/#services">Services</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Booking Section */}
      <section className="flex flex-col items-center px-6 md:px-10 py-32 text-center">
        <h1 className="text-5xl font-bold mb-10">Book Appointment with Us</h1>

        <div className="max-w-3xl text-lg md:text-2xl space-y-6">
          <p>
            We are here to help you get your work done efficiently and professionally. 
            Reach out to us and let’s make your project a success!
          </p>
          <p>
            You can contact us via phone or email. 
            Our team is ready to assist you with your requirements.
          </p>
          <p className="font-semibold">
            Email: dummy@example.com <br />
            Phone: +123 456 7890
          </p>
        </div>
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
                  Book your appointment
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
