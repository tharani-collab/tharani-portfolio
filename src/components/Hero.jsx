import { motion } from 'framer-motion'
import {
  Code2,
  ArrowUpRight,
  Download,
  Sparkles,
  BrainCircuit,
  Cpu,
  Layers,
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden px-6 pt-32 pb-20"
    >
      {/* Background glow effects */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-blue-600/20 blur-[130px] rounded-full" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-600/20 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE - INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Small introduction badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-blue-400/10 text-blue-300 text-sm mb-8">
            <Sparkles size={16} />
            Aspiring AI & ML Engineer
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight">
            Hi, I'm
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tharani
            </span>
            Dharan<span className="text-blue-400">.</span>
          </h1>

          {/* Description */}
          <p className="text-gray-400 text-lg mt-7 leading-relaxed max-w-xl">
            A Computer Science and Engineering student specializing in
            Artificial Intelligence and Machine Learning. I enjoy turning
            ideas into intelligent solutions through code, creativity,
            and continuous learning.
          </p>

          {/* Technology tags */}
          <div className="flex flex-wrap gap-3 mt-7">
            {['Artificial Intelligence', 'Machine Learning', 'Web Development'].map(
              (skill) => (
                <span
                  key={skill}
                  className="text-xs sm:text-sm text-gray-300 border border-white/10 bg-white/5 px-4 py-2 rounded-full hover:border-blue-400/50 transition"
                >
                  {skill}
                </span>
              )
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#projects"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 font-semibold"
            >
              View Projects
              <ArrowUpRight
                size={19}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 hover:border-blue-400 transition-all duration-300"
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>

          {/* Social link and location */}
          <div className="flex items-center gap-5 mt-10">
            <a
              href="https://github.com/tharani-collab"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              <Code2 size={26} />
            </a>

            <span className="text-gray-700">|</span>

            <span className="text-gray-400 text-sm">
              Based in India
            </span>
          </div>
        </motion.div>

        {/* RIGHT SIDE - ANIMATED VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">

            {/* Outer glowing circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-blue-400/30"
            />

            {/* Second orbit */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-7 rounded-full border border-purple-400/30 border-dashed"
            />

            {/* Background glow */}
            <div className="absolute inset-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 blur-2xl" />

            {/* Main profile circle */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-blue-400/40 bg-gradient-to-br from-[#172442] via-[#10172b] to-[#080b14] shadow-[0_0_80px_rgba(59,130,246,0.2)] flex flex-col items-center justify-center"
            >
              <div className="text-8xl sm:text-9xl font-bold bg-gradient-to-br from-blue-400 to-purple-500 bg-clip-text text-transparent">
                T
              </div>

              <p className="text-gray-400 tracking-[0.3em] text-xs mt-2">
                DEVELOPER
              </p>
            </motion.div>

            {/* Floating AI card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 right-0 sm:right-2 z-20 flex items-center gap-2 px-4 py-3 rounded-xl border border-blue-400/30 bg-[#10182b]/90 backdrop-blur-xl shadow-lg"
            >
              <BrainCircuit className="text-blue-400" size={22} />
              <span className="text-sm text-gray-200">AI / ML</span>
            </motion.div>

            {/* Floating code card */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-10 -left-5 sm:-left-10 z-20 flex items-center gap-2 px-4 py-3 rounded-xl border border-purple-400/30 bg-[#10182b]/90 backdrop-blur-xl shadow-lg"
            >
              <Code2 className="text-purple-400" size={22} />
              <span className="text-sm text-gray-200">Developer</span>
            </motion.div>

            {/* Floating technology card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 right-5 sm:right-0 z-20 flex items-center gap-2 px-4 py-3 rounded-xl border border-pink-400/30 bg-[#10182b]/90 backdrop-blur-xl shadow-lg"
            >
              <Cpu className="text-pink-400" size={22} />
              <span className="text-sm text-gray-200">Innovation</span>
            </motion.div>

            {/* Small decorative icon */}
            <div className="absolute top-20 -left-3 text-blue-400/70">
              <Layers size={25} />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero