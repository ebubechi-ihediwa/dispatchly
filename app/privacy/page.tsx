import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy — Dispatchly",
  description:
    "How Dispatchly collects, uses, and protects GPS telemetry, delivery confirmation photos, and merchant order data.",
};

const sections = [
  {
    title: "1. What data we collect",
    body: [
      "Live GPS telemetry from rider devices during active deliveries, including location, timestamp, and derived speed.",
      "Delivery confirmation photos captured at the point of drop-off, used to verify proof-of-delivery.",
      "Merchant order data, including delivery addresses, order identifiers, and delivery windows.",
      "Historical route and traffic data used to train and improve our routing and fraud-detection models.",
      "Standard account and contact information for merchant and fleet-operator administrators (name, work email, company).",
    ],
  },
  {
    title: "2. Why we collect it",
    body: [
      "To calculate and continuously optimize rider routes against live traffic and demand.",
      "To verify, using computer vision, that a delivered package is actually in the recipient's hands.",
      "To detect anomalies such as impossible travel speeds, repeated delivered-events at the same coordinates, and unexplained detours.",
      "To give merchants and fleet operators visibility into delivery status and flagged events.",
    ],
  },
  {
    title: "3. When rider location is tracked",
    body: [
      "Rider location is tracked only during active deliveries — from the start of an assigned route to its completion. Riders are informed of this at onboarding and location tracking does not run outside of active delivery windows.",
    ],
  },
  {
    title: "4. How we store and protect data",
    body: [
      "GPS telemetry is encrypted in transit (ingested via Amazon Kinesis) and at rest.",
      "Delivery confirmation photos are stored in access-controlled Amazon S3 buckets, separate from merchant account records.",
      "Access to telemetry, photo, and order data is restricted to the systems and personnel required to operate routing, verification, and fraud detection.",
      "Fraud-alerting and routing logic runs on AWS Lambda and Amazon SageMaker within access-controlled infrastructure.",
    ],
  },
  {
    title: "5. Data retention",
    body: [
      "GPS telemetry and delivery photos are retained for as long as needed to resolve delivery disputes, support fraud investigations, and improve model accuracy, after which they are deleted or anonymized on a rolling schedule.",
      "Merchant order data is retained for as long as a merchant's account is active and as required for billing and audit purposes.",
    ],
  },
  {
    title: "6. Data sharing",
    body: [
      "We do not sell rider location data, delivery photos, or merchant order data to third parties.",
      "Location and delivery data are used only for routing, proof-of-delivery verification, and fraud prevention — not for advertising, resale, or unrelated profiling.",
      "Delivery status and flagged-event data is shared with the merchant or fleet operator responsible for that delivery, as part of the core service.",
    ],
  },
  {
    title: "7. Rider rights",
    body: [
      "Riders may request information about what location and delivery-photo data has been collected about them through their fleet operator's Dispatchly administrator, or by contacting hello@dispatchly.ai directly.",
    ],
  },
  {
    title: "8. Regulatory alignment",
    body: [
      "Our data handling practices are designed to align with Nigeria's Data Protection Act (NDPA 2023), Kenya's Data Protection Act (2019), and Egypt's Personal Data Protection Law. As we expand, we will update this policy to reflect additional jurisdiction-specific requirements.",
    ],
  },
  {
    title: "9. Changes to this policy",
    body: [
      "We will update this page when our data practices change materially, and update the date below accordingly.",
    ],
  },
  {
    title: "10. Contact",
    body: ["Questions about this policy can be sent to hello@dispatchly.ai."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" body="Last updated: July 2026" />
      <section className="py-16 px-6 max-w-3xl mx-auto flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-lg font-bold text-white mb-4">{s.title}</h2>
            <ul className="flex flex-col gap-3">
              {s.body.map((line) => (
                <li key={line} className="text-sm text-gray-400 leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
