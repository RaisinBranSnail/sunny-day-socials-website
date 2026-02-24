import Image from "next/image";
import Link from "next/link";
import { Mail, Instagram, Clock, CheckCircle } from "lucide-react";
import ContactPageForm from "./ContactPageForm";

export default function Contact() {
  return (
    <>
      {/* Hero - banner background */}
      <section className="relative h-[320px] md:h-[380px] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/website%20photos/pexels-photo-994605.jpeg"
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
            unoptimized
          />
        </div>
        <div className="absolute inset-0 bg-black/50" aria-hidden />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-32 relative z-10 text-center">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Ready to elevate your brand? Get in touch and let&apos;s start
            creating something amazing together.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left - Form */}
            <div>
              <h2
                className="text-3xl font-bold text-[#2c3e35] mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Get In Touch
              </h2>
              <p className="text-gray-text text-base leading-relaxed mb-8">
                Fill out the form below and we&apos;ll get back to you within
                24-48 hours.
              </p>
              <ContactPageForm />
            </div>

            {/* Right - Contact Info + Brand Card */}
            <div className="flex flex-col gap-10">
              <div>
                <h2
                  className="text-3xl font-bold text-[#2c3e35] mb-8"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 bg-mint rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail size={20} className="text-forest" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark-text mb-1 text-sm">
                        Email
                      </h3>
                      <a
                        href="mailto:sunnysocialmanagement@gmail.com"
                        className="text-forest hover:text-forest-dark transition-colors text-sm"
                      >
                        sunnysocialmanagement@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 bg-mint rounded-xl flex items-center justify-center flex-shrink-0">
                      <Instagram size={20} className="text-forest" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark-text mb-1 text-sm">
                        Instagram
                      </h3>
                      <a
                        href="https://instagram.com/sunnydaysocials"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-forest hover:text-forest-dark transition-colors text-sm"
                      >
                        @sunnydaysocials
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 bg-mint rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-forest" />
                    </div>
                    <div>
                      <h3 className="font-bold text-dark-text mb-1 text-sm">
                        Response Time
                      </h3>
                      <p className="text-gray-text text-sm">
                        We typically respond to inquiries within 24-48 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Branded CTA Card */}
              <div
                className="rounded-2xl p-8"
                style={{
                  background: "linear-gradient(135deg, #579078 0%, #6bb5ad 50%, #5ab4d4 100%)",
                }}
              >
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Let&apos;s Elevate Your Brand
                </h3>
                <p className="text-white/90 text-sm leading-relaxed mb-5">
                  We&apos;re passionate about helping businesses like yours
                  thrive in the digital landscape. Our team is ready to bring
                  authenticity and heart to your social media presence.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Professional content creation",
                    "Strategic social media management",
                    "Knowledgeable and friendly support",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white text-sm">
                      <CheckCircle size={16} className="text-white/80 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="https://instagram.com/sunnydaysocials"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm border border-white/40 text-white rounded-lg text-sm font-semibold hover:bg-white/30 transition-colors"
                >
                  <Instagram size={16} />
                  Check Out Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-forest font-semibold text-sm tracking-widest uppercase mb-3">
              FAQ
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#2c3e35] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-gray-text text-lg max-w-2xl mx-auto">
              Have questions about our services? Find answers to common
              questions below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "How soon can we start working together?",
                a: "Typically, we can begin within 1-2 weeks of finalizing your package details. We'll start with a kickoff call to understand your brand and goals.",
              },
              {
                q: "Can I customize a package to fit my needs?",
                a: "Absolutely! While we offer standard packages, we understand that every business has unique needs. Contact us to discuss your specific requirements, and we'll create a custom solution.",
              },
              {
                q: "How do you measure success?",
                a: "We track key metrics including engagement rate, follower growth, reach, and conversions. Our Growth and Signature packages include detailed analytics reports to track progress.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl p-7 bg-[#f5f0e8] border border-[#e8e0d0] hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold text-[#2c3e35] mb-3 text-lg">
                  {faq.q}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
