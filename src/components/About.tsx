import { motion } from 'framer-motion'
import { experiences, toolkit } from '../data/portfolio'

export default function About() {
  return (
    <>
      <section id="experience" className="section-pad border-y border-border bg-card">
        <div className="section-shell">
          <motion.div
            className="grid gap-7 lg:grid-cols-12 lg:items-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45 }}
          >
            <div className="lg:col-span-8">
              <p className="eyebrow mb-6">Experience</p>
              <h2 className="section-title max-w-3xl font-semibold">Learning by building for people.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:justify-self-end lg:text-base">
              Hands-on roles across public services, internal operations, and financial data
              analysis.
            </p>
          </motion.div>

          <div className="mt-14 border-t border-border lg:mt-20">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.company}
                className="grid gap-6 border-b border-border py-9 md:grid-cols-12 md:gap-8 lg:py-12"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="md:col-span-2">
                  <span className="text-sm text-muted-foreground">0{index + 1}</span>
                </div>
                <div className="md:col-span-4">
                  <p className="text-xl font-semibold tracking-[-0.03em]">{experience.role}</p>
                  <p className="mt-2 text-sm font-medium">{experience.company}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{experience.location}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {experience.period}
                  </p>
                </div>
                <ul className="space-y-3 md:col-span-6">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-pad bg-background">
        <div className="section-shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
            >
              <p className="eyebrow mb-6">About</p>
              <h2 className="section-title font-semibold">Engineering with context.</h2>
              <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                <p>
                  I&apos;m an Informatics Engineering student at Nusa Putra University, building my
                  career around full-stack software engineering and practical product development.
                </p>
                <p>
                  I enjoy understanding how a business actually works before translating its rules,
                  edge cases, and daily operations into software that is secure and maintainable.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-6 lg:pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <div className="flex items-center justify-between border-b border-border pb-5">
                <h3 className="text-xl font-semibold tracking-[-0.03em]">Toolkit</h3>
                <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Current focus</span>
              </div>
              <dl>
                {toolkit.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-3 border-b border-border py-6 sm:grid-cols-[8rem_1fr]"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {group.label}
                    </dt>
                    <dd className="flex flex-wrap gap-x-2 gap-y-1 text-sm leading-relaxed sm:text-base">
                      {group.values.map((value, index) => (
                        <span key={value}>
                          {value}
                          {index < group.values.length - 1 ? (
                            <span className="ml-2 text-muted-foreground" aria-hidden="true">/</span>
                          ) : null}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
