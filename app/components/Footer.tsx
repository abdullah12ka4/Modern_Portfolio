
'use client'

import { motion } from 'motion/react'
import { email, navigation, phone_number, socials } from '@/Data/portfolioData'
import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07131B] text-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="#home" className="inline-block">
              <h2 className="text-2xl font-bold tracking-tight">
                Abdullah<span className="text-primary">Dev.</span>
              </h2>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Frontend Web Developer specializing in React.js, Next.js,
              and TypeScript. Building responsive, user-friendly,
              and modern web experiences.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon

                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                  >
                    <Icon
                      size={18}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </Link>
                )
              })}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-4">
              {navigation.map((nav) => (
                <li key={nav.title}>
                  <Link
                    href={nav.value}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-primary"
                  >
                    <span>{nav.title}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Get in Touch
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-400">
              Have a project in mind or looking for a frontend developer?
              Let's connect.
            </p>

            <div className="flex flex-col gap-5">

              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-primary"
              >
                <Mail size={18} className="text-primary" />
                <span className="break-all">{email}</span>
              </a>

              <a
                href={`tel:${phone_number}`}
                className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-primary"
              >
                <Phone size={18} className="text-primary" />
                <span>{phone_number}</span>
              </a>

            </div>
          </motion.div>

        </div>

        {/* Bottom Divider */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Abdullah Dev. All rights reserved.
          </p>

          <Link
            href="#home"
            className="text-xs text-gray-400 transition-colors hover:text-primary"
          >
            Back to top ↑
          </Link>

          <p className="text-xs text-gray-500">
            Designed & Built with care.
          </p>

        </div>

      </div>
    </footer>
  )
}
