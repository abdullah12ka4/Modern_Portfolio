
'use client'

import { motion } from 'motion/react'
import ProjectCards from './ProjectCards'

export default function Projects() {
  return (
    <section
      id="projects"
      className="section scroll-mt-24 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl flex flex-col gap-12">

        {/* Section Heading */}
        <motion.div
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            My Work
          </span>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Featured <span className="text-primary">Projects.</span>
            </h2>
          </div>
        </motion.div>

        {/* Project Cards */}
        <ProjectCards />

      </div>
    </section>
  )
}
