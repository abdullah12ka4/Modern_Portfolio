
'use client'

import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Loader2,
} from 'lucide-react'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { email, phone_number } from '@/Data/portfolioData'

type FormStatus = 'idle' | 'success' | 'error'

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')

  // Prevent duplicate submissions
  const submitting = useRef(false)

  // WhatsApp requires international digits only
  const whatsappNumber = phone_number.replace(/\D/g, '')

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    if (submitting.current) return

    const form = e.currentTarget
    const formData = new FormData(form)

    const name = String(formData.get('name') || '').trim()
    const senderEmail = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()

    // Basic frontend validation
    if (!name || !senderEmail || !message) {
      toast.error('Please complete all fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      toast.error('Please enter a valid email address.')
      return
    }

    if (message.length < 10) {
      toast.error('Your message must be at least 10 characters.')
      return
    }

    submitting.current = true
    setLoading(true)
    setStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          message,
          website: formData.get('website'),
        }),
      })

      const data = await response.json()

      // Only show success when the API confirms delivery
      if (!response.ok || data.success !== true) {
        throw new Error(
          data.message || 'Unable to send your message. Please try again.'
        )
      }

      setStatus('success')
      toast.success('Your message has been sent successfully!')
      form.reset()

    } catch (error) {
      setStatus('error')

      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'

      toast.error(errorMessage)

    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  return (
    <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">

      {/* Contact Information */}
      <motion.div
        className="relative flex flex-col gap-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl sm:p-8 lg:col-span-2"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <MessageCircle size={24} />
          </div>

          <h3 className="text-2xl font-bold">
            Let's Talk
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            Whether you have a project, a job opportunity,
            or just want to connect, feel free to reach out.
            I'm always open to meaningful conversations.
          </p>
        </div>

        {/* Contact Details */}
        <div className="flex flex-col gap-5">

          <Link
            href={`mailto:${email}`}
            className="group flex items-center gap-4 rounded-xl border border-white/10 p-4 transition hover:border-primary/50 hover:bg-primary/5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Mail size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-400">Email Me</p>
              <p className="break-all text-sm font-medium text-white">
                {email}
              </p>
            </div>

            <ArrowUpRight
              size={18}
              className="shrink-0 text-gray-500 transition group-hover:text-primary"
            />
          </Link>

          <Link
            href={`tel:${phone_number}`}
            className="group flex items-center gap-4 rounded-xl border border-white/10 p-4 transition hover:border-primary/50 hover:bg-primary/5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Phone size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-400">Call Me</p>
              <p className="text-sm font-medium text-white">
                {phone_number}
              </p>
            </div>

            <ArrowUpRight
              size={18}
              className="shrink-0 text-gray-500 transition group-hover:text-primary"
            />
          </Link>

        </div>

        {/* WhatsApp CTA */}
        <Link
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3.5 font-semibold text-white transition hover:bg-primary/80"
        >
          <MessageCircle size={20} />
          Chat on WhatsApp
          <ArrowUpRight size={17} />
        </Link>

      </motion.div>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl sm:p-8 lg:col-span-3"
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h3 className="text-xl font-bold">
            Send Me a Message
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Fill out the form below and I'll get back to you.
          </p>
        </div>

        {/* Name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-sm font-medium">
            Your Name
          </label>

          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            maxLength={100}
            required
            disabled={loading}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary disabled:opacity-50"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-sm font-medium">
            Your Email
          </label>

          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="example@email.com"
            autoComplete="email"
            maxLength={254}
            required
            disabled={loading}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary disabled:opacity-50"
          />
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-message" className="text-sm font-medium">
            Your Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your project or inquiry..."
            rows={5}
            minLength={10}
            maxLength={5000}
            required
            disabled={loading}
            className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-primary disabled:opacity-50"
          />
        </div>

        {/* Honeypot - Basic spam protection */}
        <div
          className="absolute h-px w-px overflow-hidden opacity-0"
          aria-hidden="true"
        >
          <label htmlFor="contact-website">
            Leave this field empty
          </label>

          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400"
          >
            <CheckCircle2 size={18} />
            Message sent successfully. Thank you for reaching out!
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
          >
            Unable to send your message. Please try again.
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-white transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send size={18} />
              Send Message
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-500">
          Your information will only be used to respond to your inquiry.
        </p>

      </motion.form>
    </div>
  )
}
