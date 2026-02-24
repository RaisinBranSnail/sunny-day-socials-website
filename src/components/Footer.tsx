"use client";

import Link from "next/link";
import { Sun, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-white">
      {/* Four columns + copyright */}
      <div className="bg-gradient-to-r from-[#59927c] to-[#95c4cc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sun size={22} className="text-white" />
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Sunny Day Socials
              </h3>
            </div>
            <p className="text-white/95 text-sm leading-relaxed mb-6">
              Creative Strategy for Soulful Brands — let&apos;s elevate your
              business today.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/sunnydaysocials"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="mailto:sunnysocialmanagement@gmail.com"
                className="text-white hover:opacity-80 transition-opacity"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/packages", label: "Packages" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/about", label: "About" },
                { href: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/95 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:sunnysocialmanagement@gmail.com"
                  className="text-white/95 hover:text-white transition-colors"
                >
                  sunnysocialmanagement@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/sunnydaysocials"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/95 hover:text-white transition-colors"
                >
                  @sunnydaysocials
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Get In Touch form */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Get In Touch</h4>
            <form className="space-y-3">
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2.5 bg-[#A9CFCA]/90 border-0 rounded-lg text-sm text-[#1a2e25] placeholder-[#4a5a52] focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2.5 bg-[#A9CFCA]/90 border-0 rounded-lg text-sm text-[#1a2e25] placeholder-[#4a5a52] focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <textarea
                placeholder="I am interested in your services. Please contact me!"
                defaultValue="I am interested in your services. Please contact me!"
                rows={3}
                className="w-full px-4 py-2.5 bg-[#A9CFCA]/90 border-0 rounded-lg text-sm text-[#1a2e25] placeholder-[#4a5a52] focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
              />
              <button
                type="submit"
                className="w-full px-4 py-2.5 bg-[#E9D5AB] text-[#2c2c2c] rounded-lg text-sm font-semibold hover:bg-[#e0c997] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center">
          <p className="text-white/90 text-sm">
            &copy; 2025 Sunny Day Socials. All rights reserved.
          </p>
        </div>
      </div>
      </div>
    </footer>
  );
}
