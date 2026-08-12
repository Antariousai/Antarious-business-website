import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Hero } from "@/components/Hero";
import { DashboardPreview } from "@/components/DashboardPreview";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { FAQ, homeFaqs } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Funding } from "@/components/Funding";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata, faqPageJsonLd, SITE_NAME, SITE_TAGLINE } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      "Freya drafts your posts, customer replies, leads, and money follow-ups inside Antarious AI. You approve before anything goes out. Start free — built for small businesses.",
    path: "/",
    keywords: [
      "start free AI marketing",
      "AI social posts for small business",
      "AI customer replies",
      "Freya AI Manager",
    ],
  }),
  title: {
    absolute: `${SITE_NAME} — ${SITE_TAGLINE}`,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(homeFaqs)} />
      <Navbar />
      <main id="main-content" className="mobile-app-main">
        <Hero />
        <DashboardPreview />
        <FeatureShowcase />
        <Funding />
        <FAQ />
        <CTA />
      </main>
      <Footer className="max-md:pb-[calc(4.25rem+env(safe-area-inset-bottom,0px))]" />
      <ThemeToggle />
      <MobileBottomNav />
    </>
  );
}
