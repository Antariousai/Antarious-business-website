import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FreyaWidget } from "@/components/FreyaWidget";
import { FundingHero } from "@/components/funding/FundingHero";
import { FundingStats } from "@/components/funding/FundingStats";
import { FundingMarquee } from "@/components/funding/FundingMarquee";
import { FundingShowcase } from "@/components/funding/FundingShowcase";
import { BanksContrast } from "@/components/funding/BanksContrast";
import { FundingLoop } from "@/components/funding/FundingLoop";
import { FundingSolutions } from "@/components/funding/FundingSolutions";
import { ScorePillars } from "@/components/funding/ScorePillars";
import { FundingJourney } from "@/components/funding/FundingJourney";
import { FundingFaq } from "@/components/funding/FundingFaq";
import { FundingCta } from "@/components/funding/FundingCta";

export const metadata: Metadata = {
  title: "Antarious Finance — Collateral-free funding for growing businesses",
  description:
    "Prospective, collateral-free funding based on live business activity — not old credit history. Working capital, invoice financing, and growth capital via Antarious Finance.",
  openGraph: {
    title: "Antarious Finance — Collateral-free funding for growing businesses",
    description:
      "Traditional finance looks backward. Antarious Finance looks forward — funding based on where your business is going.",
    url: "https://www.antarious.com/funding",
    siteName: "Antarious AI",
    type: "website",
  },
};

export default function FundingPage() {
  return (
    <>
      <Navbar />
      <main>
        <FundingHero />
        <FundingStats />
        <FundingMarquee />
        <BanksContrast />
        <FundingLoop />
        <FundingShowcase />
        <FundingSolutions />
        <ScorePillars />
        <FundingJourney />
        <FundingFaq />
        <FundingCta />
      </main>
      <Footer />
      <FreyaWidget />
    </>
  );
}
