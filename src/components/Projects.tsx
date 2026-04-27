
import { motion } from "framer-motion"
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react"


interface ProjectsProps {
  darkMode: boolean
}


const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store with shopping cart, payment integration, and admin dashboard for seamless management.',
    techStack: ['Laravel', 'React', 'MySQL', 'Stripe'],
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop&q=80',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative project management tool with real-time updates and team features for maximum productivity.',
    techStack: ['Inertia.js', 'Laravel', 'Vue.js', 'PostgreSQL'],
    image:
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop&q=80',
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'Analytics Dashboard',
    description:
      'Interactive data visualization dashboard with charts, reports, and export functionality for business insights.',
    techStack: ['React', 'Python', 'D3.js', 'FastAPI'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop&q=80',
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'Recipe Sharing Platform',
    description:
      'Social platform for sharing and discovering recipes with user profiles, ratings, and personalized recommendations.',
    techStack: ['Laravel', 'React', 'MySQL', 'Redis'],
    image:
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=500&h=300&fit=crop&q=80',
    github: '#',
    live: '#',
    featured: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    },
  },
}

const cardVariants: import('framer-motion').Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Projects( { darkMode }: ProjectsProps){
  return(
    <section
      id="projects"
      className={`py-28 transition-colors duration-300 ${
        darkMode ? 'bg-background' : 'bg-light-background'
      }`}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30}}
            whileInView={{ opacity: 1, y: 0}}
            viewport={{ once:true, amount: 0.3}}
            transition={{ duration: 0.5 }}>
              <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
                My Work
              </p>
              <h2 className={`text-3xl md:text-4xl font-bold ${
                darkMode ? 'text-text-primary' : 'text-light-text-primary'
              }`}>
                Featured <span className="text-primary">Project</span>
              </h2>
            </motion.div>

          <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              className={`group rounded-xl overflow-hidden border ${
                darkMode
                  ? 'bg-surface border-border'
                  : 'bg-light-surface border-light-border'
              }`}
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: darkMode
                  ? '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(145, 70, 255, 0.1)'
                  : '0 20px 40px rgba(0, 0, 0, 0.15)',
                borderColor: 'rgba(145, 70, 255, 0.5)',
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {project.featured && (
                  <motion.span
                    className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent text-white rounded-full"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    Featured
                  </motion.span>
                )}
                {/* Hover overlay with quick action */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <motion.a
                    href={project.live}
                    className="flex items-center gap-2 bg-white/90 text-background px-5 py-2.5 rounded-full font-semibold text-sm"
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    View Project
                    <ArrowUpRight size={16} />
                  </motion.a>
                </motion.div>
              </div>

              {/* Project Info */}
              <div className="p-7">
                <h3
                  className={`text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-200 ${
                    darkMode ? 'text-text-primary' : 'text-light-text-primary'
                  }`}
                >
                  {project.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-5 ${
                    darkMode ? 'text-neutral' : 'text-light-text-secondary'
                  }`}
                >
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors duration-200 ${
                        darkMode
                          ? 'bg-background text-text-secondary border border-border'
                          : 'bg-light-background text-light-text-secondary border border-light-border'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.github}
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                      darkMode
                        ? 'bg-background text-text-primary border border-border hover:border-primary'
                        : 'bg-light-background text-light-text-primary border border-light-border hover:border-primary'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <GitBranch size={16} />
                    Code
                  </motion.a>
                  <motion.a
                    href={project.live}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-primary hover:bg-primary-hover text-white transition-colors duration-200"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}