import { Rocket, Package, Camera } from "lucide-react";

const stats = [
  {
    icon: Rocket,
    value: "Private beta",
    label: "Currently onboarding a handful of pilot fleets in Lagos and Nairobi",
  },
  {
    icon: Package,
    value: "3,400+",
    label: "Deliveries routed and verified through the beta so far",
  },
  {
    icon: Camera,
    value: "Live",
    label: "Proof-of-delivery module is live and running on pilot traffic",
  },
];

export default function Traction() {
  return (
    <section id="traction" className="py-24 px-6 dispatch-section-alt relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="dispatch-label mb-4">Traction</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
            Early, honest, and moving
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            We&apos;re in private beta with a small number of pilot fleets.
            Here&apos;s where things stand today, not where we hope to be.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="dispatch-card p-8">
              <Icon className="w-6 h-6 text-accent mb-5" />
              <div className="dispatch-stat mb-3">{value}</div>
              <p className="text-sm text-gray-400 leading-relaxed">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
