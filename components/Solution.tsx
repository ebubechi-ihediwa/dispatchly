import { Route, Camera, Radar } from "lucide-react";

const pillars = [
  {
    icon: Route,
    title: "Real-time route optimization",
    body: "Rider routes are recalculated continuously against live traffic and demand signals, so every stop is sequenced for the fastest possible run — not a fixed plan set at 6am.",
  },
  {
    icon: Camera,
    title: "Verified proof-of-delivery",
    body: "A computer vision model checks that the delivery photo actually shows the package in the recipient's hands — not a doorstep, not a GPS ping, not a photo of nothing.",
  },
  {
    icon: Radar,
    title: "Fraud & anomaly detection",
    body: "Every GPS and timestamp trace is screened for impossible travel speeds, repeated delivered-events at the same coordinates, and unexplained detours — flagged before they cost you.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="dispatch-label mb-4">The Solution</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
          One platform, from dispatch to doorstep
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Dispatchly sits between your order system and your riders — routing
          smarter, verifying every drop-off, and catching fraud in the data
          before it becomes a chargeback.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {pillars.map(({ icon: Icon, title, body }, i) => (
          <div key={title} className="dispatch-card p-8 relative overflow-hidden">
            <div className="absolute -top-4 -right-2 text-[80px] font-black text-white/5 leading-none select-none">
              0{i + 1}
            </div>
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6 relative z-10">
              <Icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3 relative z-10">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed relative z-10">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
