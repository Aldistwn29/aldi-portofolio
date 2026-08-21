import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

const expertise = ['Full-stack products', 'Secure data systems', 'Business workflows']

export default function Hero() {
  return (
    <section id="home" className="relative min-h-svh border-b border-border pt-20">
      <div className="grid-surface absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
      <div className="section-shell relative flex min-h-[calc(100svh-5rem)] flex-col justify-center py-16 md:py-20">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow mb-8">Software Engineer</p>
            <h1 className="display-text max-w-5xl font-semibold">
              Building useful
              <span className="block text-muted-foreground">digital systems.</span>
            </h1>
            <div className="mt-9 grid gap-8 md:grid-cols-[minmax(0,34rem)_auto] md:items-end">
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                I&apos;m Aldi Setiawan, a full-stack developer focused on turning complex business
                workflows into secure, maintainable, and practical web products.
              </p>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <a
                  href="#work"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  View selected work
                  <ArrowDownRight aria-hidden="true" size={17} />
                </a>
                <a
                  href="#contact"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  Get in touch
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-sm lg:col-span-4 lg:mx-0 lg:ml-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute -right-3 -top-3 size-24 bg-primary md:-right-5 md:-top-5" aria-hidden="true" />
            <figure className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
              <img
                src="/aldi-image.jpg"
                alt="Portrait of Aldi Setiawan"
                width="1066"
                height="1600"
                fetchPriority="high"
                className="h-full w-full object-cover object-center grayscale-[18%]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-background/90 px-4 py-3 text-xs font-medium backdrop-blur-md">
                <span>Aldi Setiawan</span>
                <span className="text-muted-foreground">Software Engineer</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        <motion.div
          className="mt-14 grid border-y border-border sm:grid-cols-3 lg:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {expertise.map((item, index) => (
            <div
              key={item}
              className="flex items-center gap-4 border-b border-border py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
            >
              <span className="text-xs text-muted-foreground">0{index + 1}</span>
              <span className="text-sm font-medium">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
