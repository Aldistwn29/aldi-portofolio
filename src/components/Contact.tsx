import type { Variants } from 'framer-motion'
import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, Code2, Mail, Send } from 'lucide-react'
import { useRef, useState } from 'react'

interface ContactProps {
  darkMode: boolean
}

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
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function Contact({ darkMode }: ContactProps) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const phoneNumber = '6281234567890'
    const encodedMessage = encodeURIComponent(
      `Hello, my name is ${name}. ${message}`
    )
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank')
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setName('')
      setMessage('')
    }, 500)
  }

  const socialLinks = [
    {
      icon: <Mail size={22} />,
      label: 'Email',
      href: 'mailto:aldi@example.com',
      text: 'aldi@example.com',
    },
    {
      icon: <Briefcase size={22} />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/aldisetiawan',
      text: 'linkedin.com/in/aldisetiawan',
    },
    {
      icon: <Code2 size={22} />,
      label: 'GitHub',
      href: 'https://github.com/aldisetiawan',
      text: 'github.com/aldisetiawan',
    },
  ]

  return (
    <section
      id="contact"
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
            Contact
          </p>
          <h2
            className={`text-3xl md:text-4xl font-bold mb-4 ${
              darkMode ? 'text-text-primary' : 'text-light-text-primary'
            }`}
          >
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p
            className={`text-base max-w-2xl mx-auto ${
              darkMode ? 'text-neutral' : 'text-light-text-secondary'
            }`}
          >
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="space-y-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-5 p-5 rounded-xl border transition-colors duration-200 ${
                    darkMode
                      ? 'bg-background border-border hover:border-primary'
                      : 'bg-light-background border-light-border hover:border-primary'
                  }`}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: darkMode
                      ? '0 8px 30px rgba(0, 0, 0, 0.3)'
                      : '0 8px 30px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <motion.span
                    className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary transition-colors duration-300"
                    whileHover={{ backgroundColor: '#9146FF', color: '#FFFFFF' }}
                  >
                    {link.icon}
                  </motion.span>
                  <div className="flex-1">
                    <p
                      className={`text-xs font-semibold uppercase tracking-wide mb-1 ${
                        darkMode
                          ? 'text-text-secondary'
                          : 'text-light-text-secondary'
                      }`}
                    >
                      {link.label}
                    </p>
                    <p
                      className={`text-sm font-medium ${
                        darkMode
                          ? 'text-text-primary'
                          : 'text-light-text-primary'
                      }`}
                    >
                      {link.text}
                    </p>
                  </div>
                  <motion.div
                    className={`${
                      darkMode ? 'text-neutral' : 'text-light-text-secondary'
                    }`}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight size={18} />
                  </motion.div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* WhatsApp Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className={`p-8 rounded-xl border ${
                darkMode
                  ? 'bg-background border-border'
                  : 'bg-light-background border-light-border'
              }`}
              whileHover={{
                boxShadow: darkMode
                  ? '0 8px 30px rgba(0, 0, 0, 0.3)'
                  : '0 8px 30px rgba(0, 0, 0, 0.1)',
              }}
            >
              <h3
                className={`text-lg font-semibold mb-6 ${
                  darkMode ? 'text-text-primary' : 'text-light-text-primary'
                }`}
              >
                Send me a message
              </h3>
              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  <label
                    htmlFor="name"
                    className={`block text-sm font-medium mb-2 ${
                      darkMode ? 'text-text-primary' : 'text-light-text-primary'
                    }`}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={`w-full px-4 py-3.5 rounded-lg border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
                      darkMode
                        ? 'bg-surface border-border text-text-primary placeholder:text-neutral'
                        : 'bg-light-surface border-light-border text-light-text-primary placeholder:text-light-text-secondary'
                    }`}
                    placeholder="Your name"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <label
                    htmlFor="message"
                    className={`block text-sm font-medium mb-2 ${
                      darkMode ? 'text-text-primary' : 'text-light-text-primary'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={5}
                    className={`w-full px-4 py-3.5 rounded-lg border text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none ${
                      darkMode
                        ? 'bg-surface border-border text-text-primary placeholder:text-neutral'
                        : 'bg-light-surface border-light-border text-light-text-primary placeholder:text-light-text-secondary'
                    }`}
                    placeholder="Your message"
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-6 py-4 rounded-lg font-semibold text-sm uppercase tracking-wide transition-colors duration-200"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(145, 70, 255, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  <Send size={18} />
                  Send via WhatsApp
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
