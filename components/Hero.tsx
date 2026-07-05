import Link from "next/link";
import { ArrowRight, Camera, MapPin, ShieldCheck } from "lucide-react";

const heroCards = [
  { icon: MapPin, label: "Live Route Optimization", tag: "Live" },
  { icon: Camera, label: "CV Proof-of-Delivery", tag: "Live" },
  { icon: ShieldCheck, label: "Fraud Detection", tag: "Beta" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen dispatch-page-bg flex flex-col items-center justify-center pt-24 pb-28 overflow-hidden">
      {/* speed lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute top-[18%] -left-10 w-72 h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent skew-y-[-8deg]" />
        <div className="absolute top-[32%] -left-24 w-96 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-y-[-8deg]" />
        <div className="absolute bottom-[22%] -right-10 w-72 h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent skew-y-[-8deg]" />
        <div className="absolute bottom-[38%] -right-24 w-96 h-[2px] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-y-[-8deg]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="dispatch-pill mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Private Beta &middot; Lagos, Nairobi &amp; Cairo
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black leading-[1.05] text-white tracking-tight mb-8">
          Every delivery,
          <br />
          <span className="text-accent text-shadow-accent">accounted for.</span>
        </h1>
        <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          Dispatchly optimizes rider routes in real time, verifies every
          delivery with computer vision, and flags fraud before it costs you
          another package — built for last-mile fleets in African cities.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/contact" className="dispatch-btn-primary px-8 py-4">
            <span>Request Beta Access</span>
            <ArrowRight className="w-4 h-4 skew-x-[8deg]" />
          </Link>
          <a
            href="#solution"
            className="text-sm font-bold uppercase tracking-wide text-white hover:text-accent transition-colors border-b-2 border-white/20 hover:border-accent pb-1"
          >
            See how it works
          </a>
        </div>
      </div>

      {/* animated route visual */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 mt-16">
        <div className="dispatch-card p-6">
          <svg viewBox="0 0 600 120" className="w-full h-24" fill="none">
            <path
              d="M10 100 C 150 20, 250 110, 350 40 S 550 20, 590 60"
              stroke="#3a3a3a"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              id="route-path"
              d="M10 100 C 150 20, 250 110, 350 40 S 550 20, 590 60"
              stroke="#ff5b1f"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeOpacity="0.6"
            />
            <circle r="6" fill="#ff5b1f">
              <animateMotion
                dur="4s"
                repeatCount="indefinite"
                path="M10 100 C 150 20, 250 110, 350 40 S 550 20, 590 60"
              />
            </circle>
            <circle cx="10" cy="100" r="4" fill="#ffffff" />
            <circle cx="590" cy="60" r="4" fill="#ffffff" />
          </svg>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            {heroCards.map(({ icon: Icon, label, tag }) => (
              <div key={label} className="flex items-center gap-3 text-left">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{label}</div>
                  <div className="text-[10px] uppercase tracking-wider text-steel font-bold">
                    {tag}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
