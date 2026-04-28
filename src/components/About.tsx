import type { Variants } from 'framer-motion'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, Code2, Database, Download, Globe, Languages, Layers, MapPin } from 'lucide-react'
import { useState } from 'react'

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

const internships = [
  {
    role: 'Fullstack Developer Intern',
    company: 'Kantor Desa Nagrak Utara',
    location: 'Sukabumi, Jawa Barat',
    period: 'Jan 2026 - Mar 2026',
    description: {
      id : [
        'Mengembangkan dan memelihara aplikasi tata kelola digital berbasis web menggunakan Laravel untuk meningkatkan efisiensi administrasi dan aksesibilitas layanan publik.',
        'Meningkatkan kinerja dan stabilitas sistem melalui debugging, pemantauan, dan optimasi sistem internal desa secara berkala.',
        'Merancang dan mengimplementasikan fitur-fitur baru untuk mengotomatisasi manajemen data dan proses pelaporan warga, mengurangi beban kerja administrasi manual.',
        'Berkolaborasi dengan pejabat desa untuk mengumpulkan persyaratan dan menerjemahkan tantangan administrasi di dunia nyata menjadi solusi digital yang praktis.',
      ],
      en : [
        'Developing and maintaining web-based digital governance applications using Laravel to improve administrative efficiency and public service accessibility.',
        'Enhancing system performance and stability through regular debugging, monitoring, and optimization of internal village systems.',
        'Designing and implementing new features to automate data management and citizen reporting processes, reducing manual administrative workload.',
        'Collaborating with village officials to gather requirements and translate real-world administrative challenges into practical digital solutions.'
      ]
    },
  },
  {
    role: 'Web Developer Intern',
    company: 'BPS Kota Sukabumi',
    location: 'Sukabumi, Jawa Barat',
    period: 'Agu 2025 - Des 2025',
    description: {
      id : [
        'Mengembangkan sistem konsultasi internal berbasis web end-to-end menggunakan Laravel, PHP, dan TailwindCSS untuk meningkatkan efisiensi operasional',
        'Menerapkan metodologi Rapid Application Development (RAD) untuk mempercepat pengiriman melalui pembuatan prototipe iteratif dan umpan balik pemangku kepentingan yang berkelanjutan.',
        'Mendigitalisasi alur kerja konsultasi manual, mengurangi beban kerja administratif dan meningkatkan transparansi proses serta visibilitas layanan',
        'Membangun fitur full-stack inti termasuk otentikasi berbasis peran, manajemen basis data, dan UI responsif, sambil memastikan keandalan sistem melalui pengujian dan dokumentasi.',
      ],
      en : [
        'Developed an end-to-end web-based internal consultation system using Laravel, PHP, and TailwindCSS to improve operational efficiency.',
        'Implemented Rapid Application Development (RAD) methodology to accelerate delivery through iterative prototyping and continuous stakeholder feedback.',
        'Digitized manual consultation workflows, reducing administrative workload and improving process transparency and service visibility',
        ' Built core full-stack features including role-based authentication, database management, and responsive UI, while ensuring system reliability through testing and documentation.'
      ]
    },
  },
  {
    role: 'Data Analisis Intern',
    company: 'Bank BJB KCP Cibadak',
    location: 'Cibadak , Sukabumi',
    period: 'Jan 2025 - Apr 2025',
    description: {
      id : [
        'Merancang dan melakukan eksperimen analitik multi-fase untuk mengidentifikasi pola potensi gagal bayar pinjaman menggunakan data perilaku dan keuangan pelanggan.',
        'Membangun dan mengevaluasi model pembelajaran tanpa pengawasan (K-Means & K-Medoids) di Python untuk mensegmentasi pelanggan berdasarkan profil risiko, mencapai Skor Siluet optimal 0,50 (K=3).',
        'Mengidentifikasi kelompok pelanggan berisiko tinggi menggunakan indikator perilaku dan keuangan, mendukung deteksi dini potensi piutang macet.',
        'Memberikan wawasan yang dapat ditindaklanjuti untuk meningkatkan penargetan pemasaran dan strategi mitigasi risiko, termasuk peluang penjualan silang untuk segmen berisiko rendah.',
        'Membangun alur kerja analitik ujung-ke-ujung yang terstruktur di Python Notebook untuk analisis yang terukur dan dapat diulang.'
      ],
      en : [
        'Designed and conducted multi-phase analytical experiments to identify patterns of potential loan default using customer behavioral and financial data.',
        'Built and evaluated unsupervised learning models (K-Means & K-Medoids) in Python to segment customers based on risk profiles, achieving an optimal Silhouette Score of 0.50 (K=3)',
        'Identified high-risk customer groups using behavioral and financial indicators, supporting early detection of potential bad debt',
        'Delivered actionable insights to improve marketing targeting and risk mitigation strategies, including cross-selling opportunities for low-risk segments.',
        'Built a structured end-to-end analytical workflow in Python Notebook for scalable and repeatable analysis.'
      ]
    },
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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
  const [lang, setLang] = useState<'id' | 'en'>('id')
  return (
    <section
      id="about"
      className={`py-28 transition-colors duration-300 ${
        darkMode ? 'bg-surface' : 'bg-light-surface'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Header ── */}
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
          <h2 className={`text-3xl md:text-4xl font-bold ${darkMode ? 'text-text-primary' : 'text-light-text-primary'}`}>
            About <span className="text-primary">Me</span>
          </h2>
        </motion.div>

        {/* ── Bio + Tech Stack ── */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className={`text-base leading-relaxed mb-6 ${darkMode ? 'text-neutral' : 'text-light-text-secondary'}`}>
              I&apos;m an Informatic Engineering student at Nusa Putra University, focusing my career as a Software Engineer with core expertise in building scalable web applications.
              I am passionate about transforming complex business requirements into efficient, functional systems through clean and maintainable code.
            </p>
            <p className={`text-base leading-relaxed mb-10 ${darkMode ? 'text-neutral' : 'text-light-text-secondary'}`}>
              With a strong foundation in both frontend and backend technologies, I specialize in building robust applications using modern frameworks and best practices.
              I&apos;m always eager to learn new technologies and take on challenging projects.
            </p>
            <motion.a
              href="https://drive.google.com/file/d/1w1k5iwTQsYcQmWDc5Vskm3PaLlFmpK8l/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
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
            <h3 className={`text-xl font-semibold mb-8 ${darkMode ? 'text-text-primary' : 'text-light-text-primary'}`}>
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
                    <p className={`text-sm font-semibold ${darkMode ? 'text-text-primary' : 'text-light-text-primary'}`}>
                      {tech.name}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* ── Pengalaman Magang ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          {/* Sub-header + toggle bahasa */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-accent text-xs font-semibold uppercase tracking-widest">
                  Experience
                </p>
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-text-primary' : 'text-light-text-primary'}`}>
                  Pengalaman <span className="text-primary">Magang</span>
                </h3>
              </div>
            </div>
            {/* divider line */}
            <div className={`flex-1 h-px ${darkMode ? 'bg-border' : 'bg-light-border'}`} />
            {/* Language toggle */}
            <div className={`flex items-center gap-1 p-1 rounded-lg border ${darkMode ? 'bg-surface border-border' : 'bg-light-surface border-light-border'}`}>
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
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* vertical line */}
            <div className={`absolute left-6 top-0 bottom-0 w-px ${darkMode ? 'bg-border' : 'bg-light-border'}`} />

            <div className="space-y-8">
              {internships.map((item, index) => (
                <motion.div
                  key={item.company}
                  className="relative pl-16"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* dot */}
                  <div className="absolute left-[18px] top-5 w-4 h-4 rounded-full bg-primary border-2 border-primary/30 shadow-glow" />

                  <motion.div
                    className={`p-6 rounded-xl border transition-colors duration-200 ${
                      darkMode
                        ? 'bg-background border-border hover:border-primary/50'
                        : 'bg-light-background border-light-border hover:border-primary/50'
                    }`}
                    whileHover={{
                      boxShadow: darkMode
                        ? '0 8px 30px rgba(0,0,0,0.3)'
                        : '0 8px 30px rgba(0,0,0,0.1)',
                    }}
                  >
                    {/* Role + period */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h4 className={`text-lg font-bold ${darkMode ? 'text-text-primary' : 'text-light-text-primary'}`}>
                          {item.role}
                        </h4>
                        <p className="text-primary font-semibold text-sm mt-0.5">
                          {item.company}
                        </p>
                      </div>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
                        darkMode
                          ? 'bg-primary/10 border-primary/30 text-primary'
                          : 'bg-primary/10 border-primary/30 text-primary'
                      }`}>
                        <Calendar size={11} />
                        {item.period}
                      </span>
                    </div>

                    {/* Location */}
                    <div className={`flex items-center gap-1.5 text-xs mb-4 ${darkMode ? 'text-text-secondary' : 'text-light-text-secondary'}`}>
                      <MapPin size={12} />
                      {item.location}
                    </div>

                    {/* Description bullets */}
                    <ul className="space-y-2">
                      {item.description[lang].map((point, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                            darkMode ? 'text-neutral' : 'text-light-text-secondary'
                          }`}
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
