import { Camera, AlertTriangle, Gauge, MapPin, CheckCircle2 } from "lucide-react";

function LiveRouteMock() {
  return (
    <div className="dispatch-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold text-white">Live Route — Rider #0231</div>
        <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-accent font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> Live
        </span>
      </div>
      <div className="rounded-lg bg-[#131313] border border-white/5 p-3">
        <svg viewBox="0 0 320 160" className="w-full h-36" fill="none">
          {/* faint grid to suggest a map */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={`h${i}`} x1="0" y1={i * 40} x2="320" y2={i * 40} stroke="#252525" strokeWidth="1" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="160" stroke="#252525" strokeWidth="1" />
          ))}
          <path
            d="M20 130 C 80 60, 140 140, 190 80 S 280 40, 300 30"
            stroke="#3a3a3a"
            strokeWidth="3"
            strokeDasharray="1 8"
            strokeLinecap="round"
          />
          <circle r="7" fill="#ff5b1f">
            <animateMotion
              dur="5s"
              repeatCount="indefinite"
              path="M20 130 C 80 60, 140 140, 190 80 S 280 40, 300 30"
            />
          </circle>
          <circle cx="20" cy="130" r="5" fill="#ffffff" />
          <circle cx="300" cy="30" r="5" fill="none" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-4">
        {[
          { label: "ETA", value: "6 min" },
          { label: "Stops left", value: "3" },
          { label: "Reroutes", value: "2" },
        ].map((tile) => (
          <div key={tile.label} className="bg-white/5 rounded-lg p-3">
            <div className="text-base font-black text-white">{tile.value}</div>
            <div className="text-[10px] text-steel">{tile.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProofOfDeliveryMock() {
  return (
    <div className="dispatch-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold text-white">Proof-of-Delivery Check</div>
        <Camera className="w-4 h-4 text-accent" />
      </div>
      <div className="relative rounded-lg overflow-hidden border border-white/10 bg-gradient-to-br from-[#2a2420] via-[#211d1a] to-[#171514] h-36 flex items-center justify-center">
        {/* stylized figure representing recipient holding a package */}
        <svg viewBox="0 0 200 140" className="w-full h-full absolute inset-0">
          <rect width="200" height="140" fill="#1c1a18" />
          <circle cx="100" cy="45" r="18" fill="#4a3f38" />
          <rect x="76" y="63" width="48" height="55" rx="10" fill="#57493f" />
          <rect x="82" y="82" width="36" height="30" rx="4" fill="#c9772f" stroke="#ff5b1f" strokeWidth="1.5" />
        </svg>
        {/* bounding boxes */}
        <div className="absolute border-2 border-accent rounded-md" style={{ left: "38%", top: "55%", width: "24%", height: "26%" }}>
          <span className="absolute -top-5 left-0 text-[9px] font-bold text-accent bg-[#151515] px-1 rounded">
            package: 0.97
          </span>
        </div>
        <div className="absolute border-2 border-emerald-400 rounded-md" style={{ left: "32%", top: "45%", width: "38%", height: "42%" }}>
          <span className="absolute -bottom-5 left-0 text-[9px] font-bold text-emerald-400 bg-[#151515] px-1 rounded">
            hands: 0.94
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-5 bg-emerald-400/10 border border-emerald-400/20 rounded-lg px-3 py-2">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <div className="text-xs text-emerald-300 font-medium">
          Verified — package confirmed in recipient&apos;s hands
        </div>
      </div>
    </div>
  );
}

function FraudAlertMock() {
  return (
    <div className="dispatch-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold text-white">Fraud Alert</div>
        <AlertTriangle className="w-4 h-4 text-red-400" />
      </div>
      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
        <div className="flex items-start gap-3 mb-3">
          <Gauge className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-white">Impossible travel speed</div>
            <div className="text-xs text-gray-400">
              Rider #0417 logged 2 deliveries 340m apart in 11 seconds
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-gray-500 mb-3">
          <span>Ikeja, Lagos</span>
          <span>14:22:07 WAT</span>
        </div>
        <div className="h-px bg-red-500/20 mb-3" />
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-gray-500">Implied speed</span>
          <span className="text-red-400 font-bold">111 km/h &middot; flagged</span>
        </div>
      </div>
      <div className="mt-3 text-[11px] text-gray-500">
        Severity: <span className="text-red-400 font-bold">High</span> &middot; Delivery held for merchant review
      </div>
    </div>
  );
}

function FleetDashboardMock() {
  const rows = [
    { name: "Lagos Fleet A", delivered: "128", flagged: "1", ok: true },
    { name: "Nairobi Fleet B", delivered: "94", flagged: "0", ok: true },
    { name: "Cairo Fleet C", delivered: "76", flagged: "2", ok: false },
  ];

  return (
    <div className="dispatch-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-bold text-white">Merchant Fleet Dashboard</div>
        <MapPin className="w-4 h-4 text-accent" />
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Delivered Today", value: "298" },
          { label: "On-Time Rate", value: "94%" },
          { label: "Flagged", value: "3" },
        ].map((tile) => (
          <div key={tile.label} className="bg-white/5 rounded-lg p-3">
            <div className="text-base font-black text-white">{tile.value}</div>
            <div className="text-[10px] text-steel">{tile.label}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 text-xs"
          >
            <span className="text-gray-300">{row.name}</span>
            <span className="text-gray-500">{row.delivered} delivered</span>
            <span className={row.ok ? "text-emerald-400" : "text-red-400"}>
              {row.flagged} flagged
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductVisuals() {
  return (
    <section id="product" className="py-24 px-6 dispatch-section-alt relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="dispatch-label mb-4">Inside The Platform</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
            What Dispatchly looks like in the field
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            Previews below reflect the current product with representative
            sample data — not live rider or merchant records.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <LiveRouteMock />
          <ProofOfDeliveryMock />
          <FraudAlertMock />
          <FleetDashboardMock />
        </div>
      </div>
    </section>
  );
}
