
"use client";

import { fadeUp, highlights, skills } from "@/Data/portfolioData";
import { motion } from "motion/react";
import {
  ArrowUpRight,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="section relative scroll-mt-20 overflow-hidden px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-14">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Get to know me
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="text-primary">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Turning ideas into responsive, functional and meaningful
            digital experiences through modern frontend development.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Introduction */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <span className="text-sm font-medium text-primary">
                My Professional Journey
              </span>

              <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                Frontend Developer focused on
                <span className="text-primary">
                  {" "}building modern web applications.
                </span>
              </h3>
            </div>

            <div className="space-y-4 text-base leading-8 text-gray-400">
              <p>
                I'm a Frontend Developer with 1+ year of professional
                experience at SkilTrak, contributing to multi-portal
                web applications used across different user roles.
              </p>

              <p>
                My work involves developing responsive interfaces,
                creating reusable components, integrating REST APIs
                and managing application state using React.js,
                Next.js, TypeScript and Redux Toolkit.
              </p>

              <p>
                I enjoy solving frontend challenges, improving user
                experiences and writing maintainable code. I'm also
                expanding my full-stack development knowledge with
                NestJS, Prisma and PostgreSQL.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-all hover:opacity-90"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-600 px-6 py-3 font-semibold text-gray-200 transition-all hover:border-primary hover:text-primary"
              >
                Let's Connect
              </a>
            </div>
          </motion.div>

          {/* Experience Highlights */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.15 }}
            className="grid gap-4"
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="group flex gap-4 rounded-2xl border border-gray-700/70 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-white/[0.05]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h4 className="mb-2 font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="text-sm leading-6 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Technical Skills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-700/60 pt-9"
        >
          <div className="mb-6 text-center">
            <h3 className="text-xl font-bold text-white">
              Technologies I Work With
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Tools and technologies I use to build modern web experiences.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="rounded-full border border-gray-700 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
