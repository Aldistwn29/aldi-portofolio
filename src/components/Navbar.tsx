import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface NavbarProps {
  darkMode: boolean
  toggleDarkMode: () => void
}

interface ThemeButtonProps extends NavbarProps {
  compact?: boolean
}

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function ThemeButton({ darkMode, toggleDarkMode, compact = false }: ThemeButtonProps) {
  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={`focus-ring inline-flex items-center justify-center border border-border bg-background transition-colors hover:bg-secondary ${
        compact ? 'size-10 rounded-lg' : 'size-11 rounded-xl'
      }`}
      aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {darkMode ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
    </button>
  )
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'work', 'experience', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]) setActiveLink(`#${visible[0].target.id}`)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isOpen
          ? 'border-border bg-background/90 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="section-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <a
          href="#home"
          onClick={closeMenu}
          className="focus-ring inline-flex items-center gap-2 rounded-md text-lg font-bold tracking-[-0.04em]"
          aria-label="Aldi Setiawan, back to home"
        >
          AS
          <span className="inline-block size-2.5 rounded-full bg-primary" aria-hidden="true" />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <div className="flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeLink === link.href ? 'location' : undefined}
                className={`focus-ring rounded-sm text-sm font-medium transition-colors ${
                  activeLink === link.href
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <span className="h-6 w-px bg-border" aria-hidden="true" />
          <ThemeButton darkMode={darkMode} toggleDarkMode={toggleDarkMode} compact />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeButton darkMode={darkMode} toggleDarkMode={toggleDarkMode} compact />
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="focus-ring inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            className="border-t border-border bg-background lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="section-shell flex min-h-[calc(100svh-5rem)] flex-col py-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={activeLink === link.href ? 'location' : undefined}
                  className="focus-ring flex items-center justify-between border-b border-border py-5 text-3xl font-semibold tracking-[-0.04em]"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  {link.label}
                  <span className="text-sm font-normal text-muted-foreground">0{index + 1}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
