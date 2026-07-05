import { Lock, ShieldCheck, EyeOff } from "lucide-react";

const points = [
  {
    icon: Lock,
    title: "Encrypted telemetry",
    body: "GPS location data is encrypted in transit and at rest, from the rider's device to our routing and fraud models.",
  },
  {
    icon: ShieldCheck,
    title: "Purpose-limited use",
    body: "Location data is used only for routing and fraud prevention — never sold to third parties or used for unrelated profiling.",
  },
  {
    icon: EyeOff,
    title: "Tracked only during delivery",
    body: "Riders are informed their location is tracked during active deliveries only, not before a shift starts or after it ends.",
  },
];

export default function TrustCompliance() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="dispatch-label mb-4">Trust & Data Handling</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
          Rider location data, handled responsibly
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Routing and fraud detection depend on GPS data — so we treat it with
          the same care we&apos;d want if it were ours.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {points.map(({ icon: Icon, title, body }) => (
          <div key={title} className="dispatch-card p-6">
            <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
              <Icon className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
