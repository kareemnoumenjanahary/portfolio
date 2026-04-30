"use client"

import { motion } from "framer-motion"

export default function Hero() {

  const lines = Array.from({ length: 100 })

  return (
    <section className="min-h-screen flex relative overflow-hidden">

      {/* BACKGROUND (inchangé) */}
      <div className="absolute inset-0 bg-black overflow-hidden">

        {lines.map((_, i) => {
          const top = Math.random() * 100
          const left = Math.random() * 100
          const width = Math.random() * 80 + 20
          const rotate = Math.random() * 180
          const isOrange = Math.random() > 0.8

          return (
            <div
              key={i}
              className="absolute h-[1.5px]"
              style={{
                top: `${top}%`,
                left: `${left}%`,
                width: `${width}px`,
                transform: `rotate(${rotate}deg)`,
                opacity: isOrange ? 0.5 : 0.35,
                backgroundColor: isOrange
                  ? "rgba(249, 115, 22, 0.8)"
                  : "rgba(255, 255, 255, 0.6)",
              }}
            />
          )
        })}
      </div>

      {/* LEFT SIDE */}
      <div className="flex-1 flex items-center justify-center px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-xl"
        >

          {/* 🔥 TEXT COLORS AMÉLIORÉS */}
          <p className="text-white/80 tracking-[0.3em] uppercase text-xs">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mt-4 text-white">
            Hi, I’m{" "}
            <span className="text-white drop-shadow-md">
              Kareem
            </span>{" "}
            <span className="text-orange-400 font-medium">
              Nomenjanahary
            </span>
          </h1>

          <p className="mt-6 text-xl text-white/90">
            Frontend Developer & UI/UX Designer
          </p>

          <p className="mt-4 text-white/60 leading-relaxed">
            I build modern, fast and clean web experiences with strong UI focus and smooth interactions.
          </p>

          <div className="mt-8 flex gap-4">
  <button className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:scale-105 transition">
    Contact Me
  </button>

  <a
    href="/cv.html"
    download
    className="px-6 py-3 border border-white/30 text-white rounded-lg hover:border-orange-400 hover:text-orange-400 transition inline-block"
  >
    Download CV
  </a>
</div>

        </motion.div>
      </div>

{/* RIGHT SIDE */}
<div className="flex-1 flex items-center justify-center relative z-10">

  <motion.div
    initial={{ opacity: 0, x: 60, scale: 0.9 }}
    animate={{ opacity: 1, x: 0, scale: 1 }}
    transition={{ duration: 0.9 }}
    className="relative w-72 h-72 md:w-96 md:h-96"
  >

    {/* OUTER GLOW RING */}
    <div className="absolute inset-[-10px] rounded-full border border-orange-400/30 blur-sm" />

    {/* OFFSET BORDER */}
    <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-full border border-white/10" />

    {/* MAIN BORDER */}
    <div className="absolute inset-0 rounded-full border-2 border-white/20" />

    {/* IMAGE */}
    <div className="relative w-full h-full rounded-full overflow-hidden">

      <img
        src="/img_hero.png"
        alt="Profile"
        className="w-full h-full object-cover scale-105 hover:scale-110 transition duration-700"
      />

      {/* LIGHT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-orange-400/10" />
    </div>

  </motion.div>
</div>
    </section>
  )
}