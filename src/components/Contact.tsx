import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { socialLinks } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="bg-foreground py-20 text-background md:py-28 lg:py-36">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] opacity-60 before:h-px before:w-7 before:bg-current">
            Contact
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="section-title max-w-4xl font-semibold">
                Have a problem worth
                <span className="block text-primary">building for?</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed opacity-65 md:text-lg">
                I&apos;m open to discussing software engineering opportunities, product ideas, and
                thoughtful collaborations.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <a
                href="mailto:aldi60051@gmail.com"
                className="focus-ring inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-4 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Start with an email
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 grid border-t border-background/20 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {socialLinks.map((link) => {
            const external = !link.href.startsWith('mailto:')

            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="focus-ring group flex min-w-0 items-start justify-between gap-4 border-b border-background/20 py-5 sm:px-5 sm:first:pl-0 lg:border-r lg:last:border-r-0"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] opacity-50">
                    {link.label}
                  </span>
                  <span className="mt-2 block truncate text-sm font-medium">{link.value}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="shrink-0 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
