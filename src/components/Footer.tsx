import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

interface FooterProps {
  darkMode: boolean
}

export default function Footer({ darkMode }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      className={`py-8 border-t transition-colors duration-300 ${
        darkMode
          ? 'bg-background border-border'
          : 'bg-light-background border-light-border'
      }`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            className={`text-sm ${
              darkMode ? 'text-text-secondary' : 'text-light-text-secondary'
            }`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            © {currentYear} Aldi Setiawan. All rights reserved.
          </motion.p>
          <motion.p
            className={`text-sm flex items-center gap-2 ${
              darkMode ? 'text-text-secondary' : 'text-light-text-secondary'
            }`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            Made with{' '}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
            >
              <Heart size={14} className="text-accent fill-accent" />
            </motion.span>{' '}
            using{' '}
            <span className="text-primary font-semibold">React + Vite</span>
          </motion.p>
        </div>
      </div>
    </motion.footer>
  )
}
