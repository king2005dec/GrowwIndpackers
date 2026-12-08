import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { CONTACT } from "@/lib/site-data";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Groww India Packers and Movers" },
      {
        name: "description",
        content:
          "Terms of Service for Groww India Packers and Movers — booking, pricing, transit insurance, cancellations, and liability.",
      },
    ],
  }),
  component: TermsOfServicePage,
});

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By booking a relocation, packing, storage, or vehicle transport service with Groww India Packers and Movers ('GrowwIndia'), you agree to these Terms of Service. Please read them carefully before confirming your move.",
  },
  {
    title: "2. Quotations & Locked-In Pricing",
    body: "Estimates are calculated based on the inventory, distance, floor/lift access, and service tier shared at the time of survey or booking. Once confirmed, your price is locked unless the actual inventory, pickup/drop address, or access conditions differ materially from what was declared.",
  },
  {
    title: "3. Booking, Rescheduling & Cancellations",
    body: "Bookings are confirmed upon receipt of the booking advance. You may reschedule your move free of charge up to 48 hours before the scheduled pickup slot, subject to crew availability. Cancellations made within 24 hours of pickup may incur a nominal crew-allocation fee.",
  },
  {
    title: "4. Packing, Prohibited Items & Customer Responsibilities",
    body: "Our crews use multi-layer packing materials for household and office goods. For safety and legal compliance, we do not transport hazardous materials, flammables, explosives, perishable food, illegal goods, cash, jewellery, or high-value personal documents. Customers are requested to carry valuables and personal documents with them.",
  },
  {
    title: "5. Society Permissions & Access",
    body: "Customers are responsible for obtaining any required housing society NOCs, gate passes, service-lift bookings, or parking permissions at both pickup and destination addresses, though our move manager will assist with standard documentation.",
  },
  {
    title: "6. Transit Insurance & Claims",
    body: "Optional comprehensive transit insurance is available for intercity and domestic moves. Any visible transit damage or missing-item claim must be noted on the delivery acknowledgement at the time of unloading and reported to our support team within 24 hours of delivery.",
  },
  {
    title: "7. Governing Law & Contact",
    body: `These terms are governed by the laws of India, with jurisdiction in Mumbai, Maharashtra. For questions regarding these terms, contact us at ${CONTACT.email} or ${CONTACT.phone}.`,
  },
];

function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-28 pb-20 sm:pt-32 sm:pb-24">
        <div className="section-shell max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-secondary"
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Groww India Packers and Movers
          </p>

          <div className="mt-10 space-y-8">
            {SECTIONS.map((s) => (
              <section key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-lg font-bold text-foreground">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
