import { Route, ScanEye, Radar } from "lucide-react";

const models = [
  {
    icon: Route,
    title: "Route optimization engine",
    body: "Combines live traffic and demand prediction with classical operations-research techniques (constrained vehicle routing, dynamic re-sequencing) to recompute the fastest viable route as conditions change mid-run.",
    tags: ["Traffic prediction", "Demand forecasting", "Constrained VRP"],
  },
  {
    icon: ScanEye,
    title: "Proof-of-delivery vision model",
    body: "A computer vision model trained to verify a specific claim: the package is visibly in the recipient's hands. It rejects photos of empty doorsteps, motorcycle mirrors, or the sky — the most common ways fake proof gets submitted.",
    tags: ["Object detection", "Hand-object grounding", "On-device inference"],
  },
  {
    icon: Radar,
    title: "Fraud & anomaly detection",
    body: "Time-series models score every GPS and timestamp trace against rider history and route geometry, surfacing impossible travel speeds, repeated delivered-events at identical coordinates, and detours with no operational reason.",
    tags: ["Anomaly scoring", "GPS time-series", "Pattern clustering"],
  },
];

export default function AITechnology() {
  return (
    <section id="technology" className="py-24 px-6 dispatch-section-alt relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="dispatch-label mb-4">AI Technology</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
            Three models, one delivery
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Each model runs on a different signal — traffic, photos, GPS
            time-series — but they all feed the same goal: a delivery you can
            actually trust happened.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {models.map(({ icon: Icon, title, body, tags }) => (
            <div key={title} className="dispatch-card p-8">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">{body}</p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase tracking-wide font-bold text-steel border border-white/10 rounded px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 dispatch-card p-6">
          <p className="text-xs uppercase tracking-wide font-bold text-steel mb-2">Data sources</p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Live GPS telemetry from rider devices, delivery confirmation
            photos, historical route and traffic data, and merchant order
            data — all feeding the same routing, verification, and fraud
            models in real time.
          </p>
        </div>
      </div>
    </section>
  );
}
