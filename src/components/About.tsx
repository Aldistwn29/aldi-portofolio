import type { Variants } from 'framer-motion'
import { motion } from 'framer-motion'
import { Code2, Database, Download, Globe, Layers } from 'lucide-react'

interface AboutProps {
  darkMode: boolean
}

const techStack = [
  { name: 'PHP', icon: Code2 },
  { name: 'JavaScript', icon: Code2 },
  { name: 'Python', icon: Code2 },
  { name: 'Laravel', icon: Layers },
  { name: 'React', icon: Globe },
  { name: 'Inertia.js', icon: Layers },
  { name: 'MySQL', icon: Database },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function About({ darkMode }: AboutProps) {
  return (
    <section
      id="about"
      className={`py-28 transition-colors duration-300 ${
        darkMode ? 'bg-surface' : 'bg-light-surface'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
            Get to know me
          </p>
          <h2
            className={`text-3xl md:text-4xl font-bold ${
              darkMode ? 'text-text-primary' : 'text-light-text-primary'
            }`}
          >
            About <span className="text-primary">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p
              className={`text-base leading-relaxed mb-6 ${
                darkMode ? 'text-neutral' : 'text-light-text-secondary'
              }`}
            >
              I&apos;m a passionate Software Engineer with expertise in
              full-stack web development. I love turning complex problems into
              simple, beautiful, and intuitive solutions.
            </p>
            <p
              className={`text-base leading-relaxed mb-10 ${
                darkMode ? 'text-neutral' : 'text-light-text-secondary'
              }`}
            >
              With a strong foundation in both frontend and backend
              technologies, I specialize in building robust applications using
              modern frameworks and best practices. I&apos;m always eager to
              learn new technologies and take on challenging projects.
            </p>
            <motion.a
              href="#"
              className="inline-flex items-center gap-3 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-md font-semibold text-sm uppercase tracking-wide transition-colors duration-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={18} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <h3
              className={`text-xl font-semibold mb-8 ${
                darkMode ? 'text-text-primary' : 'text-light-text-primary'
              }`}
            >
              Tech Stack
            </h3>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {techStack.map((tech) => {
                const IconComponent = tech.icon
                return (
                  <motion.div
                    key={tech.name}
                    className={`group p-5 rounded-lg border transition-colors duration-200 ${
                      darkMode
                        ? 'bg-background border-border hover:border-primary'
                        : 'bg-light-background border-light-border hover:border-primary'
                    }`}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: darkMode
                        ? '0 0 20px rgba(145, 70, 255, 0.2)'
                        : '0 4px 20px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    <IconComponent
                      size={28}
                      className="text-primary mb-3 group-hover:text-accent transition-colors duration-200"
                    />
                    <p
                      className={`text-sm font-semibold ${
                        darkMode
                          ? 'text-text-primary'
                          : 'text-light-text-primary'
                      }`}
                    >
                      {tech.name}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
