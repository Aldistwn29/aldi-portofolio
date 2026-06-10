import type { Variants } from "framer-motion"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Eye, GitCommit, Languages } from "lucide-react"
import { useState } from "react"

interface ProjectsProps {
  darkMode: boolean
}

type Category = "All" | "Education" | "Goverment" | "Entertaiment" | "Service" | "Property"

interface Project {
  title: string
  description: {
    id: string,
    en: string,
  }
  category: Category
  image: string
  techStack: string[]
  github: string
  live: string
  featured: boolean
}

const categories: Category[] = ["All", "Education", "Goverment", "Entertaiment", "Service", "Property"]

const projects: Project[] = [
  {
    title: 'Sistem e-learning integrasi LLM',
    description: {
      id: 'Platform e-learning berbasis AI dengan integrasi Large Language Model untuk analisis performa siswa dan rekomendasi pembelajaran personal. Mengimplementasikan RESTful API, prompt engineering, serta pengolahan data untuk menghasilkan insight yang relevan.',
      en: 'AI-powered e-learning platform integrated with a Large Language Model to analyze student performance and generate personalized learning recommendations. Implements RESTful APIs, prompt engineering, and data processing to deliver actionable insights.'
    },
    category: 'Education',
    image: '/Edusmart.png',
    techStack: ['PHP', 'Laravel', 'React', 'Inertia.js', 'MySQL'],
    github: 'https://github.com/Aldistwn29/Edusmart',
    live: 'https://edu-smart.my.id',
    featured: true,
  },
  {
    title: 'Sistem Akademik Kampus',
    description: {
      id: 'Sistem akademik terintegrasi dengan multi-role access untuk mendukung operasional kampus. Menerapkan role-based access control, REST API integration, serta payment gateway (Midtrans) untuk transaksi akademik.',
      en: 'Integrated academic system with multi-role access to support campus operations. Implements role-based access control, REST API integration, and payment gateway (Midtrans) for academic transactions.'
    },
    category: 'Education',
    image: '/siakad.png',
    techStack: ['PHP', 'Laravel', 'React', 'Inertia.js', 'MySQL', 'Midtrans'],
    github: 'https://github.com/Aldistwn29/Siakad',
    live: '#',
    featured: true,
  },
  {
    title: 'SIPINTAR - Sistem Informasi dan konsultasi satu pintu BPS Kota Sukabumi',
    description: {
      id: 'Platform layanan konsultasi digital yang memfasilitasi akses data dan pengajuan konsultasi secara terpusat. Dibangun dengan pendekatan clean architecture, RESTful API, dan manajemen data yang terstruktur.',
      en: 'Digital consultation platform that enables centralized access to data and research consultation services. Built using clean architecture, RESTful APIs, and structured data management.'
    },
    category: 'Goverment',
    image: '/konsultas-bps-kota-sukabumi.png',
    techStack: ['PHP', 'Laravel', 'Filament', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/Aldistwn29/konsultasi-bps',
    live: '#',
    featured: true,
  },
  {
    title: 'SIPADES - Sistem Adminstrasi Desa Nagrak Utara',
    description: {
      id: 'Sistem administrasi desa untuk digitalisasi layanan publik dan pengelolaan data. Mengimplementasikan CRUD system, autentikasi user, serta optimasi query database untuk efisiensi performa.',
      en: 'Village administration system designed to digitize public services and data management. Implements CRUD operations, user authentication, and database query optimization for better performance.'
    },
    category: 'Goverment',
    image: '/SIPADES.png',
    techStack: ['PHP', 'Laravel', 'Filament', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/Aldistwn29/SIPADES-Nagrak-Utara',
    live: 'https://nagrak-utara.my.id',
    featured: true,
  },
  {
    title: 'Desa Digital',
    description: {
      id: 'CMS berbasis web untuk pengelolaan kegiatan desa, bansos, dan layanan surat. Menggunakan arsitektur modern dengan Next.js, integrasi API, serta sistem pembayaran online untuk layanan tertentu.',
      en: 'Web-based CMS for managing village activities, social aid distribution, and document requests. Built with modern architecture using Next.js, API integrations, and online payment systems.'
    },
    category: 'Goverment',
    image: '/desa-digital.png',
    techStack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Vercel', 'Supabase', 'Midtrans', 'React'],
    github: 'https://github.com/Aldistwn29/SIPADES-Nagrak-Utara',
    live: 'https://desa-digital-67jc-coral.vercel.app',
    featured: true,
  },
  {
    title: 'Moonton Movie',
    description: {
      id: 'Platform hiburan berbasis web untuk eksplorasi konten film dengan fitur premium. Mengimplementasikan REST API, autentikasi user, serta integrasi payment gateway untuk monetisasi.',
      en: 'Web-based entertainment platform for exploring movie content with premium features. Implements REST APIs, user authentication, and payment gateway integration for monetization.'
    },
    category: 'Entertaiment',
    image: '/Social Media Collaterals Set.png',
    techStack: ['PHP', 'Laravel', 'React', 'Inertia.js', 'MySQL', 'Midtrans', 'Tailwind CSS'],
    github: 'https://github.com/Aldistwn29/moonton',
    live: '#',
    featured: true,
  },
  {
    title: 'Tedja House Perumahan',
    description: {
      id: 'Platform pencarian properti dengan fitur simulasi dan pengajuan kredit. Menerapkan sistem filtering, integrasi pembayaran, serta pengelolaan data properti berbasis database relasional.',
      en: 'Property search platform with credit simulation and application features. Implements advanced filtering, payment integration, and relational database management for property data.'
    },
    category: 'Property',
    image: '/tedja-house.png',
    techStack: ['Laravel', 'Filament', 'MySQL', 'Tailwind CSS', 'Midtrans'],
    github: 'https://github.com/Aldistwn29/tedja-house',
    live: '#',
    featured: true,
  },
  {
    title: 'Booking Jasa Service',
    description: {
      id: 'Aplikasi marketplace jasa service rumahan yang menghubungkan pengguna dan penyedia layanan. Dibangun dengan RESTful API, sistem booking, dan manajemen transaksi dalam satu platform.',
      en: 'Home service marketplace that connects users with service providers. Built using RESTful APIs, booking systems, and integrated transaction management in a single platform.'
    },
    category: 'Service',
    image: '/shujia-projek-details.png',
    techStack: ['Laravel', 'Filament', 'MySQL', 'Tailwind CSS', 'React'],
    github: '#',
    live: '#',
    featured: true,
  },
]
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.3 },
  },
}

export default function Projects({ darkMode }: ProjectsProps) {

  const [lang, setLang] = useState<'id' | 'en'>('en')
  const [activeCategory, setActiveCategory] = useState<Category>('All')


  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory)

  return (
    <section
      id="projects"
      className={`py-28 transition-colors duration-300
        ${darkMode ? 'bg-surface' : 'bg-light-background'}`}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Language Toggle */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <motion.div
            className="text-center flex-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.25em] mb-3">
              My Work
            </p>
            <h2 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-text-primary' : 'text-light-text-primary'}`}>
              Featured <span className="text-primary">Projects</span>
            </h2>
          </motion.div>
        </div>

        {/* Language Toggle + Category Filter row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : darkMode
                    ? 'bg-surface text-text-secondary border border-border hover:border-primary hover:text-primary'
                    : 'bg-light-surface text-light-text-secondary border border-light-border hover:border-primary hover:text-primary'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Language Toggle */}
          <motion.div
            className={`flex items-center gap-1 p-1 rounded-lg border ${darkMode ? 'bg-surface border-border' : 'bg-light-surface border-light-border'}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Languages size={14} className={`mx-1 ${darkMode ? 'text-text-secondary' : 'text-light-text-secondary'}`} />
            {(['id', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors duration-200 ${
                  lang === l
                    ? 'bg-primary text-white'
                    : darkMode
                    ? 'text-text-secondary hover:text-text-primary'
                    : 'text-light-text-secondary hover:text-light-text-primary'
                }`}
              >
                {l === 'id' ? 'ID' : 'EN'}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Project Count */}
        <motion.p
          className={`text-center mb-8 text-sm 
            ${darkMode ? 'text-text-secondary' : 'text-light-text-secondary'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={activeCategory}>
          Showing <span className="text-primary font-semibold">{filteredProjects.length}</span> Project{filteredProjects.length > 1 ? 's' : ''}
          <> in <span className="text-accent font-semibold">{activeCategory}</span></>
        </motion.p>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                className={`group rounded-xl overflow-hidden border ${darkMode
                  ? 'bg-surface border-border'
                  : 'bg-light-surface border-light-border'
                  }`}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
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

                  {/* Category Badge */}
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wide rounded-full ${darkMode
                      ? 'bg-surface/90 text-text-secondary border border-border'
                      : 'bg-light-surface/90 text-light-text-secondary border border-light-border'
                      }`}
                  >
                    {project.category}
                  </span>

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
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
                    <motion.a
                      href={project.live}
                      className="flex items-center gap-2 bg-white/90 text-background px-5 py-2.5 rounded-full font-semibold text-sm"
                      whileHover={{ scale: 1.05 }}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      View Project
                      <ArrowUpRight size={16} />
                    </motion.a>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-7">
                  <h3
                    className={`text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-200 ${darkMode ? 'text-text-primary' : 'text-light-text-primary'
                      }`}
                  >
                    {project.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-5 ${darkMode ? 'text-neutral' : 'text-light-text-secondary'}`}>
                    {project.description[lang]}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors duration-200 ${darkMode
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
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 ${darkMode
                        ? 'bg-background text-text-primary border border-border hover:border-primary'
                        : 'bg-light-background text-light-text-primary border border-light-border hover:border-primary'
                        }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <GitCommit size={16} />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.live}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-primary hover:bg-primary-hover text-white transition-colors duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Eye size={16} />
                      Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}