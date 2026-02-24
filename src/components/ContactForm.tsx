"use client";

import { useState } from "react";

interface ContactFormProps {
  variant?: "hero" | "light" | "footer" | "onGradient";
  title?: string;
}

export default function ContactForm({
  variant = "light",
  title,
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const isWhiteText = variant === "hero" || variant === "onGradient";
  const titleClass = isWhiteText ? "text-white" : "text-dark";
  const labelClass =
    variant === "onGradient" || isWhiteText
      ? "text-white"
      : "text-dark-text";

  if (variant === "hero") {
    return (
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg">
        <h2
          className="text-2xl font-bold mb-4 text-white"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Let&apos;s Connect
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none text-white">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Your name"
              className="flex h-10 w-full rounded-md border border-white/30 bg-white/90 px-3 py-2 text-sm text-[#1a2e25] placeholder-[#8a9a90] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none text-white">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Your email"
              className="flex h-10 w-full rounded-md border border-white/30 bg-white/90 px-3 py-2 text-sm text-[#1a2e25] placeholder-[#8a9a90] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none text-white">
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Your message"
              className="flex w-full rounded-md border border-white/30 bg-white/90 px-3 py-2 text-sm text-[#1a2e25] placeholder-[#8a9a90] ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px] resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#5a9e8f] text-white hover:bg-[#4a8a7b] h-10 px-4 py-2"
          >
            Send Message
          </button>
        </form>
      </div>
    );
  }

  const inputClass =
    variant === "onGradient"
      ? "w-full px-4 py-2.5 bg-[#FDFCF8] border-0 rounded-lg text-sm text-[#1a2e25] placeholder-[#6b7c73] focus:outline-none focus:ring-2 focus:ring-white/50"
      : "w-full px-4 py-2.5 bg-white border border-cream-dark rounded-lg text-sm text-dark placeholder-gray-text focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest";
  const submitClass =
    variant === "onGradient"
      ? "w-full px-6 py-3 bg-[#4CAF50] text-white rounded-lg font-semibold shadow-md hover:bg-[#43a047] transition-colors"
      : "w-full px-6 py-3 bg-forest text-white rounded-lg font-bold hover:bg-forest-dark transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {title && (
        <h3
          className={`text-xl font-bold mb-4 ${titleClass}`}
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {title}
        </h3>
      )}
      <div>
        <label className={`block text-sm font-semibold mb-1.5 ${labelClass}`}>
          Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Your name"
          className={inputClass}
        />
      </div>
      <div>
        <label className={`block text-sm font-semibold mb-1.5 ${labelClass}`}>
          Email
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="Your email"
          className={inputClass}
        />
      </div>
      <div>
        <label className={`block text-sm font-semibold mb-1.5 ${labelClass}`}>
          Message
        </label>
        <textarea
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          placeholder={variant === "onGradient" ? "Your message" : "Tell us about your project..."}
          rows={4}
          className={`${inputClass} resize-none`}
        />
      </div>
      <button type="submit" className={submitClass}>
        Send Message
      </button>
    </form>
  );
}
