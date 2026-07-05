import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Dispatchly — Every delivery, accounted for.",
  description:
    "Dispatchly is an AI route-optimization and delivery-fraud-detection platform for last-mile logistics fleets in African cities. Real-time routing, computer-vision proof-of-delivery, and fraud detection for merchants and fleet operators in Nigeria, Kenya, and Egypt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans antialiased bg-[#151515] text-[#f5f5f4]">
        <Header />
        <main className="pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
