import { Store, Truck, Boxes } from "lucide-react";

const segments = [
  {
    icon: Store,
    title: "E-commerce merchants",
    body: "Online sellers who need reliable delivery windows and proof that what they shipped actually arrived.",
  },
  {
    icon: Truck,
    title: "Delivery fleet operators",
    body: "Third-party logistics companies running fleets of riders across multiple merchants and cities.",
  },
  {
    icon: Boxes,
    title: "Dark stores & quick-commerce",
    body: "Rapid-delivery operations where route efficiency and delivery integrity directly hit unit economics.",
  },
];

const markets = ["Nigeria", "Kenya", "Egypt"];

export default function Market() {
  return (
    <section id="market" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <p className="dispatch-label mb-4">Market</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-white leading-tight tracking-tight">
            Built for Africa&apos;s fastest-growing delivery corridors
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-8">
            We launch where last-mile delivery volume is scaling the fastest
            and where the routing and fraud problems are the most acute.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            {markets.map((m) => (
              <span
                key={m}
                className="dispatch-pill"
              >
                {m}
              </span>
            ))}
          </div>
          <div className="dispatch-card p-6">
            <p className="text-xs uppercase tracking-wide font-bold text-steel mb-2">Revenue model</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Per-delivery SaaS pricing for route optimization and
              proof-of-delivery, plus a shared-savings model on fraud
              prevented — we succeed when fewer packages go missing.
            </p>
          </div>
        </div>

        <div className="grid gap-5">
          {segments.map(({ icon: Icon, title, body }) => (
            <div key={title} className="dispatch-card p-6 flex items-start gap-5">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white mb-1">{title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
