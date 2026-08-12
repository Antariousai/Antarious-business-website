import type { Metadata } from "next";
import { createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContentHero, RelatedLinks, SitePageShell } from "@/components/site/ContentPage";
import { HelpCentreExperience } from "@/components/help/HelpCentreExperience";

export const metadata: Metadata = createPageMetadata({
  title: "Help Centre",
  description: "Find fixes for Freya and Antarious AI: approvals, Home, Posts, Messages, Customers, Money, trust, channels, and account — full step-by-step articles.",
  path: "/resources/help-center",
  keywords: ["Antarious help","Freya help centre","AI approval help"],
});

export default function HelpCenterPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Help Centre", path: "/resources/help-center" }])} />
      <ContentHero
        eyebrow="Help Centre · v3.0"
        title={
          <>
            A help centre that{" "}
            <span className="text-gradient-cyan">thinks with you</span>, not at you.
          </>
        }
        description="Tell us what you're working on. Three short questions narrow sixty-four articles down to the one that answers you — with steps, rollback notes, and where to look in Antarious AI."
        chips={["Diagnostic", "64 articles", "Eight rooms", "Freya · SMB"]}
        stats={[
          { label: "Articles", value: "64" },
          { label: "Rooms", value: "8" },
          { label: "Built for", value: "Freya & your business" },
        ]}
      />

      <section className="site-section bg-page pt-6 sm:pt-8">
        <div className="site-container">
          <div className="mx-auto max-w-5xl">
            <HelpCentreExperience />
          </div>
        </div>
      </section>

      <RelatedLinks
        links={[
          { label: "Documentation", href: "/resources/documentation" },
          { label: "Comprehensive FAQ", href: "/faq/comprehensive" },
          { label: "Human Approval", href: "/trust/human-approval" },
          { label: "Get started free", href: "https://app.antarious.com" },
        ]}
      />
    </SitePageShell>
  );
}
