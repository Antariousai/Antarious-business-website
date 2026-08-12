import type { Metadata } from "next";
import { createPageMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContentHero, RelatedLinks, SitePageShell } from "@/components/site/ContentPage";
import { ComprehensiveFaqClient } from "@/components/faq/ComprehensiveFaqClient";
import { faqSections } from "@/data/comprehensiveFaq";
import { APP_URL } from "@/data/demo";

export const metadata: Metadata = createPageMetadata({
  title: "Comprehensive FAQ",
  description:
    "Detailed FAQ on Freya, human approval, audit, roles, security, integrations, pricing, and Antarious AI for small businesses and GTM teams.",
  path: "/faq/comprehensive",
  keywords: ["Antarious FAQ", "Freya questions", "AI approval FAQ"],
});

const questionCount = faqSections.reduce((n, s) => n + s.items.length, 0);

const faqJsonLdItems = faqSections.flatMap((section) =>
  section.items.map((item) => ({ question: item.q, answer: item.a })),
);

export default function ComprehensiveFaqPage() {
  return (
    <SitePageShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Comprehensive FAQ", path: "/faq/comprehensive" },
          ]),
          faqPageJsonLd(faqJsonLdItems.slice(0, 60)),
        ]}
      />
      <ContentHero
        eyebrow="Comprehensive FAQ"
        title={
          <>
            Frequently asked{" "}
            <span className="text-gradient-cyan">questions</span>
          </>
        }
        description="Extremely detailed answers about Freya, approvals, audit, roles, security, integrations, pricing, ethics, and Antarious AI for small businesses and commercial GTM teams. Use search to jump straight to the answer."
        chips={["Searchable", "16 sections", "Freya", "Trust", "Business & GTM"]}
        stats={[
          { label: "Sections", value: "16" },
          { label: "Questions", value: String(questionCount) },
          { label: "Human approval", value: "100%" },
        ]}
      />

      <ComprehensiveFaqClient />

      <RelatedLinks
        links={[
          { label: "Help Centre", href: "/resources/help-center" },
          { label: "Documentation", href: "/resources/documentation" },
          { label: "Human Approval", href: "/trust/human-approval" },
          { label: "Get started free", href: APP_URL },
        ]}
      />
    </SitePageShell>
  );
}
