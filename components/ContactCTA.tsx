import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto dispatch-card p-12 md:p-16 text-center relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-64 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent skew-y-[-10deg]" />
          <div className="absolute bottom-0 right-1/4 w-64 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent skew-y-[-10deg]" />
        </div>
        <p className="dispatch-label mb-6 justify-center">Private Beta</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
          Ready to see every delivery, accounted for?
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          We&apos;re onboarding a small number of merchants and fleet
          operators in Nigeria, Kenya, and Egypt. Tell us about your fleet and
          we&apos;ll get you set up.
        </p>
        <Link href="/contact" className="dispatch-btn-primary px-8 py-4 inline-flex">
          <span>Request Beta Access</span>
          <ArrowRight className="w-4 h-4 skew-x-[8deg]" />
        </Link>
      </div>
    </section>
  );
}
