
'use client'

import { motion } from 'motion/react'
import {
  CheckCircle2,
} from 'lucide-react'
import { servicesExpertise } from '@/Data/portfolioData'


export default function SkillCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

      {servicesExpertise.map((skill, index) => {
        const Icon = skill.icon

        return (
          <motion.article
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            whileHover={{ y: -6 }}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-lg transition-colors duration-300 hover:border-primary/60 hover:bg-primary/[0.06]"
          >
            {/* Icon */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
              <Icon size={23} strokeWidth={1.8} />
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold leading-snug text-white">
              {skill.name}
            </h3>

            {/* Description */}
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {skill.description}
            </p>

            {/* Technologies */}
            <div className="mt-5 flex flex-wrap gap-2">
              {skill.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Divider */}
            <div className="my-5 h-px w-full bg-white/10" />

            {/* Deliverables */}
            <h4 className="mb-4 text-sm font-semibold text-white">
              What you'll get
            </h4>

            <ul className="flex flex-col gap-3">
              {skill.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-5 text-gray-400"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />

          </motion.article>
        )
      })}

    </div>
  )
}
