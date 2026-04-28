import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface NavbarProps {
  darkMode: boolean
  toggleDarkMode: () => void
}

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const NAVBAR_HEIGHT = 64

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Rule 4.2: passive scroll listener
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track active section via IntersectionObserver
  useEffect(() => {
    // wait for DOM to be fully rendered
    const timer = setTimeout(() => {
      const sections = navLinks
        .map(({ href }) => document.querySelector(href))
        .filter(Boolean) as Element[]

      if (sections.length === 0) return

      const observer = new IntersectionObserver(
        (entries) => {
          // pick the entry that is intersecting and closest to top
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

          if (visible.length > 0) {
            setActiveLink(`#${visible[0].target.id}`)
          }
        },
        { rootMargin: `-${NAVBAR_HEIGHT}px 0px -40% 0px`, threshold: 0 }
      )

      sections.forEach((s) => observer.observe(s))
      return () => observer.disconnect()
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  const scrollToSection = (href: string) => {
    setActiveLink(href)
    const target = document.querySelector(href)
    if (target) {
      const offsetY =
        target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT
      window.scrollTo({ top: offsetY, behavior: 'smooth' })
      window.history.replaceState(null, '', href)
    } else {
      // fallback: let browser handle it
      window.location.hash = href
    }
  }

  // Rule 5.8: named event handlers
  const handleDesktopNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    scrollToSection(href)
  }

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()
    scrollToSection(href)
    // close menu after scroll starts
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => setIsOpen(false), 160)
  }

  const handleMenuToggle = () => setIsOpen((prev) => !prev)

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? 'bg-surface/95 backdrop-blur-md shadow-lg'
            : 'bg-light-surface/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => handleDesktopNavClick(e, '#home')}
          className={`font-bold text-2xl tracking-tight transition-colors duration-200 ${
            darkMode
              ? 'text-text-primary hover:text-primary'
              : 'text-light-text-primary hover:text-primary'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          AS<span className="text-accent">.</span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => handleDesktopNavClick(e, link.href)}
              className={`relative text-sm font-medium transition-colors duration-200
                after:absolute after:bottom-[-4px] after:left-0 after:h-0.5
                after:bg-primary after:transition-all after:duration-300
                hover:after:w-full
                ${activeLink === link.href ? 'text-primary after:w-full' : 'after:w-0'}
                ${
                  darkMode
                    ? activeLink === link.href
                      ? ''
                      : 'text-text-secondary hover:text-text-primary'
                    : activeLink === link.href
                    ? ''
                    : 'text-light-text-secondary hover:text-light-text-primary'
                }`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              {link.label}
            </motion.a>
          ))}

          <motion.button
            onClick={toggleDarkMode}
            className={`p-2.5 rounded-lg transition-colors duration-200 ${
              darkMode
                ? 'text-text-secondary hover:text-primary hover:bg-surface-hover'
                : 'text-light-text-secondary hover:text-primary hover:bg-light-surface-hover'
            }`}
            aria-label="Toggle dark mode"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <motion.button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              darkMode
                ? 'text-text-secondary hover:text-primary'
                : 'text-light-text-secondary hover:text-primary'
            }`}
            aria-label="Toggle dark mode"
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          <motion.button
            onClick={handleMenuToggle}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              darkMode
                ? 'text-text-secondary hover:text-primary'
                : 'text-light-text-secondary hover:text-primary'
            }`}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`lg:hidden absolute top-16 left-0 right-0 ${
              darkMode
                ? 'bg-surface/95 backdrop-blur-md'
                : 'bg-light-surface/95 backdrop-blur-md'
            }`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="flex flex-col py-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                  className={`px-6 py-3 text-sm font-medium rounded-2xl mx-4 my-1 text-center
                    transition-colors duration-200 border
                    ${
                      activeLink === link.href
                        ? 'border-primary bg-primary/10 text-primary'
                        : darkMode
                        ? 'border-border bg-surface/80 text-text-secondary hover:border-primary hover:bg-primary/10 hover:text-primary'
                        : 'border-light-border bg-light-surface/80 text-light-text-secondary hover:border-primary hover:bg-primary/10 hover:text-primary'
                    }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
