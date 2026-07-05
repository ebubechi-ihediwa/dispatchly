import { Fuel, Clock, ShieldAlert, EyeOff } from "lucide-react";

const problems = [
  {
    icon: Fuel,
    title: "Inefficient routing",
    body: "Static routes ignore live traffic and demand shifts, burning fuel and rider hours across Lagos, Nairobi, and Cairo's most unpredictable corridors.",
  },
  {
    icon: Clock,
    title: "Late, unreliable ETAs",
    body: "Merchants and customers get promises, not proof — and every missed window erodes trust in the last mile.",
  },
  {
    icon: ShieldAlert,
    title: "Rider fraud",
    body: "Packages marked “delivered” that never arrive. Fake GPS pings. Proof-of-delivery that proves nothing.",
  },
  {
    icon: EyeOff,
    title: "Zero road visibility",
    body: "Merchants hand off a package and lose sight of it until a customer complains — no signal until it's too late.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="dispatch-label mb-4">The Problem</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
          Last-mile delivery is running blind
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          In fast-growing African cities, delivery fleets are scaling faster
          than the tools built to manage them. The result: wasted fuel,
          missed windows, and no way to tell a real delivery from a fake one.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {problems.map(({ icon: Icon, title, body }) => (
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
