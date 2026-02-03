"use client";

import Link from "next/link";

export default function Privacy() {
  const privacyPoints = [
    "We do not share your personal information with third parties without consent.",
    "All data collected is stored securely using industry-standard methods.",
    "Cookies may be used to enhance your experience on our website.",
    "You have the right to request access, modification, or deletion of your data.",
    "We continuously update our privacy practices to comply with applicable laws."
  ];

  // Smooth scroll function for services
  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
                <a href="#services" onClick={scrollToServices}>
                  Services
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Privacy Section */}
      <section className="flex flex-col items-center px-6 py-32 max-w-6xl mx-auto text-white">
        <h1 className="text-5xl font-bold mb-10 text-center">Privacy Policy</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {privacyPoints.map((point, index) => (
            <div
              key={index}
              className="p-6 bg-white/10 backdrop-blur rounded-2xl shadow-lg 
                         hover:shadow-2xl hover:scale-105 transition transform cursor-pointer"
            >
              <p className="text-white text-lg">{point}</p>
            </div>
          ))}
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
                <a href="#services" onClick={scrollToServices} className="hover:text-white font-bold">
                  Services
                </a>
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
