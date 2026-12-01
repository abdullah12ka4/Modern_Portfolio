
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Typewriter from "typewriter-effect";
import { Github, Linkedin, ArrowUpRight, Download, Code2 } from "lucide-react";

export default function HeroSection() {
  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Redux Toolkit",
    "API Integration",
  ];

  const socials = [
    {
      icon: Github,
      href: "https://github.com/abdullah12ka4",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/abdullah-malik-769770309/",
      label: "LinkedIn",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-20 px-6 py-20 md:px-12 lg:px-20"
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
            <span className="text-muted-foreground">
              Frontend Developer
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building Modern
            <span className="block text-primary">
              Web Experiences
            </span>
          </h1>

          {/* Intro */}
          <p className="max-w-xl text-md leading-6 text-muted-foreground">
            Hi, I&apos;m Abdullah — a Frontend Developer specializing
            in React.js, Next.js and TypeScript. I build responsive,
            user-friendly web interfaces and multi-portal applications.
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
                href="/myResume.pdf"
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

            {/* Social Connections */}
            <div className="flex flex-wrap items-center gap-4">

              <span className="text-sm text-muted-foreground">
                Find me on
              </span>

              <div className="flex items-center gap-2.5">
                {socials.map((social) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-background/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      <Icon
                        size={18}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    </Link>
                  );
                })}
              </div>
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
              <img
                src="/profile.png"
                alt="Abdullah - Frontend Developer"
                className="mx-auto h-[280px] w-full object-contain object-bottom"
              />

              <div className="absolute bottom-4 left-4 rounded-xl border bg-background/80 px-4 py-3 backdrop-blur-md">
                <p className="font-semibold text-black">Abdullah</p>
                <p className="text-sm text-muted-foreground">
                  Frontend Developer
                </p>
              </div>
              <Link
                href="https://www.linkedin.com/in/abdullah-malik-769770309/"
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
                <span className="text-sm font-medium">
                  Tech Stack
                </span>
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
