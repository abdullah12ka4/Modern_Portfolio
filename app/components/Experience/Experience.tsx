
"use client";

import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { experiences, highlights } from "@/Data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b-4 border-gray-500 relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0D5468]/40 bg-[#0D5468]/10 px-4 py-2 text-sm font-medium text-cyan-300">
            <BriefcaseBusiness size={15} />
            My Journey
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            My professional journey, the projects I contribute to, and the
            technologies I use to build modern web applications.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-9"
        >
          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="relative">
            {experiences.map((experience, index) => (
              <div key={index}>
                {/* Company Header */}
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                      <BriefcaseBusiness
                        size={25}
                        className="text-cyan-300"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white sm:text-2xl">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-lg font-medium text-cyan-300">
                        {experience.company}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={15} />
                          {experience.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={15} />
                          {experience.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-300">
                    {experience.type}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-8 max-w-3xl text-sm leading-7 text-gray-400 sm:text-base">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <div className="mt-8">
                  <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gray-200">
                    Key Responsibilities
                  </h4>

                  <div className="space-y-4">
                    {experience.responsibilities.map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <p className="text-sm leading-6 text-gray-400">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-9">
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-200">
                    Technologies & Tools
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience Highlights */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.04]"
              >
                <Icon size={23} className="text-cyan-300" />
                <h4 className="mt-4 font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
