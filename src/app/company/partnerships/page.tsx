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
  StageList,
} from "@/components/site/ContentPage";

export const metadata: Metadata = createPageMetadata({
  title: "Partnerships",
  description: "Partner with Antarious AI — agencies, integrators, and commercial collaborators helping businesses run Freya for Marketing, Sales, and Finance.",
  path: "/company/partnerships",
  keywords: ["Antarious partners","agency partnership","AI reseller"],
});

const navItems = [
  { id: "why", label: "Why partner" },
  { id: "tiers", label: "Partner tiers" },
  { id: "focus", label: "Who we seek" },
  { id: "certification", label: "Certification" },
  { id: "process", label: "Process" },
  { id: "resources", label: "Resources" },
  { id: "faq", label: "FAQ" },
  { id: "cta", label: "Get started" },
];

const whyPartner = [
  {
    title: "A differentiated platform to take to market",
    body: "Antarious is not a commodity AI tool. It is an agentic AI operating system with deep configuration for enterprise and growth-business environments — Freya running marketing, sales, CRM, messaging, and money workflows under human approval. Partners can offer something genuinely distinctive to clients who want operational AI beyond chatbots and copilots.",
  },
  {
    title: "Revenue from a high-value, long-tenure product",
    body: "Antarious deployments are long-term engagements. Once deployed, organisations build operational infrastructure around Freya. Churn is structurally low. Partner revenue is recurring and stable.",
  },
  {
    title: "Implementation and consulting revenue",
    body: "Every Antarious deployment requires configuration, integration, and training services. Partners with implementation expertise can build a services practice around Antarious that generates revenue independent of — and often significantly exceeding — reseller margin alone.",
  },
  {
    title: "Technical enablement and certification",
    body: "Partners receive full technical training, platform access for development and demonstration purposes, and Antarious certification that validates their implementation expertise to prospective clients.",
  },
  {
    title: "Co-marketing and pipeline support",
    body: "Antarious works with partners on joint go-to-market activity, including co-branded materials, joint webinars and events, and referral pipeline sharing.",
  },
  {
    title: "Dedicated partner support",
    body: "Partners have access to a dedicated partner success team — not the general support queue. Technical questions, commercial queries, and deployment challenges are handled with the speed and depth that partnership requires.",
  },
];

const tiers = [
  {
    name: "Tier 1 — Referral Partner",
    forWho:
      "Consultants, advisors, GTM specialists, and organisations who can identify and introduce Antarious to prospective business customers but who do not deliver implementations directly.",
    commitment: [
      "Completion of Antarious platform orientation training",
      "Signed Referral Partner Agreement",
    ],
    benefits: [
      "Referral commission on successful deployments originating from your introduction (terms specified in partner agreement)",
      "Access to partner portal with sales collateral, pitch decks, and product documentation",
      "Antarious sales support on any introduced opportunity — we do the selling, you make the introduction",
      "Recognition as an Antarious Referral Partner",
    ],
    suited:
      "Strategy consultants, technology advisors, marketing and RevOps advisors, and professional services firms without an implementation practice in this area.",
  },
  {
    name: "Tier 2 — Implementation Partner",
    forWho:
      "Consultancies, systems integrators, marketing agencies, and technology firms that deliver implementation services directly to clients and want to build a practice around Antarious deployments.",
    commitment: [
      "Completion of Antarious Implementation Certification (technical training programme — see Certification)",
      "Minimum of one certified Antarious Implementation Specialist on staff",
      "Signed Implementation Partner Agreement",
      "Annual co-marketing activity commitment",
    ],
    benefits: [
      "Implementation Partner margin on all deployments delivered (terms specified in partner agreement)",
      "Referral commission on introductions where Antarious delivers the implementation",
      "Full access to technical documentation, integration guides, and deployment playbooks",
      "Partner portal access with full sales and technical collateral",
      "Priority access to the Antarious partner support team",
      "Joint pipeline reviews with the Antarious partner success team",
      "Inclusion in the Antarious Partner Directory (customer-facing)",
      "Co-marketing opportunities including joint case studies, webinars, and events",
      "Antarious Implementation Partner badge and certification marks",
    ],
    suited:
      "Digital transformation consultancies, management consultancies with technology delivery capability, marketing and RevOps agencies, finance-ops specialists, and IT services firms serving SMB and enterprise GTM teams.",
  },
  {
    name: "Tier 3 — Strategic Partner",
    forWho:
      "Organisations with deep enterprise or GTM reach, significant implementation capacity, and the appetite to build Antarious as a flagship practice — either within a specific vertical or geography.",
    commitment: [
      "Completion of Antarious Implementation Certification across a team of designated specialists",
      "Minimum of three certified Antarious Implementation Specialists on staff",
      "Annual deployment volume commitment (discussed during partner engagement)",
      "Signed Strategic Partner Agreement",
      "Joint go-to-market plan agreed annually",
    ],
    benefits: [
      "All Implementation Partner benefits",
      "Enhanced commercial terms (discussed during strategic partner engagement)",
      "Dedicated Antarious partner success manager — a named individual assigned to your partnership",
      "Input into Antarious product roadmap through quarterly strategic partner reviews",
      "Early access to new platform features and agent configurations for development and demonstration",
      "Co-development opportunities for industry-specific configurations and integrations",
      "Priority inclusion in enterprise procurement responses where a partner is required",
      "Executive-level relationship with Antarious leadership",
      "Joint PR and thought leadership opportunities",
    ],
    suited:
      "Large consultancies and systems integrators serving enterprise at scale, regional technology leaders with strong commercial relationships, and agencies building a flagship AI operations practice for growth businesses.",
  },
];

const focusAreas = [
  {
    title: "Marketing agencies",
    body: "Agencies that already run campaigns, content, and social for clients — and want Freya to draft, schedule, and measure work under client approval instead of bolting on another disconnected AI tool.",
  },
  {
    title: "RevOps & sales operations",
    body: "Partners with CRM, pipeline, and revenue-operations expertise who can configure Freya around lead capture, qualification, follow-up, and deal hygiene for GTM teams.",
  },
  {
    title: "Finance operations",
    body: "Firms that help businesses with invoicing, collections, cash visibility, and bookkeeping workflows — and can map Money in Antarious to real client finance processes.",
  },
  {
    title: "Integrations & systems",
    body: "Technology partners who connect Antarious to CRMs, marketing automation, messaging channels, banking, and accounting stacks — and can deliver durable integration work as part of implementation.",
  },
];

const faqs = [
  {
    q: "We are a small consultancy. Is there a minimum size requirement to become a partner?",
    a: "No. The Referral Partner tier is designed for organisations of any size — including individual consultants. Implementation Partner certification requires a minimum of one certified specialist, which is achievable for small teams.",
  },
  {
    q: "Can we operate as both a referral and implementation partner?",
    a: "Yes. Implementation Partners can also earn referral commission on opportunities they introduce but where Antarious delivers the implementation. The commercial arrangements are clearly documented in the partner agreement.",
  },
  {
    q: "How long does the certification process take?",
    a: "The full certification curriculum takes approximately 20 hours of structured learning, which most participants complete over two to three weeks alongside other work. Lab sessions are scheduled to accommodate partner time zones.",
  },
  {
    q: "Do you have an exclusivity model for specific geographies or sectors?",
    a: "We do not operate blanket exclusivity arrangements. For Strategic Partners with significant geographic or market reach, exclusivity within defined parameters can be discussed during the strategic partnership engagement.",
  },
  {
    q: "Can we demo Antarious to a prospective client before we are fully certified?",
    a: "Yes. Referral and Implementation Partners can request Antarious to run a joint demonstration for a prospective client before certification is complete. Once certified, partners run demonstrations independently.",
  },
  {
    q: "What happens if we introduce a client who then decides to procure directly from Antarious?",
    a: "Deal registration protects partners. Once you have registered an opportunity, referral commission applies to any resulting deployment regardless of the commercial route the client takes.",
  },
];

export default function PartnershipsPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partnerships", path: "/company/partnerships" }])} />
      <ContentHero
        eyebrow="Company"
        title="Partner with Antarious"
        description="Antarious sits in a category that does not yet exist at scale — the agentic AI operating system for complex businesses. Partners who build Freya expertise early get first-mover advantage, recurring revenue, and a practice that goes far beyond chatbots and copilots."
        chips={["Referral", "Implementation", "Strategic", "Certification", "Co-marketing"]}
        stats={[
          { label: "Tiers", value: "Three models" },
          { label: "Certification", value: "~20 hours" },
          { label: "Partner contact", value: "partnerships@" },
        ]}
      />

      <OnThisPage items={navItems} />

      <ContentSection id="why" eyebrow="Section 01" title="Why partner with Antarious" tone="white">
        <p>
          Partners who work with Antarious benefit from a differentiated platform, recurring commercial
          upside, implementation services revenue, enablement, co-marketing, and dedicated support —
          framed entirely around business and GTM customers.
        </p>
        <div className="mt-6 grid gap-4">
          {whyPartner.map((item) => (
            <ContentCard key={item.title} title={item.title} body={<p>{item.body}</p>} />
          ))}
        </div>
      </ContentSection>

      <ContentSection id="tiers" eyebrow="Section 02" title="Three partnership models, one programme">
        <p>
          Antarious operates a structured three-tier partnership programme. Each tier reflects a different
          level of investment, capability, and commercial commitment — with corresponding benefits.
        </p>
        <div className="mt-6 space-y-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-2xl border border-black/8 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03] sm:p-6"
            >
              <h3 className="text-base font-bold text-ink sm:text-lg">{tier.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <strong>Who this is for:</strong> {tier.forWho}
              </p>
              <p className="mt-4 text-sm font-bold text-ink">Commitment</p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
                {tier.commitment.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-bold text-ink">Benefits</p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted">
                {tier.benefits.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                <strong>Best suited to:</strong> {tier.suited}
              </p>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection id="focus" eyebrow="Section 03" title="Where we are looking for partners" tone="white">
        <p>
          We focus partnership recruiting on Enterprise, GTM, and SMB agency partners — marketing agencies,
          RevOps practices, finance-ops specialists, and integration firms. Commercial GTM deployments
          benefit from partners with marketing technology, sales operations, and revenue operations
          expertise.
        </p>
        <p className="mt-4">We are actively seeking partners with:</p>
        <ul>
          <li>
            Existing relationships with enterprise marketing, sales, or revenue operations teams — and with
            growing SMB operators who need Freya across posts, pipeline, inbox, and money
          </li>
          <li>
            Experience with GTM technology stacks (CRM, marketing automation, analytics, outreach tools)
          </li>
          <li>RevOps, marketing consultancy, or finance-ops delivery practice</li>
          <li>Capability to deliver integrations with common GTM and finance platforms</li>
        </ul>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <ContentCard key={area.title} title={area.title} body={<p>{area.body}</p>} />
          ))}
        </div>
      </ContentSection>

      <ContentSection id="certification" eyebrow="Section 04" title="Antarious Partner Certification">
        <p>
          Antarious Implementation Certification is the foundation of the Implementation and Strategic
          Partner tiers. It validates that your team can configure, deploy, and support Antarious for
          client businesses to the standard that our customers expect.
        </p>

        <h3>Certification curriculum</h3>

        <h3>Module 1 — Platform Architecture (4 hours)</h3>
        <p>
          Freya&apos;s agent architecture, orchestration model, memory system, and approval workflow engine.
          How the platform is structured, how agents communicate, and how deployments are built for
          marketing, sales, CRM, messaging, and money workflows.
        </p>

        <h3>Module 2 — Deployment Configuration (6 hours)</h3>
        <p>
          Data source integration, agent configuration, role and permission setup, approval workflow
          design, and institutional memory initialisation. Hands-on lab environment included.
        </p>

        <h3>Module 3 — Governance and Trust Architecture (3 hours)</h3>
        <p>
          Human approval workflows, audit trail configuration, role-based control setup, and security
          compliance requirements. Critical for enterprise and multi-user business deployments.
        </p>

        <h3>Module 4 — Client Onboarding and Change Management (3 hours)</h3>
        <p>
          How to prepare a client organisation for an Antarious deployment — stakeholder engagement,
          training design, go-live planning, and post-deployment support for GTM and operations teams.
        </p>

        <h3>Assessment</h3>
        <p>
          A practical assessment covering platform configuration in a sandboxed environment, plus a written
          component covering deployment planning and governance design.
        </p>
        <ul>
          <li>
            <strong>Duration:</strong> Approximately 20 hours of structured learning plus assessment
          </li>
          <li>
            <strong>Format:</strong> Self-paced online modules with scheduled live lab sessions
          </li>
          <li>
            <strong>Validity:</strong> 12 months; annual recertification required to maintain status
          </li>
          <li>
            <strong>Cost:</strong> Covered by Antarious for Implementation and Strategic Partners in good
            standing
          </li>
        </ul>
      </ContentSection>

      <ContentSection id="process" eyebrow="Section 05" title="From enquiry to active partner" tone="white">
        <p>Five steps from first conversation to your first supported opportunity.</p>
        <StageList
          stages={[
            {
              title: "Initial conversation",
              body: "Contact us at partnerships@antarious.com with a brief description of your organisation, the markets you serve (enterprise, GTM, SMB agencies), and the type of partnership you are exploring. We will respond within two business days with a suggested next step.",
            },
            {
              title: "Partnership briefing",
              body: "A call with the Antarious partner success team to discuss your organisation’s profile, client base, and focus, and to identify which partnership tier and model is the right fit.",
            },
            {
              title: "Alignment and commercial discussion",
              body: "A detailed discussion of commercial terms, commitment requirements, and the specifics of how the partnership would operate. For Strategic Partnerships, this typically involves a joint go-to-market planning session.",
            },
            {
              title: "Agreement and onboarding",
              body: "Signing of the relevant partner agreement, access to the partner portal, and initiation of certification training for Implementation and Strategic Partners.",
            },
            {
              title: "First opportunity",
              body: "Antarious partner success managers actively work with new partners to identify and support their first client opportunity — ensuring early success and building the confidence that comes from a completed deployment.",
            },
          ]}
        />
      </ContentSection>

      <ContentSection id="resources" eyebrow="Section 06" title="Partner resources (available on sign-up)">
        <p>What partners have access to once agreements are in place:</p>
        <ul>
          <li>
            <strong>Partner Portal</strong> — Centralised hub for all partner resources, deal registration,
            and support
          </li>
          <li>
            <strong>Sales Collateral</strong> — Business and GTM pitch decks, product overviews, and case
            study templates
          </li>
          <li>
            <strong>Technical Documentation</strong> — Integration guides, deployment playbooks, API
            documentation, and security architecture documentation
          </li>
          <li>
            <strong>Demonstration Environment</strong> — A sandboxed Antarious instance for demonstrations
            to prospective clients
          </li>
          <li>
            <strong>Marketing Assets</strong> — Co-brandable materials, Antarious partner badges, and
            campaign templates
          </li>
          <li>
            <strong>Pipeline Dashboard</strong> — Real-time visibility of deal registration, referral
            status, and commission tracking
          </li>
          <li>
            <strong>Training Library</strong> — All certification modules, plus ongoing product update
            training as new features are released
          </li>
          <li>
            <strong>Partner Community</strong> — Access to a network of Antarious partners for peer
            support, shared learnings, and collaboration
          </li>
        </ul>
      </ContentSection>

      <ContentSection id="faq" eyebrow="Section 07" title="Frequently asked questions" tone="white">
        {faqs.map((item) => (
          <div key={item.q} className="faq-item">
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </ContentSection>

      <ContentSection id="cta" eyebrow="Get started" title="Start a partnership conversation">
        <p>
          Ready to explore Referral, Implementation, or Strategic partnership? Email the partner success
          team with your organisation profile and the tier you are considering.
        </p>
        <p>
          <a
            href="mailto:partnerships@antarious.com"
            className="font-semibold text-cyan-bright hover:underline"
          >
            partnerships@antarious.com
          </a>{" "}
          · Response target: within two business days
        </p>
        <p>
          Include your organisation name, markets you serve, whether you want to refer, implement, or build
          a strategic practice, and any existing client relationships that matter for the discussion.
        </p>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Contact", href: "/company/contact" },
          { label: "Help Centre", href: "/resources/help-center" },
          { label: "Security", href: "/trust/security" },
          { label: "Legal & Policy", href: "/company/legal" },
        ]}
      />
    </SitePageShell>
  );
}
