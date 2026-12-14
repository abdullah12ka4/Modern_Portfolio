"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Typewriter from "typewriter-effect";
import { Linkedin, ArrowUpRight, Download, Code2 } from "lucide-react";
import { linkedin_link, skills } from "@/Data/portfolioData";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="section"
    >
      {/* Background Glow */}
      <div className="absolute -top-40 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start gap-3"
        >
          {/* Available Badge */}
          <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-muted-foreground">Frontend Developer</span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            Building Scalable
            <span className="block text-primary">
              Web Interfaces & Multi-Portal Applications
            </span>
          </h1>

          {/* Intro */}
          <p className="max-w-xl text-[11px] sm:text-md lg:text-lg leading-6 text-muted-foreground">
            Frontend Developer specializing in React.js, Next.js and TypeScript.
            Experienced in developing multi-portal applications, reusable
            components, API integrations and responsive user interfaces.
          </p>

          {/* Dynamic Skills */}
          <div className="flex flex-wrap items-center gap-2 text-base font-medium">
            <span className="text-muted-foreground">
              Currently working with
            </span>

            <span className="text-primary">
              <Typewriter
                options={{
                  strings: skills,
                  autoStart: true,
                  loop: true,
                  delay: 60,
                  deleteSpeed: 30,
                }}
              />
            </span>
          </div>

          {/* Professional CTA Section */}
          <div className="mt-8 flex flex-col gap-6">
            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Primary CTA */}
              <Link
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
              >
                <span>Let's Work Together</span>

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              {/* Resume CTA */}
              <Link
                href="/Abdullah.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-border/80 bg-background/60 px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-accent"
              >
                <Download
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
                <span>View Resume</span>
              </Link>
            </div>          
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Profile Container */}
          <div className="relative overflow-hidden rounded-3xl border bg-card p-4 shadow-2xl shadow-primary/10">
            {/* Card Header */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <span className="text-xs text-muted-foreground">
                developer.profile
              </span>
            </div>

            {/* Profile Image */}
            <div className="relative bg-transparent">
              <Image
                src="/profile.png"
                alt="Abdullah - Frontend Developer"
                className="mx-auto h-[280px] w-full object-contain object-bottom"
                width={280}
                height={280}
              />

              <div className="absolute bottom-4 left-4 rounded-xl border bg-background/80 px-4 py-3 backdrop-blur-md">
                <p className="font-semibold text-black">Abdullah</p>
                <p className="text-sm text-muted-foreground">
                  Frontend Developer
                </p>
              </div>
              <Link
                href={linkedin_link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="group absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-white/90 text-[#0A66C2] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A66C2] hover:text-white hover:shadow-[#0A66C2]/30"
              >
                <Linkedin
                  size={20}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </Link>
            </div>

            {/* Code Inspired Card */}
            <div className="mt-4 rounded-2xl border bg-background p-4">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Code2 size={18} />
                <span className="text-sm font-medium">Tech Stack</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border bg-muted px-3 py-1.5 text-xs font-medium transition text-black hover:border-primary hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Decorative Element */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-5 -top-5 rounded-2xl border bg-background p-4 shadow-lg"
          >
            <Code2 className="text-primary" size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
