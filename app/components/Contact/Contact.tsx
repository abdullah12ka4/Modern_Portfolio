
'use client'

import { motion } from 'motion/react'
import ContactForm from './ContactForm'

export default function Contact() {
  return (
    <section
      id="contact"
      className="section scroll-mt-20 px-5 py-20 text-white sm:px-8 lg:px-12"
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
            Let's Connect
          </span>

          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            Get In <span className="text-primary">Touch</span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
            Have a project in mind or looking for a frontend developer?
            I'd love to hear from you. Let's discuss how we can work together.
          </p>
        </motion.div>

        {/* Contact Content */}
        <ContactForm />

      </div>
    </section>
  )
}
