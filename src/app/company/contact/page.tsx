import type { Metadata } from "next";
import { createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ContentCard,
  ContentHero,
  ContentSection,
  OnThisPage,
  RelatedLinks,
  SitePageShell,
} from "@/components/site/ContentPage";
import { APP_URL } from "@/data/demo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: "Contact Antarious AI sales, support, partnerships, and legal. Real humans for Freya and Antarious product questions.",
  path: "/company/contact",
  keywords: ["contact Antarious","Antarious support","sales Antarious AI"],
});

const navItems = [
  { id: "channels", label: "Contact channels" },
  { id: "demo", label: "Demo & start" },
  { id: "press", label: "Press" },
  { id: "security-report", label: "Security reporting" },
  { id: "explore", label: "Explore" },
];

const channels = [
  {
    title: "Sales & product",
    email: "sales@antarious.com",
    forWhat:
      "Platform walkthroughs, Freya demos, deployment scoping, commercial discussions, pricing, and product-level fit for marketing, sales, CRM, messaging, and money workflows.",
    include:
      "A brief description of your business, team size, current tool stack (CRM, social, invoicing), and what you are trying to accomplish with Freya. The more context you provide, the more useful our response will be.",
    response: "Within one business day",
  },
  {
    title: "Customer support",
    email: "support@antarious.com",
    forWhat:
      "Existing customers with technical issues, Freya workflow questions, configuration support, approval and role setup, integrations, and account-related queries.",
    include:
      "Your organisation name, account email, a clear description of the issue or question, and any screenshots or error messages. Mark critical outages clearly in the subject line.",
    response: "Within four business hours for critical issues; within one business day for standard requests",
  },
  {
    title: "Partnerships",
    email: "partnerships@antarious.com",
    forWhat:
      "Referral, implementation, and strategic partnerships; agency and RevOps collaborations; technology integrations; reseller arrangements; and co-marketing opportunities.",
    include:
      "Your organisation’s name, the partnership tier or model you are exploring, client base or GTM focus, and any existing relationships or integrations relevant to the discussion.",
    response: "Within two business days",
  },
  {
    title: "Security & compliance",
    email: "support@antarious.com",
    forWhat:
      "Security documentation requests, penetration test summaries, compliance questionnaires, data processing enquiries, and due diligence submissions for procurement or audit.",
    include:
      "For due diligence questionnaires, attach the questionnaire directly. For documentation requests, specify which documents are required and the purpose (procurement, audit, regulatory review).",
    response: "Five business days for documentation requests; one business day for active incident reports",
  },
  {
    title: "Legal & policy",
    email: "legal@antarious.com",
    forWhat:
      "Contractual matters, Data Processing Agreement requests, Terms of Service questions, regulatory enquiries, and policy-related communications.",
    include:
      "Your organisation’s full legal name, the nature of the enquiry, and any relevant reference numbers or existing agreement details.",
    response: "Three business days",
  },
  {
    title: "General enquiries",
    email: "hello@antarious.com",
    forWhat:
      "Anything that does not fit a specialised channel — company questions, introductions, media follow-ups, or routing help if you are unsure where to start.",
    include:
      "A short summary of what you need and the best email or phone for a reply. We will route you to Sales, Support, Partnerships, or Legal as appropriate.",
    response: "Within two business days",
  },
];

export default function ContactPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/company/contact" }])} />
      <ContentHero
        eyebrow="Company"
        title={
          <>
            Talk to the team behind{" "}
            <span className="text-gradient-cyan">Freya</span>
          </>
        }
        description="Antarious AI builds Freya — an AI Manager for Marketing, Sales, CRM, Messages, and Money. Whether you want a live walkthrough, partnership conversation, security pack, or day-to-day support, use the channel below that matches your need."
        chips={["Sales", "Support", "Partnerships", "Security", "Legal", "Press"]}
        stats={[
          { label: "Sales response", value: "1 business day" },
          { label: "Critical support", value: "4 business hours" },
          { label: "Security ack", value: "Within 24 hours" },
        ]}
      />

      <OnThisPage items={navItems} />

      <ContentSection
        id="channels"
        eyebrow="Section 01"
        title="Reach the right team"
        tone="white"
      >
        <p>
          Every message is read by a person on the Antarious team. Choose the channel that matches your
          intent so we can respond with the right context — product, commercial, technical, or legal —
          without bouncing you between inboxes.
        </p>
        <div className="mt-6 grid gap-4">
          {channels.map((channel) => (
            <ContentCard
              key={channel.title}
              title={channel.title}
              body={
                <>
                  <p>
                    <strong>For:</strong> {channel.forWhat}
                  </p>
                  <p className="mt-2">
                    <strong>Contact:</strong>{" "}
                    <a
                      href={`mailto:${channel.email}`}
                      className="font-semibold text-cyan-bright hover:underline"
                    >
                      {channel.email}
                    </a>
                  </p>
                  <p className="mt-2">
                    <strong>Response target:</strong> {channel.response}
                  </p>
                  <p className="mt-2">
                    <strong>What to include:</strong> {channel.include}
                  </p>
                </>
              }
            />
          ))}
        </div>
        <p className="mt-6">
          Existing customers also have access to the dedicated{" "}
          <a href="/resources/help-center" className="font-semibold text-cyan-bright hover:underline">
            Help Centre
          </a>{" "}
          and direct support through the Antarious platform at{" "}
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-bright hover:underline"
          >
            app.antarious.com
          </a>
          .
        </p>
      </ContentSection>

      <ContentSection id="demo" eyebrow="Section 02" title="See Freya in your operational environment">
        <p>
          The best way to understand what Antarious can do for your business is to see Freya operating in a
          context that reflects your own workflows — campaigns, inbox, pipeline, and money follow-ups —
          with human approval still on every customer-facing action.
        </p>
        <p>A product demonstration with the Antarious team typically covers:</p>
        <ul>
          <li>
            <strong>Freya in operation</strong> — a live walkthrough of how Freya monitors, surfaces,
            prepares, and presents actions for approval in an environment similar to yours
          </li>
          <li>
            <strong>Workflow configuration</strong> — which marketing, sales, CRM, messaging, and money
            flows are most relevant, and how approval and roles are set up for your team
          </li>
          <li>
            <strong>Integration mapping</strong> — how Antarious connects to your existing CRM, social
            channels, banking, and invoicing tools
          </li>
          <li>
            <strong>Governance and approval flows</strong> — how human approval and role-based control
            reflect your organisation&apos;s authority structures
          </li>
          <li>
            <strong>Deployment timeline</strong> — what onboarding looks like and how long a go-live takes
            from first conversation to day-to-day use
          </li>
        </ul>
        <p>
          Commercial evaluations move quickly. If you are evaluating Antarious for GTM or operations, we
          can typically move from initial contact to a tailored product demonstration within 48 hours.
        </p>
        <ul>
          <li>
            <strong>Platform walkthrough</strong> — Freya managing a GTM workflow similar to yours, from
            campaign strategy through replies, pipeline, and reporting
          </li>
          <li>
            <strong>Stack consolidation analysis</strong> — a review of your current tool stack and which
            Antarious capabilities replace or unify existing tools
          </li>
          <li>
            <strong>ROI scoping</strong> — a preliminary estimate of time savings, cost reduction, and
            output increases based on your current operational profile
          </li>
        </ul>
        <p>
          Ready to start? Open the product at{" "}
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-bright hover:underline"
          >
            {APP_URL}
          </a>{" "}
          or email{" "}
          <a href="mailto:sales@antarious.com" className="font-semibold text-cyan-bright hover:underline">
            sales@antarious.com
          </a>{" "}
          to book a guided demo.
        </p>
        <p>
          Exploring capital alongside product? See{" "}
          <a href="/funding" className="font-semibold text-cyan-bright hover:underline">
            Antarious Funding
          </a>
          . Building a practice around Freya? Visit{" "}
          <a href="/company/partnerships" className="font-semibold text-cyan-bright hover:underline">
            Partnerships
          </a>
          .
        </p>
      </ContentSection>

      <ContentSection id="press" eyebrow="Section 03" title="Media and press" tone="white">
        <p>
          For media enquiries, interview requests, and press-related communications, please contact:{" "}
          <a
            href="mailto:hello@antarious.com?subject=Press%20Enquiry"
            className="font-semibold text-cyan-bright hover:underline"
          >
            hello@antarious.com
          </a>{" "}
          (subject line: Press Enquiry).
        </p>
        <p>
          We aim to respond to press enquiries within one business day. Background documentation on Freya,
          use cases across marketing, sales, and finance, and company information is available on request.
        </p>
        <p>
          Please include your publication or outlet, deadline, and the angle you are covering so we can
          prepare accurate briefing materials.
        </p>
      </ContentSection>

      <ContentSection id="security-report" eyebrow="Section 04" title="Reporting a security issue">
        <h3>Responsible disclosure</h3>
        <p>
          If you have identified a potential security vulnerability in the Antarious platform, we ask that
          you report it to us privately before public disclosure.
        </p>
        <ul>
          <li>
            <strong>Report to:</strong>{" "}
            <a
              href="mailto:support@antarious.com?subject=Security%20Vulnerability%20Report"
              className="font-semibold text-cyan-bright hover:underline"
            >
              support@antarious.com
            </a>
          </li>
          <li>
            <strong>Subject line:</strong> Security Vulnerability Report
          </li>
          <li>
            <strong>Response:</strong> We acknowledge all responsible disclosure submissions within 24
            hours and provide a remediation timeline within five business days.
          </li>
        </ul>
        <p>
          Include steps to reproduce, affected surfaces (web app, API, integrations), and any proof-of-concept
          details you can share safely. Do not access or modify customer data beyond what is necessary to
          demonstrate the issue.
        </p>
        <p>
          We do not pursue legal action against researchers who identify and report vulnerabilities in good
          faith and in accordance with responsible disclosure principles.
        </p>
        <p>
          For broader security posture and trust architecture, see{" "}
          <a href="/trust/security" className="font-semibold text-cyan-bright hover:underline">
            Security
          </a>
          .
        </p>
      </ContentSection>

      <ContentSection id="explore" eyebrow="Section 05" title="Where else to go" tone="white">
        <p>
          Antarious AI operates across multiple geographies to serve business customers globally. For
          region-specific enquiries, include your country or region in your initial contact so we can route
          you correctly.
        </p>
        <ul>
          <li>
            <a href="/company/partnerships" className="font-semibold text-cyan-bright hover:underline">
              Partnership Programme
            </a>{" "}
            — referral, implementation, and strategic tiers for agencies and GTM firms
          </li>
          <li>
            <a href="/funding" className="font-semibold text-cyan-bright hover:underline">
              Funding
            </a>{" "}
            — capital pathways designed around real business operations
          </li>
          <li>
            <a href="/resources/help-center" className="font-semibold text-cyan-bright hover:underline">
              Help Centre
            </a>{" "}
            — guides and answers for customers already using Freya
          </li>
          <li>
            <a href="/faq/comprehensive" className="font-semibold text-cyan-bright hover:underline">
              FAQ
            </a>{" "}
            — common product and trust questions
          </li>
          <li>
            <a href="/company/legal" className="font-semibold text-cyan-bright hover:underline">
              Legal &amp; Policy
            </a>{" "}
            — Terms, Privacy, Cookies, DPA, and Acceptable Use
          </li>
        </ul>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Partnerships", href: "/company/partnerships" },
          { label: "Funding", href: "/funding" },
          { label: "Help Centre", href: "/resources/help-center" },
          { label: "Open Antarious AI", href: APP_URL },
        ]}
      />
    </SitePageShell>
  );
}
