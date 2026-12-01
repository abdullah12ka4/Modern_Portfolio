
'use client'

import { motion } from 'motion/react'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'
import { projects } from '@/Data/portfolioData'

export default function ProjectCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -6 }}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-primary/50 hover:bg-primary/[0.06]"
        >
          {/* Top Section */}
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm font-medium tracking-widest text-primary">
              PROJECT {String(index + 1).padStart(2, '0')}
            </span>

            <ArrowUpRight
              size={20}
              className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
            />
          </div>

          {/* Project Details */}
          <div className="flex flex-1 flex-col gap-4">
            <h3 className="text-xl font-bold text-white transition-colors group-hover:text-primary">
              {project.title}
            </h3>

            <p className="text-sm leading-7 text-gray-400">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 h-px w-full bg-white/10" />

          {/* Project Links */}
          <div className="flex items-center gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-black transition-all hover:bg-primary/80"
            >
              <ExternalLink size={16} />
              Live Preview
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="flex items-center justify-center rounded-lg border border-white/15 p-2.5 text-gray-300 transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
            >
              <Github size={19} />
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
