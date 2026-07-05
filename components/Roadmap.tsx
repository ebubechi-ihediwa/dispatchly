import { Route, Camera, Radar, LayoutDashboard, Cpu, Globe2 } from "lucide-react";

const phases = [
  {
    icon: Route,
    phase: "Phase 1",
    title: "Route optimization",
    body: "Live traffic and demand-aware routing for pilot fleets.",
    status: "Live",
  },
  {
    icon: Camera,
    phase: "Phase 2",
    title: "Computer-vision proof-of-delivery",
    body: "CV verification that a package is actually in the recipient's hands.",
    status: "Live",
  },
  {
    icon: Radar,
    phase: "Phase 3",
    title: "Fraud & anomaly detection engine",
    body: "Real-time scoring of GPS and timestamp data for suspicious patterns.",
    status: "In progress",
  },
  {
    icon: LayoutDashboard,
    phase: "Phase 4",
    title: "Merchant visibility dashboard",
    body: "A single view for merchants to track fleet performance and flagged events.",
    status: "Next",
  },
  {
    icon: Cpu,
    phase: "Phase 5",
    title: "Dash-cam edge AI",
    body: "On-vehicle analytics via NVIDIA Jetson and DeepStream, run at the edge.",
    status: "Planned",
  },
  {
    icon: Globe2,
    phase: "Phase 6",
    title: "Regional expansion",
    body: "Extending beyond Nigeria, Kenya, and Egypt into new African delivery markets.",
    status: "Planned",
  },
];

const statusStyle: Record<string, string> = {
  Live: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  "In progress": "text-accent border-accent/30 bg-accent/10",
  Next: "text-steel border-white/20 bg-white/5",
  Planned: "text-steel border-white/10 bg-white/5",
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="dispatch-label mb-4">Roadmap</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
          Six phases to a fully verified last mile
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {phases.map(({ icon: Icon, phase, title, body, status }) => (
          <div key={phase} className="dispatch-card p-6 relative">
            <div className="flex items-center justify-between mb-5">
              <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <span
                className={`text-[10px] uppercase tracking-wide font-bold border rounded-full px-2.5 py-1 ${statusStyle[status]}`}
              >
                {status}
              </span>
            </div>
            <div className="text-[11px] uppercase tracking-wider text-steel font-bold mb-1">
              {phase}
            </div>
            <h3 className="text-base font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
