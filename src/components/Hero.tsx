'use client';

import { motion } from 'framer-motion';
import { Sparkles, Terminal, Code, Award } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 md:px-12">
      {/* Grid overlay for texture - Step 1: Background fades in */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="interactive-grid absolute inset-0 z-0 pointer-events-none"
      />

      {/* Radiant glow spotlight */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
        {/* Sleek top badge - Step 2: Available for Opportunities badge fades in */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-violet-300 uppercase backdrop-blur-md"
        >
          <Sparkles className="h-3 w-3 animate-pulse text-violet-400" />
          <span>Available for opportunities</span>
        </motion.div>

        {/* Headline - Step 3: Sequential Name Reveal */}
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl select-none flex flex-wrap justify-center gap-x-4 md:gap-x-6">
          <motion.span
            initial={{ opacity: 0, y: -800 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5,
              type: "spring",
              stiffness: 120,
              damping: 15,
              mass: 1
            }}
            className="inline-block"
          >
            Mokara
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: -800 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.2,
              type: "spring",
              stiffness: 120,
              damping: 15,
              mass: 1
            }}
            className="inline-block"
          >
            Sivasai
          </motion.span>
        </h1>

        {/* Subheadline - Step 4: Subtitle appears after full name is visible */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl lg:text-2xl font-light tracking-wide"
        >
          Full Stack Developer <span className="text-zinc-600">|</span> DSA Enthusiast <span className="text-zinc-600">|</span> Problem Solver
        </motion.p>

        {/* Highlight Stats Grid - Step 5: Achievement cards fade up one by one */}
        <div className="mt-12 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: '700+ DSA', desc: 'Problems Solved', icon: Code },
            { label: '1st Prize', desc: 'Samyuktha Hackathon', icon: Award },
            { label: '1st Prize', desc: 'SIH Internal Round', icon: Terminal },
            { label: 'Problem Solver', desc: 'Web & Algorithms', icon: Sparkles },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 2.4 + idx * 0.15,
                duration: 0.6,
                ease: "easeOut"
              }}
              className="glass-panel glass-panel-hover flex flex-col items-center justify-center rounded-2xl p-5 text-center"
            >
              <stat.icon className="mb-2 h-5 w-5 text-indigo-400" />
              <div className="text-base font-bold text-white tracking-wide">{stat.label}</div>
              <div className="mt-1 text-xs text-zinc-400">{stat.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* CTAs - Step 6: CTA buttons appear last */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 0.6, ease: "easeOut" }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Magnetic>
            <button
              onClick={() => handleScroll('projects')}
              className="border-beam-container relative h-12 rounded-full bg-white px-8 text-sm font-semibold tracking-wide text-black transition-all hover:bg-zinc-200"
            >
              View Case Studies
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => handleScroll('contact')}
              className="glass-panel flex h-12 items-center justify-center rounded-full px-8 text-sm font-semibold tracking-wide text-white transition-all hover:bg-white/5"
            >
              Let&apos;s Connect
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
