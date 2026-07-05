import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#solution", label: "Solution" },
      { href: "/#technology", label: "AI Technology" },
      { href: "/#product", label: "Product" },
      { href: "/#roadmap", label: "Roadmap" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/#team", label: "Team" },
      { href: "/#market", label: "Market" },
      { href: "/#traction", label: "Traction" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-sm text-gray-400 mt-4 max-w-xs leading-relaxed">
              Every delivery, accounted for. AI route optimization and
              delivery-fraud detection for last-mile logistics fleets across
              African cities.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-bold uppercase tracking-wide text-white mb-4">
                {col.title}
              </div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; 2026 Dispatchly, Inc. All rights reserved.</p>
          <p>hello@dispatchly.ai &middot; Private beta &middot; Lagos &middot; Nairobi &middot; Cairo</p>
        </div>
      </div>
    </footer>
  );
}
