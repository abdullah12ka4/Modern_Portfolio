import { email, navigation, phone_number, socials } from "@/Data/portfolioData";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-10 pb-2">
      <div className="max-w-7xl mx-auto px-6 md:flex md:justify-between md:items-start">
        {/* About Section */}
        <div className="mb-8 md:mb-0 md:w-1/3">
          <h2 className="text-2xl font-bold text-white mb-3">Abdullah Dev</h2>
          <p className="text-gray-400">
            Front-End Web Developer | Next.js & TypeScript Enthusiast | Crafting
            clean, modern, and responsive web experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-8 md:mb-0 md:w-1/3">
          <h3 className="text-xl font-semibold text-white mb-3">Quick Links</h3>
          <ul className="flex flex-col">
            {navigation.map((nav) => (
              <Link
                key={nav.title}
                href={nav.value}
                className="hover:underline"
              >
                {nav.title}
              </Link>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="md:w-1/3">
          <h3 className="text-xl font-semibold text-white mb-3">
            Get in Touch
          </h3>
          <p className="flex items-center gap-2 text-gray-400 mb-2">
            <Mail size={18} />{" "}
            <a
              href={`mailto:${email}`}
              className="hover:text-indigo-400 transition"
            >
              itsjackabdullah25@gmail.com
            </a>
          </p>
          <a
            href={`tel:${phone_number}`}
            className="flex items-center gap-2 text-gray-400 mb-4"
          >
            <Phone size={18} /> {phone_number}
          </a>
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

      {/* Bottom Copyright */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Abdullah Dev. All rights reserved.
      </div>
    </footer>
  );
}
