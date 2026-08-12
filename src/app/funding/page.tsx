import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Footer } from "@/components/Footer";
import { FundingHero } from "@/components/funding/FundingHero";
import { FundingLoop } from "@/components/funding/FundingLoop";
import { BanksContrast } from "@/components/funding/BanksContrast";
import { FundingSolutions } from "@/components/funding/FundingSolutions";
import { ScorePillars } from "@/components/funding/ScorePillars";
import { FundingFaq, fundingFaqs } from "@/components/funding/FundingFaq";
import { FundingCta } from "@/components/funding/FundingCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, createPageMetadata, faqPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Antarious Finance — Collateral-free funding for growing businesses",
  description:
    "Prospective, collateral-free funding based on live business activity — not old credit history. Working capital, invoice financing, and growth capital via Antarious Finance.",
  path: "/funding",
  keywords: [
    "business funding",
    "collateral-free funding",
    "invoice financing",
    "Antarious Finance",
    "working capital for SMBs",
  ],
});

export default function FundingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Funding", path: "/funding" },
          ]),
          faqPageJsonLd(fundingFaqs),
        ]}
      />
      <Navbar />
      <main id="main-content" className="mobile-app-main mobile-app-funding">
        <FundingHero />
        <FundingLoop />
        <BanksContrast />
        <FundingSolutions />
        <ScorePillars />
        <FundingFaq />
        <FundingCta />
      </main>
      <Footer className="max-md:pb-[calc(4.25rem+env(safe-area-inset-bottom,0px))]" />
      <ThemeToggle />
      <MobileBottomNav />
    </>
  );
}
