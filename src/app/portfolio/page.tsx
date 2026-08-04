import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { CtaBand, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Nineteen productions by Sky Events — designer weddings, brand launches, live shows and salon interiors across Pakistan.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Nineteen rooms, built and struck."
        lede="Weddings, launches, concerts and interiors. Every set below was designed, rendered and delivered by the same team."
      />

      <section className="shell pb-3xl md:pb-4xl">
        <PortfolioGrid />
      </section>

      <CtaBand
        title="Want a room like one of these?"
        body="Reference the set that comes closest and the concept starts from there."
      />
    </>
  );
}
