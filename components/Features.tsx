import {
  Route,
  Camera,
  AlertTriangle,
  Gauge,
  MapPin,
  Truck,
} from "lucide-react";

const features = [
  {
    icon: Route,
    title: "Dynamic route recalculation",
    body: "Routes update mid-run as traffic and demand shift, instead of locking riders into a plan set before the shift started.",
  },
  {
    icon: Camera,
    title: "CV-verified proof-of-delivery",
    body: "Every delivery photo is checked for one thing: is the package actually in the recipient's hands.",
  },
  {
    icon: AlertTriangle,
    title: "Real-time fraud alerts",
    body: "Suspicious patterns — impossible speeds, repeat-location deliveries, silent detours — are flagged the moment they're detected, not at month-end reconciliation.",
  },
  {
    icon: Gauge,
    title: "Live fleet dashboard",
    body: "Merchants and fleet operators see delivery status, rider location, and flagged events in one view, updated in real time.",
  },
  {
    icon: MapPin,
    title: "Geofenced delivery zones",
    body: "Delivery confirmation is cross-checked against the destination address, not just any nearby GPS coordinate.",
  },
  {
    icon: Truck,
    title: "Multi-fleet support",
    body: "Built for merchants running their own riders, third-party fleet operators, and dark-store or quick-commerce operations alike.",
  },
];

export default function Features() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="dispatch-label mb-4">Platform</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
          Built for the road, not the whiteboard
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Every feature exists because a fleet operator or merchant asked for
          it after losing money to a bad route or a fake delivery.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map(({ icon: Icon, title, body }) => (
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
