import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import {
  archiveProjects,
  featuredProjects,
  spotlightProjects,
  type ProjectLink,
} from '../data/portfolio'

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold underline decoration-border underline-offset-8 transition-colors hover:decoration-foreground"
        >
          {link.label}
          <ArrowUpRight
            aria-hidden="true"
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      ))}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="work" className="section-pad bg-background">
      <div className="section-shell">
        <motion.div
          className="grid gap-6 border-b border-border pb-12 md:grid-cols-12 md:items-end"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <div className="md:col-span-8">
            <p className="eyebrow mb-6">Selected work</p>
            <h2 className="section-title max-w-3xl font-semibold">Products built around real workflows.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:col-span-4 md:justify-self-end md:text-base">
            A selection of full-stack products across financial operations, education, public
            services, and consumer platforms.
          </p>
        </motion.div>

        <div>
          {featuredProjects.map((project, index) => {
            const reverse = index % 2 === 1

            return (
              <motion.article
                key={project.title}
                className="grid gap-10 border-b border-border py-16 lg:grid-cols-12 lg:gap-12 lg:py-24"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden border border-border bg-card p-2 sm:p-3">
                    <div className="absolute left-5 top-5 z-10 rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">
                      Featured {project.index}
                    </div>
                    {project.image ? (
                      <div className="aspect-[16/10] overflow-hidden bg-secondary">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className="grid-surface flex aspect-[16/10] flex-col justify-between bg-secondary p-7 sm:p-10"
                        role="img"
                        aria-label="FinLedger product screenshot is coming soon"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          <span>Product preview</span>
                          <span>MVP</span>
                        </div>
                        <div>
                          <span className="block text-6xl font-semibold tracking-[-0.08em] sm:text-8xl">FIN.</span>
                          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
                            Original FinLedger dashboard screenshot will be placed here.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className={`flex flex-col lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {project.category}
                      </p>
                      <h3 className="mt-3 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                        {project.title}
                      </h3>
                    </div>
                    <span className="text-sm text-muted-foreground">{project.index}</span>
                  </div>

                  {(project.role || project.status) && (
                    <dl className="mt-7 grid grid-cols-2 border-y border-border py-4 text-sm">
                      {project.role ? (
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-muted-foreground">Role</dt>
                          <dd className="mt-1.5 font-medium">{project.role}</dd>
                        </div>
                      ) : null}
                      {project.status ? (
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-muted-foreground">Status</dt>
                          <dd className="mt-1.5 font-medium">{project.status}</dd>
                        </div>
                      ) : null}
                    </dl>
                  )}

                  <p className="mt-7 text-base leading-relaxed text-muted-foreground">{project.summary}</p>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.18em]">Problem</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-[0.18em]">Solution</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.solution}</p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em]">
                      Engineering highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
                    {project.stack.map((technology) => (
                      <li key={technology} className="rounded-md border border-border px-2.5 py-1.5 text-xs text-muted-foreground">
                        {technology}
                      </li>
                    ))}
                  </ul>

                  {project.scopeNote ? (
                    <p className="mt-7 border-l-2 border-primary pl-4 text-xs leading-relaxed text-muted-foreground">
                      <strong className="font-semibold text-foreground">Current scope.</strong>{' '}
                      {project.scopeNote}
                    </p>
                  ) : null}
                  {project.disclaimer ? (
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{project.disclaimer}</p>
                  ) : null}

                  <div className="mt-8 lg:mt-auto lg:pt-8">
                    <ProjectLinks links={project.links} />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="pt-20 lg:pt-28">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-5">Project spotlights</p>
              <h3 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">More selected builds</h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Focused systems for administration, entertainment, and property operations.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-3">
            {spotlightProjects.map((project, index) => (
              <motion.article
                key={project.title}
                className="group flex flex-col bg-background p-4 sm:p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={project.image}
                    alt={`${project.title} interface`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-1 pb-2 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    0{index + 3} / {project.category}
                  </p>
                  <h4 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">{project.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                    {project.stack.join(' · ')}
                  </p>
                  <div className="mt-7 pt-1">
                    <ProjectLinks links={project.links} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="pt-20 lg:pt-28">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-5">Archive</p>
              <h3 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Additional work</h3>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">{archiveProjects.length} projects</span>
          </div>

          <div className="border-t border-border">
            {archiveProjects.map((project, index) => {
              const content = (
                <>
                  <span className="text-xs text-muted-foreground">0{index + 6}</span>
                  <span>
                    <span className="block text-lg font-semibold tracking-[-0.025em] sm:text-xl">
                      {project.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{project.category}</span>
                  </span>
                  <span className="hidden text-sm text-muted-foreground md:block md:text-right">
                    {project.stack}
                  </span>
                  {project.href ? <ArrowUpRight aria-hidden="true" size={18} /> : <span aria-hidden="true" />}
                </>
              )

              const className =
                'focus-ring grid grid-cols-[2rem_1fr_auto] items-center gap-x-3 border-b border-border py-5 transition-colors hover:bg-secondary/60 md:grid-cols-[2rem_1fr_1.2fr_auto] md:px-3'

              return project.href ? (
                <a
                  key={project.title}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <div key={project.title} className={className}>
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
