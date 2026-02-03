"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  /* Typewriter Effect */
  const text = "Services we provide";
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timer;

    if (!deleting && index < text.length) {
      timer = setTimeout(() => {
        setDisplayText(text.slice(0, index + 1));
        setIndex(index + 1);
      }, 90);
    } else if (deleting && index > 0) {
      timer = setTimeout(() => {
        setDisplayText(text.slice(0, index - 1));
        setIndex(index - 1);
      }, 60);
    } else if (!deleting && index === text.length) {
      timer = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && index === 0) {
      setDeleting(false);
    }

    return () => clearTimeout(timer);
  }, [index, deleting, text]);

  // Smooth scroll function
  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white scroll-smooth">

    {/* Header */}
<header className="w-full bg-indigo-700 text-white py-6 px-10 relative overflow-hidden shadow-lg">
  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-700 opacity-20 -z-10"></div>

  <div className="flex justify-between items-center">
    {/* Brand on left */}
    <h1 className="text-4xl font-bold z-10">Brand</h1>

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



      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-32">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          We Build Digital Solutions
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mb-10 text-gray-100">
          Professional services designed to help your business grow, scale,
          and succeed in the digital world.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-8 relative overflow-hidden scroll-mt-32">
        {/* Glow Background */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-3xl"></div>
        </div>

        {/* Decorative dots */}
        <div className="flex justify-center mb-6 relative z-10">
          <span className="w-3 h-3 bg-pink-500 rounded-full mx-1 animate-pulse"></span>
          <span className="w-3 h-3 bg-purple-500 rounded-full mx-1 animate-pulse delay-150"></span>
          <span className="w-3 h-3 bg-indigo-500 rounded-full mx-1 animate-pulse delay-300"></span>
        </div>

        {/* Heading with Typewriter */}
        <h3 className="text-4xl md:text-5xl font-extrabold text-center mb-6 relative z-10 group inline-block">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </h3>

        <p className="text-center text-gray-200 mb-16 max-w-3xl mx-auto relative z-10">
          Explore our wide range of digital services designed to grow your business
          and enhance your online presence.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto relative z-10">
          {/* Instagram Management */}
          <div className="p-8 rounded-2xl bg-white/10 backdrop-blur shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer">
            <div className="flex items-center mb-4">
              <span className="text-4xl mr-3 text-pink-400">📸</span>
              <h4 className="text-2xl font-semibold">Instagram Management</h4>
            </div>
            <p className="text-gray-200">
              Boost your Instagram presence with creative content, consistent posting schedules, 
              and strategic engagement to grow followers and enhance your brand visibility.
            </p>
          </div>

          {/* Web Development */}
          <div className="p-8 rounded-2xl bg-white/10 backdrop-blur shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer">
            <div className="flex items-center mb-4">
              <span className="text-4xl mr-3 text-blue-400">💻</span>
              <h4 className="text-2xl font-semibold">Web Development</h4>
            </div>
            <p className="text-gray-200">
              Fast, secure, and responsive websites built to convert visitors.
            </p>
          </div>

          {/* Data Analysis */}
          <div className="p-8 rounded-2xl bg-white/10 backdrop-blur shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer">
            <div className="flex items-center mb-4">
              <span className="text-4xl mr-3 text-green-400">📊</span>
              <h4 className="text-2xl font-semibold">Data Analysis</h4>
            </div>
            <p className="text-gray-200">
              Transform raw data into insights that drive smart decisions.
            </p>
          </div>
          {/* Content Writing */}
          <div className="p-8 rounded-2xl bg-white/10 backdrop-blur shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer">
            <div className="flex items-center mb-4">
              <span className="text-4xl mr-3 text-yellow-400">✍️</span>
              <h4 className="text-2xl font-semibold">Content Writing</h4>
            </div>
            <p className="text-gray-200">
              SEO-optimized content crafted to engage and convert audiences.
            </p>
          </div>
          {/* Visiting Cards, Ads, Posters */}
          <div className="p-8 rounded-2xl bg-white/10 backdrop-blur shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer">
            <div className="flex items-center mb-4">
              <span className="text-4xl mr-3 text-yellow-400">📇</span>
              <h4 className="text-2xl font-semibold">Visiting Cards, Ads & Posters</h4>
            </div>
            <p className="text-gray-200">
              Professionally designed visiting cards, eye-catching ads, and creative posters 
              that leave a lasting impression and boost your brand visibility.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-800 text-gray-300 py-12 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">

          <div>
            <h5 className="text-4xl font-bold text-white mb-3">Brand</h5>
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
