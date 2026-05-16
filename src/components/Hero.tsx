"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 text-white overflow-hidden flex items-center">

      {/* Background glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-300 font-semibold uppercase tracking-widest mb-4">
            Admissions Open 2026
          </p>

          <h1 className="text-6xl md:text-7xl font-bold leading-tight">
            Shape the
            <span className="text-blue-400"> Future </span>
            Through Innovation
          </h1>

          <p className="mt-6 text-xl text-slate-300 max-w-xl">
            Experience world-class education, advanced research,
            industry partnerships, and limitless opportunities at
            JG University.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-full font-semibold transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]">
              Explore Programs
            </button>

            <button className="border border-white/30 hover:bg-white/10 px-8 py-4 rounded-full transition">
              Virtual Tour
            </button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-8">
            <div>
              <h3 className="text-3xl font-bold">15K+</h3>
              <p className="text-slate-400">Students</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">250+</h3>
              <p className="text-slate-400">Faculty</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">95%</h3>
              <p className="text-slate-400">Placements</p>
            </div>
          </div>
        </motion.div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585"
            alt="Campus"
            className="rounded-3xl shadow-2xl"
          />

          <div className="absolute top-10 -left-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">
            <h3 className="text-2xl font-bold">95%</h3>
            <p>Placement Success</p>
          </div>

          <div className="absolute bottom-10 -right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">
            <h3 className="text-2xl font-bold">250+</h3>
            <p>Global Faculty</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}