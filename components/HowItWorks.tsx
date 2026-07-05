import { PackageCheck, Route, Camera, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: PackageCheck,
    title: "Order comes in",
    body: "Merchant order data flows into Dispatchly the moment a delivery is created — no manual dispatch sheet.",
  },
  {
    icon: Route,
    title: "Route is optimized live",
    body: "The rider gets a sequence built from live traffic and demand data, recalculated continuously as conditions change.",
  },
  {
    icon: Camera,
    title: "Delivery is verified",
    body: "At drop-off, the rider captures a photo. Our vision model confirms the package is in the recipient's hands before the delivery is marked complete.",
  },
  {
    icon: ShieldCheck,
    title: "Fraud is flagged instantly",
    body: "GPS and timestamp data is screened in real time — anything suspicious surfaces as an alert, not a surprise at reconciliation.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 dispatch-section-alt relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="dispatch-label mb-4">How It Works</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
            From order to verified drop-off
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
          {steps.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="relative flex flex-col items-start">
              <div className="w-16 h-16 rounded-full bg-charcoal border-2 border-accent flex items-center justify-center mb-5 relative z-10">
                <Icon className="w-7 h-7 text-accent" />
              </div>
              <div className="text-xs font-black text-accent mb-2">STEP 0{i + 1}</div>
              <h3 className="text-base font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
