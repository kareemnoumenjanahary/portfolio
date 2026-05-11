"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center relative overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <img
          src="/milaysary.jpg"
          alt="background"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 
          bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.55),rgba(0,0,0,0.85))]" 
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center text-white px-6 max-w-2xl">

        {/* LOGO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <img
            src="/logo_hero.png"
            alt="Logo"
            className="w-32 md:w-44"
          />
        </motion.div>

        {/* TEXT */}
        <p className="text-white/70 tracking-[0.3em] uppercase text-xs">
          Welcome to my portfolio
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-3 leading-tight">
          Kareem{" "}
          <span className="text-orange-400">
            Nomenjanahary
          </span>
        </h1>

        <p className="mt-4 text-lg md:text-xl text-white/90">
          Frontend Developer & UI/UX Designer
        </p>

        <p className="mt-3 text-white/70 max-w-lg">
          I build modern, fast and clean web experiences with strong UI focus.
        </p>

        {/* CTA */}
        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          <button className="px-5 py-2.5 bg-white text-black font-semibold rounded-lg hover:scale-105 transition">
            Contact Me
          </button>

          <a
            href="/cv.pdf"
            download
            className="px-5 py-2.5 border border-white/40 text-white rounded-lg hover:border-orange-400 hover:text-orange-400 transition"
          >
            Download CV
          </a>
        </div>

      </div>

    </section>
  )
}