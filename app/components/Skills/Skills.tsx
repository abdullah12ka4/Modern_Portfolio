
'use client'

import { motion } from 'motion/react'
import SkillCards from './SkillCards'

export default function Skills() {
  return (
    <section
      id="skills"
      className="section scroll-mt-20 px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12">

        {/* Section Heading */}
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            What I Offer
          </span>

          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Services & <span className="text-primary">Expertise</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
            I build responsive, user-friendly web applications
            with modern frontend technologies, focusing on
            performance, maintainability, and great user experiences.
          </p>
        </motion.div>

        {/* Service Cards */}
        <SkillCards />

      </div>
    </section>
  )
}
