import type { Metadata } from "next";
import { Mail, Clock, MapPinned } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Dispatchly",
  description:
    "Request private beta access to Dispatchly's AI route-optimization and delivery-fraud-detection platform for last-mile fleets in Nigeria, Kenya, and Egypt.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request beta access"
        body="Tell us about your fleet and we'll show you Dispatchly routing and verifying real deliveries."
      />
      <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <ContactForm />
        </div>
        <div className="flex flex-col gap-5">
          <div className="dispatch-card p-6">
            <Mail className="w-5 h-5 text-accent mb-3" />
            <div className="text-sm font-bold text-white mb-1">Email us directly</div>
            <a href="mailto:hello@dispatchly.ai" className="text-sm text-gray-400 hover:text-accent">
              hello@dispatchly.ai
            </a>
          </div>
          <div className="dispatch-card p-6">
            <Clock className="w-5 h-5 text-accent mb-3" />
            <div className="text-sm font-bold text-white mb-1">Response time</div>
            <p className="text-sm text-gray-400">Within one business day, Lagos time (WAT).</p>
          </div>
          <div className="dispatch-card p-6">
            <MapPinned className="w-5 h-5 text-accent mb-3" />
            <div className="text-sm font-bold text-white mb-1">Launch markets</div>
            <p className="text-sm text-gray-400">Nigeria, Kenya, and Egypt.</p>
          </div>
        </div>
      </section>
    </>
  );
}
