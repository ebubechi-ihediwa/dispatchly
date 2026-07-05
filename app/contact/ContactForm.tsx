"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

const roles = ["E-commerce merchant", "Fleet operator", "Dark store / quick-commerce", "Other"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="dispatch-card p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-400/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-7 h-7 text-emerald-400" />
        </div>
        <h3 className="text-xl font-black text-white mb-3">
          Thanks{name ? `, ${name}` : ""} — we&apos;ve got it.
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed max-w-sm mx-auto">
          Someone from the Dispatchly team will reach out within one business
          day to talk about beta access for your fleet.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="dispatch-card p-8 flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs font-bold uppercase tracking-wide text-steel">
            Full name
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-[#131313] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-accent"
            placeholder="Ada Lovelace"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-steel">
            Work email
          </label>
          <input
            id="email"
            type="email"
            required
            className="bg-[#131313] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-accent"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-xs font-bold uppercase tracking-wide text-steel">
            Company
          </label>
          <input
            id="company"
            required
            className="bg-[#131313] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-accent"
            placeholder="Your company"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="role" className="text-xs font-bold uppercase tracking-wide text-steel">
            I am a...
          </label>
          <select
            id="role"
            className="bg-[#131313] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
            defaultValue={roles[0]}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-bold uppercase tracking-wide text-steel">
          Tell us about your fleet
        </label>
        <textarea
          id="message"
          rows={4}
          className="bg-[#131313] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-accent resize-none"
          placeholder="City, approximate delivery volume, and what's prompting the search..."
        />
      </div>

      <button type="submit" className="dispatch-btn-primary px-8 py-4 self-start mt-2">
        <span>Request Beta Access</span>
        <ArrowRight className="w-4 h-4 skew-x-[8deg]" />
      </button>
    </form>
  );
}
