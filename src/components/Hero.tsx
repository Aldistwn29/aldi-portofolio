import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'

interface HeroProps {
  darkMode: boolean
}

export default function Hero({ darkMode }: HeroProps) {
  return (
    <section
      id="home"
      className={`min-h-screen flex items-center pt-16 transition-colors duration-300 ${
        darkMode ? 'bg-background' : 'bg-light-background'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <motion.div
              className="flex items-center gap-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Sparkles size={16} className="text-accent" />
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                Software Engineer
              </p>
            </motion.div>
            <motion.h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight text-balance ${
                darkMode ? 'text-text-primary' : 'text-light-text-primary'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Hi, I&apos;m{' '}
              <span className="text-primary">Aldi Setiawan</span>
            </motion.h1>
            <motion.p
              className={`text-lg md:text-xl leading-relaxed mb-10 max-w-lg ${
                darkMode ? 'text-neutral' : 'text-light-text-secondary'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Crafting elegant solutions through code. Passionate about building
              scalable web applications and delivering exceptional user
              experiences.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <motion.a
                href="#projects"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-md font-semibold text-sm uppercase tracking-wide transition-colors duration-200"
                whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(145, 70, 255, 0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
                <ArrowDown size={16} />
              </motion.a>
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-md font-semibold text-sm uppercase tracking-wide transition-colors duration-200"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="relative">
              {/* Decorative background gradient */}
              <motion.div
                className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.6, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
              <motion.div
                className={`relative w-72 h-72 md:w-96 md:h-96 rounded-xl overflow-hidden ${
                  darkMode
                    ? 'bg-surface ring-1 ring-border'
                    : 'bg-light-surface ring-1 ring-light-border'
                }`}
                whileHover={{ boxShadow: '0 0 30px rgba(145, 70, 255, 0.3)' }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&h=500&fit=crop&q=80"
                  alt="Developer workspace with code on screen"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </motion.div>
              {/* Decorative accent element */}
              <motion.div
                className="absolute -bottom-6 -right-6 w-72 h-72 md:w-96 md:h-96 border-2 border-accent/50 rounded-xl -z-10"
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <motion.a
            href="#about"
            className={`flex flex-col items-center gap-2 transition-colors duration-200 ${
              darkMode
                ? 'text-neutral hover:text-primary'
                : 'text-light-text-secondary hover:text-primary'
            }`}
            whileHover={{ y: 3 }}
          >
            <span className="text-xs uppercase tracking-widest">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
