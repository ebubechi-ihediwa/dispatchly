import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Amara Nwachukwu",
    role: "Co-Founder & CEO",
    bio: "Operations-research and logistics engineer who spent five years building routing systems for regional freight networks before starting Dispatchly.",
    initials: "AN",
  },
  {
    name: "Daniel Otieno",
    role: "Co-Founder & CTO",
    bio: "Computer vision engineer previously building on-device verification models; leads Dispatchly's proof-of-delivery and fraud-detection models.",
    initials: "DO",
  },
  {
    name: "Farida El-Sayed",
    role: "Co-Founder & Head of Fleet Ops",
    bio: "Ran fleet operations for a Cairo quick-commerce operator, scaling a rider network across three cities before joining Dispatchly.",
    initials: "FE",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 dispatch-section-alt relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-3xl">
          <p className="dispatch-label mb-4">Team</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
            Built by people who&apos;ve run the fleet
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            We started Dispatchly because we&apos;d each seen the same
            problems from different seats — routing, vision, and the road.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((member) => (
            <div key={member.name} className="dispatch-card p-8">
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                <span className="text-lg font-black text-accent">{member.initials}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{member.name}</h3>
              <p className="text-xs uppercase tracking-wide text-accent font-bold mb-4">
                {member.role}
              </p>
              <p className="text-sm text-gray-400 leading-relaxed mb-5">{member.bio}</p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-steel hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
