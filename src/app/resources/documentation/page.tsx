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
  title: "Documentation",
  description: "Antarious Documentation for Freya: product areas, human approval, channels, and SMB onboarding for Marketing, Sales, and Finance.",
  path: "/resources/documentation",
  keywords: ["Antarious docs","Freya documentation","AI Manager guide"],
});

const onThisPage = [
  { id: "getting-started", label: "Getting started" },
  { id: "product-areas", label: "Product areas" },
  { id: "trust-operations", label: "Trust & operations" },
  { id: "integrations", label: "Channels" },
  { id: "deployment", label: "Onboarding" },
];

export default function DocumentationPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Documentation", path: "/resources/documentation" }])} />
      <ContentHero
        eyebrow="Resources · Documentation"
        title={
          <>
            Antarious <span className="text-gradient-cyan">Documentation</span>
          </>
        }
        description="A real documentation library for Freya and Antarious AI — Home, Posts, Messages, Customers, Money, human approval, and onboarding for small businesses and commercial GTM teams."
        chips={["Getting started", "Product areas", "Trust", "Channels", "SMB onboarding"]}
        stats={[
          { label: "Sections", value: "5 libraries" },
          { label: "Focus", value: "Freya for SMBs" },
          { label: "Human approval", value: "100%" },
        ]}
      />

      <OnThisPage items={onThisPage} />

      <ContentSection
        id="getting-started"
        eyebrow="Section 01"
        title="Getting started"
        tone="white"
      >
        <p>
          If you are new to Antarious AI, read the following articles in order. They explain what Freya is,
          how specialist agents are structured for business work only, and what your first week should look
          like before you widen autonomy.
        </p>

        <div className="mt-6 grid gap-4">
          <ContentCard
            title="What is Antarious AI?"
            body={
              <>
                <p>
                  Antarious AI is an AI-native operating platform for small businesses and commercial
                  go-to-market teams that need to run marketing, sales, CRM, messaging, and money work at
                  speed — without giving up human accountability. At the centre of the platform is Freya:
                  a persistent, memory-enabled AI Manager who coordinates specialist agents across your
                  commercial operations. Freya is not a chatbot. She observes your connected activity,
                  drafts the work that would otherwise consume your day, waits for a human to approve
                  external actions, then executes at machine speed while recording every step.
                </p>
                <p>
                  The platform was built on a simple thesis: most AI tools either automate too little to be
                  transformative, or too much to be trusted. Antarious rejects that trade-off. Every
                  customer-facing or money-moving action — every post published, every reply sent, every
                  outreach sequence launched, every invoice reminder released — passes through an
                  approve-before-execute gate before it leaves your business. Freya does the busywork.
                  Humans stay accountable.
                </p>
                <p>
                  <strong>Three commitments, in priority order.</strong>
                </p>
                <p>
                  <strong>01 · AI-First, Not AI-Added.</strong> Antarious was not built by bolting a
                  language model onto an existing SaaS product. The agent architecture, the memory layer,
                  the approval workflows, and the audit trail were designed together so Freya can draft
                  continuously while governance stays consistent across posts, messages, pipeline moves,
                  and money follow-ups.
                </p>
                <p>
                  <strong>02 · Human-in-the-Loop.</strong> Every external action passes through a human
                  approval gate. You can tighten or widen routing as confidence builds — single approver
                  for routine captions, multi-step review for high-stakes outreach — but the gate itself is
                  structural. Freya prepares; you authorise.
                </p>
                <p>
                  <strong>03 · Full Transparency.</strong> Every meaningful output shows context, sources
                  where available, and the approval chain that released it. The audit trail is not a
                  forensic add-on; it is how Antarious AI proves who decided what, and when.
                </p>
                <p>
                  If you take only one thing from this guide: Antarious AI is not a productivity gadget that
                  happens to have AI. It is a governance-first automation platform where Freya is the
                  teammate, the approval workflow is the manager, and the audit trail is the record.
                </p>
              </>
            }
          />

          <ContentCard
            title="How Freya is structured"
            body={
              <>
                <p>
                  Freya is the orchestration layer. Underneath her sit specialist helpers for commercial
                  work — each focused on a narrow job. Content help drafts captions and variants. Messaging
                  help prepares inbox replies. Customer/pipeline help keeps people and deals tidy. Money
                  help prepares invoices and reminders. Freya routes work, assembles the package, and
                  surfaces it to a human approver.
                </p>
                <p>
                  Most small businesses start with a handful of surfaces — Posts, Messages, Customers,
                  Money, and Home — then add depth as the approval cadence becomes familiar. You do not
                  need every specialist on day one.
                </p>
                <p>
                  Context sharing between specialists is fundamental. When a campaign produces interested
                  people, that context informs follow-up drafts. When a deal advances, money drafts can
                  reference the same commercial story. Freya manages the handoff so workflows stay coherent
                  instead of becoming a pile of disconnected tools.
                </p>
                <p>
                  What Antarious AI is not: it is not a chat box you babysit with prompts all day; not a
                  Zapier-style deterministic chain alone; and not an unsupervised auto-poster. Freya&apos;s
                  default posture is internal preparation for your team, under your rules, with external
                  execution gated by named humans.
                </p>
              </>
            }
          />

          <ContentCard
            title="First week checklist"
            body={
              <>
                <p>
                  Week one is about building intuition for Freya&apos;s drafts — not maximising send volume.
                  Use this checklist as a practical onboarding path for owners and small teams.
                </p>
                <ul>
                  <li>
                    <strong>Day 1 — Account and brand baseline.</strong> Create your workspace, invite
                    anyone who should approve work, and give Freya the basics: business name, offer, tone,
                    channels you care about, and who owns final say on posts vs money.
                  </li>
                  <li>
                    <strong>Day 2 — Connect channels carefully.</strong> Connect the social and messaging
                    surfaces you already use. Confirm credentials are stored for the integrations Freya
                    needs, and verify that draft-only mode is understood by everyone on the team.
                  </li>
                  <li>
                    <strong>Day 3 — Review Home as command centre.</strong> Treat the Home view as your
                    morning brief. Expect queued drafts, pending approvals, and follow-ups — not a blank
                    dashboard waiting for prompts.
                  </li>
                  <li>
                    <strong>Day 4 — Approve deliberately.</strong> For every draft: approve as-is, edit
                    then approve, request revision, or reject. Do not rush past risk flags. The goal is a
                    clean habit, not speed theatre.
                  </li>
                  <li>
                    <strong>Day 5 — Pipeline and money hygiene.</strong> Let Freya surface interested
                    people, deal reminders, and invoice drafts. Confirm role boundaries so the wrong person
                    cannot release financial follow-ups.
                  </li>
                  <li>
                    <strong>Day 6–7 — Tighten what still feels noisy.</strong> Adjust alert sensitivity,
                    templates, and who approves which action types. Keep external gates on. Widen only where
                    quality has already proven consistent.
                  </li>
                </ul>
                <p>
                  When you are ready to work live, open the product at{" "}
                  <a href={APP_URL} className="font-semibold text-cyan-bright hover:underline">
                    {APP_URL.replace("https://", "")}
                  </a>
                  .
                </p>
              </>
            }
          />
        </div>
      </ContentSection>

      <ContentSection id="product-areas" eyebrow="Section 02" title="Product areas">
        <p>
          Antarious AI organises Freya&apos;s work around the surfaces small businesses already live in —
          content, inbox, customers, money, and a single daily command centre — plus a live funding profile
          that grows from real operating activity.
        </p>

        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Posts & content"
            body={
              <>
                <p>
                  Freya drafts captions, variants, scheduling suggestions, and content ideas across the
                  channels you connect. Templates that perform well can be reused; underperforming patterns
                  can be retired. Publishing remains gated: a draft becomes a live post only after human
                  approval.
                </p>
                <p>
                  Use Posts when you want consistent presence without living inside a creative blank page.
                  Review tone, offer accuracy, and claims before release. Request revision when the draft is
                  close but not on-brand. Reject when the angle is wrong — Freya retains the decision
                  context for later work.
                </p>
              </>
            }
          />

          <ContentCard
            title="Messages & replies"
            body={
              <>
                <p>
                  Customer DMs and channel replies land in one operating rhythm. Freya drafts responses with
                  commercial context — product questions, booking intent, quote requests — then stops at
                  Send. You edit, approve, or reject.
                </p>
                <p>
                  This is where approve-before-execute feels most immediate: nothing leaves your business
                  name until a human authorises it. Hot intent can be escalated into Customers / Pipeline so
                  the conversation does not die in the inbox.
                </p>
              </>
            }
          />

          <ContentCard
            title="Customers & pipeline"
            body={
              <>
                <p>
                  Interested people, contacts, companies, deals, and follow-ups live together. Freya helps
                  qualify signals from campaigns and messages, prepares next-step drafts, and flags stalled
                  pipeline items before they quietly expire.
                </p>
                <p>
                  Owners use this area to keep CRM hygiene without rebuilding a second system of record.
                  Role-based control decides who can see deal values, who can approve outreach tied to a
                  stage, and who can move records.
                </p>
              </>
            }
          />

          <ContentCard
            title="Money"
            body={
              <>
                <p>
                  Freya prepares invoices from commercial context, drafts reminders for overdue balances,
                  and helps keep cash follow-ups visible alongside marketing and sales work. Money actions
                  that touch customers remain approval-gated like any other external communication.
                </p>
                <p>
                  Configure money carefully in week one: the wrong reminder tone or wrong amount is costly.
                  Use roles so finance-sensitive approvals are not mixed casually with social publishing
                  authority unless that is truly how your team works.
                </p>
              </>
            }
          />

          <ContentCard
            title="Home / command centre"
            body={
              <>
                <p>
                  Home is Freya&apos;s daily digest for what needs a human: posts waiting, replies ready,
                  leads to chase, invoices to review, anomalies worth a look. It is designed to replace the
                  morning scramble across five apps.
                </p>
                <p>
                  Treat Home as the operating loop. Clear approvals, leave intentional pendings, and use
                  rejection comments when Freya missed your intent. Over time, the queue should feel like a
                  well-briefed teammate — not a notification firehose.
                </p>
              </>
            }
          />

          <ContentCard
            title="Funding profile"
            body={
              <>
                <p>
                  Running your business on Antarious AI builds a live operating profile that can support
                  funding readiness through Antarious Finance when you choose to explore it. The profile
                  reflects real activity — not a static application form filled once and forgotten.
                </p>
                <p>
                  Documentation here stays practical: keep Posts, Messages, Customers, and Money tidy
                  because clean operations are the signal. Funding is an outcome of how you run the
                  business with Freya.
                </p>
              </>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="trust-operations"
        eyebrow="Section 03"
        title="Trust & operations"
        tone="white"
      >
        <p>
          Trust pages go deeper than this library summary. Use them when you need the governance model in
          full — especially before inviting a wider team or connecting sensitive channels.
        </p>

        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Human approval"
            body={
              <>
                <p>
                  External actions require a designated human to authorise them. Freya prepares the review
                  package — summary, context, proposed output, risk flags, and decision options. Approvers
                  can approve, approve with edits, request revision, or reject. Pending does not mean
                  silent auto-send.
                </p>
                <p>
                  Read the full model on{" "}
                  <a href="/trust/human-approval" className="font-semibold text-cyan-bright hover:underline">
                    Human Approval
                  </a>
                  .
                </p>
              </>
            }
          />

          <ContentCard
            title="Roles"
            body={
              <>
                <p>
                  Role-based control defines who can see data, who can instruct Freya, who can approve which
                  action types, and who can change configuration. Permission self-escalation is not part of
                  the design: users cannot quietly grant themselves authority they do not have.
                </p>
                <p>
                  Details live on{" "}
                  <a
                    href="/trust/role-based-control"
                    className="font-semibold text-cyan-bright hover:underline"
                  >
                    Role-Based Control
                  </a>
                  .
                </p>
              </>
            }
          />

          <ContentCard
            title="Audit trail"
            body={
              <>
                <p>
                  The audit trail records what triggered work, what Freya prepared, what the human saw, what
                  they decided, and what executed. It exists so owners, teammates, and reviewers can answer
                  &quot;who authorised this?&quot; with a named person and a timestamp — not a guess.
                </p>
                <p>
                  Explore{" "}
                  <a href="/trust/audit-trail" className="font-semibold text-cyan-bright hover:underline">
                    Audit Trail
                  </a>
                  .
                </p>
              </>
            }
          />

          <ContentCard
            title="Security basics"
            body={
              <>
                <p>
                  Business data is encrypted in transit and at rest, isolated by customer organisation, and
                  access-controlled by role. Customer data is processed to provide the Services — not to
                  train shared models for other customers. Incident handling and DPA expectations are
                  covered on the security trust page.
                </p>
                <p>
                  Start with{" "}
                  <a href="/trust/security" className="font-semibold text-cyan-bright hover:underline">
                    Security
                  </a>
                  .
                </p>
              </>
            }
          />
        </div>
      </ContentSection>

      <ContentSection id="integrations" eyebrow="Section 04" title="Channels & connections">
        <p>
          Freya is most useful when she can see the channels your business already uses: Instagram,
          Facebook, LinkedIn, and messaging surfaces such as Messenger or WhatsApp where available — plus
          the Customers and Money workflows inside Antarious AI.
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Channels businesses use"
            body={
              <>
                <p>
                  Typical connections include Instagram, Facebook, LinkedIn, and messaging surfaces such as
                  Messenger / WhatsApp where available. Customer and money workflows live inside Antarious
                  AI so outreach and follow-ups stay coherent with what you approve in Posts and Messages.
                </p>
                <p>
                  Credentials are stored encrypted and scoped to the processes that need them. If a
                  connected channel is unavailable, dependent workflows pause rather than inventing success;
                  Freya queues and resumes when connectivity returns.
                </p>
                <p>
                  Prefer connecting only what you will actually review in week one — fewer supervised
                  channels beat a sprawling map you cannot approve carefully.
                </p>
              </>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="deployment"
        eyebrow="Section 05"
        title="Onboarding for small businesses"
        tone="white"
      >
        <p>
          You do not need enterprise deployment theatre to start. You need a workspace, a brand baseline,
          named approvers, and the channels you will actually supervise — then Freya drafts and you approve
          at{" "}
          <a href={APP_URL} className="font-semibold text-cyan-bright hover:underline">
            {APP_URL.replace("https://", "")}
          </a>
          .
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Practical onboarding notes"
            body={
              <>
                <p>
                  <strong>Start narrow.</strong> Posts + Messages + Home is enough for many shops and
                  studios in the first fortnight. Add Customers and Money when the approval habit is solid.
                </p>
                <p>
                  <strong>Name approvers explicitly.</strong> If two co-owners share a business, decide who
                  signs off content versus cash. Ambiguity creates delayed queues, not safety.
                </p>
                <p>
                  <strong>Write the brand once.</strong> Offer, tone, exclusions (&quot;never promise X&quot;),
                  and examples of good past posts dramatically improve draft quality. Freya cannot invent a
                  brand memory you never provided.
                </p>
                <p>
                  <strong>Use structured help when stuck.</strong> The Help Centre covers operational
                  stuck-points; the comprehensive FAQ covers deeper product and trust questions; email
                  support handles account-specific issues. For live work, keep{" "}
                  <a href={APP_URL} className="font-semibold text-cyan-bright hover:underline">
                    the app
                  </a>{" "}
                  open while you resolve the blocker.
                </p>
                <p>
                  Larger commercial GTM deployments — agencies, multi-seat sales teams, heavier integration
                  maps — may use a more formal discovery → configuration → validation → go-live path.
                  The governance principles stay the same: Freya prepares, humans approve, audit records
                  retain the chain.
                </p>
              </>
            }
          />
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Help Centre", href: "/resources/help-center" },
          { label: "Comprehensive FAQ", href: "/faq/comprehensive" },
          { label: "Human Approval", href: "/trust/human-approval" },
          { label: "Get started free", href: APP_URL },
        ]}
      />
    </SitePageShell>
  );
}
