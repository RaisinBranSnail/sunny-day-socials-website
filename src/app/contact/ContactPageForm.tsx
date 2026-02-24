"use client";

import { useState } from "react";

export default function ContactPageForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    instagram: "",
    package: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", instagram: "", package: "", message: "" });
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-white border border-[#d5cfc3] rounded-lg text-sm text-[#2c3e35] placeholder-[#8a9a90] focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5 text-[#2c3e35]">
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
          <label className="block text-sm font-semibold mb-1.5 text-[#2c3e35]">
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5 text-[#2c3e35]">
            Phone (Optional)
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Your phone number"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5 text-[#2c3e35]">
            Instagram (Optional)
          </label>
          <input
            type="text"
            value={formData.instagram}
            onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
            placeholder="@yourusername"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5 text-[#2c3e35]">
          Interested in Package
        </label>
        <select
          value={formData.package}
          onChange={(e) => setFormData({ ...formData, package: e.target.value })}
          className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%236b7c73%22%20d%3D%22M6%208L1%203h10z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_12px_center]`}
        >
          <option value="">Select a package (optional)</option>
          <option value="starter">Starter Package</option>
          <option value="growth">Growth Package</option>
          <option value="signature">Signature Package</option>
          <option value="custom">Custom Package</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5 text-[#2c3e35]">
          Message
        </label>
        <textarea
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your business and needs"
          rows={5}
          className={`${inputClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="px-8 py-3 bg-forest text-white rounded-lg font-bold hover:bg-forest-dark transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}
