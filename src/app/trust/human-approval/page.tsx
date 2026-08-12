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
  title: "Human Approval",
  description: "Every external Freya action requires a designated human to authorise it. Approve-before-execute is structural in Antarious AI.",
  path: "/trust/human-approval",
  keywords: ["human in the loop AI","AI approval workflow","approve before send"],
});

const onThisPage = [
  { id: "principle", label: "Principle" },
  { id: "how-it-works", label: "How it works" },
  { id: "scope", label: "Scope" },
  { id: "configuration", label: "Configuration" },
  { id: "interface", label: "Interface" },
  { id: "without-approval", label: "Without approval" },
  { id: "accountability", label: "Accountability" },
  { id: "compliance", label: "Compliance" },
  { id: "faq", label: "FAQ" },
];

export default function HumanApprovalPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Human Approval", path: "/trust/human-approval" }])} />
      <ContentHero
        eyebrow="Trust Architecture"
        title="Human Approval"
        description="Every action Freya takes requires a designated human to authorise it. Not as a safeguard. As a structural requirement — baked into every workflow, every draft, and every output that leaves your business."
        chips={["Approve before execute", "Named human accountable", "Permanent approval record"]}
        stats={[
          { label: "Gate", value: "Approve before execute" },
          { label: "Accountability", value: "Named human accountable" },
          { label: "Evidence", value: "Permanent approval record" },
        ]}
      />

      <OnThisPage items={onThisPage} />

      <ContentSection
        id="principle"
        eyebrow="Section 01"
        title="Why human approval is structural, not optional"
        tone="white"
      >
        <p>
          Most AI systems describe human oversight as a feature. In Antarious AI, it is an architectural
          constraint — baked into every agent, every workflow, and every output that Freya produces for your
          business.
        </p>
        <p>
          Freya is designed to do two things exceptionally well: prepare, and present. She monitors your
          operations, synthesises your data, drafts your posts and replies, and surfaces your decisions —
          with full context, cited sources, and a clear recommendation. But she does not act on any of it
          until a designated human says so.
        </p>
        <p>
          This is not a limitation of the technology. It is a deliberate design position, rooted in three
          convictions:
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="1. Accountability cannot be delegated to software"
            body={
              <p>
                In small business, GTM, and customer-facing operations, decisions carry consequences —
                legal, financial, reputational, and relational. Customer messages, published content, sales
                outreach, and invoice reminders all go out under your business name. Accountability must
                remain with the people whose names, roles, and judgement are behind every outcome.
              </p>
            }
          />
          <ContentCard
            title="2. Context that AI cannot access always exists"
            body={
              <p>
                Freya has access to your connected business data. She does not have access to your customer
                relationships, your brand voice nuances, your competitive timing, or your ethical judgement.
                Humans do. Approval is the point where that knowledge enters every decision.
              </p>
            }
          />
          <ContentCard
            title="3. Trust requires verifiability"
            body={
              <p>
                Stakeholders — customers, partners, boards, investors, and regulators — need to know that a
                human was responsible for every significant action. The approval record is that proof. When
                someone asks who authorised a message, a campaign, or a payment chase, you can show them.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection id="how-it-works" eyebrow="Section 02" title="The approval architecture">
        <p>
          Every workflow in Antarious AI is built around an Approve Before Execute model. Freya completes
          her preparation — analysis, drafting, enrichment, synthesis — and then halts. Execution does not
          resume until an authorised approver acts.
        </p>
        <h3>The four-stage approval flow</h3>
        <StageList
          stages={[
            {
              title: "Freya prepares",
              body: "Freya completes the task: draft, reply, outreach sequence, invoice reminder, report, alert, or action recommendation. Full context is assembled — sources, rationale, and recommended next steps.",
            },
            {
              title: "Review package delivered",
              body: "The designated approver receives a structured review package containing the proposed action or output, the data sources and reasoning behind it, any flagged risks or anomalies, recommended next steps, and clear approval options.",
            },
            {
              title: "Human decision point",
              body: "The designated approver reviews and chooses: Approve (Freya executes exactly as prepared), Approve with edits (approver modifies, Freya executes the revised version), Request revision (Freya re-drafts with new instructions), or Reject (action is cancelled and logged with reason).",
            },
            {
              title: "Execution + audit record",
              body: "If approved, Freya executes. The approval decision, approver identity, timestamp, and any edits are permanently recorded in the audit trail — available for internal review, board reporting, or external inspection.",
            },
          ]}
        />
      </ContentSection>

      <ContentSection
        id="scope"
        eyebrow="Section 03"
        title="Scope of approval requirements"
        tone="white"
      >
        <h3>What requires human approval</h3>
        <p>
          The following categories of action require explicit human authorisation before Freya proceeds.
          This list reflects defaults for small businesses; you may expand approval requirements through
          configuration.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Action category</th>
                <th>Examples</th>
                <th>Default approver level</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>External communications</td>
                <td>Customer DMs, emails, reply drafts delivered to inboxes or messaging channels</td>
                <td>Owner / designated teammate</td>
              </tr>
              <tr>
                <td>Content publishing</td>
                <td>Social posts, scheduled captions, campaign content published to connected channels</td>
                <td>Owner / marketing lead</td>
              </tr>
              <tr>
                <td>Sales outreach</td>
                <td>Lead outreach sequences, follow-up messages, proposal sends, deal reminders</td>
                <td>Owner / sales lead</td>
              </tr>
              <tr>
                <td>Financial actions</td>
                <td>Invoice reminders, payment chase messages, overdue follow-ups to customers</td>
                <td>Owner / finance authority</td>
              </tr>
              <tr>
                <td>Campaign execution</td>
                <td>Ad or outreach campaigns activated, multi-step sequences launched, timed publishes</td>
                <td>Owner / marketing lead</td>
              </tr>
              <tr>
                <td>System changes</td>
                <td>New integrations activated, workflow configurations updated, permission changes</td>
                <td>System administrator</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>What Freya does without approval</h3>
        <p>
          The following internal operations run by design without a human gate — they are monitoring,
          preparation, and intelligence functions that carry no external consequence:
        </p>
        <ul>
          <li>Continuous data ingestion and processing from connected sources</li>
          <li>Internal dashboard updates, activity summaries, and KPI calculations</li>
          <li>Draft preparation and document generation (queued for review, not published)</li>
          <li>Lead detection, pipeline organisation, and CRM enrichment inside the app</li>
          <li>Anomaly detection and internal alert generation</li>
          <li>Institutional memory updates and context retention</li>
          <li>Funding profile updates from live business activity (internal view only)</li>
          <li>Scheduled report drafting delivered for review, not published externally</li>
        </ul>
      </ContentSection>

      <ContentSection
        id="configuration"
        eyebrow="Section 04"
        title="Configuring approval workflows"
      >
        <p>
          Antarious AI does not impose a single approval model. Every deployment is configured to reflect
          how your business actually works — who owns posts, who owns money, and who covers when someone is
          away — without removing the human gate on external actions.
        </p>
        <h3>Configuration options</h3>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Single-approver workflows"
            body={
              <p>
                One designated person reviews and approves. Suitable for day-to-day posts, replies, and
                outreach in owner-led or streamlined teams where speed matters and stakes are routine.
              </p>
            }
          />
          <ContentCard
            title="Sequential multi-approver workflows"
            body={
              <p>
                Approval passes through a defined chain — for example, teammate → manager → owner — before
                execution. Each approver sees the previous approver&apos;s comments and decision, so context
                accumulates rather than resets.
              </p>
            }
          />
          <ContentCard
            title="Parallel approval workflows"
            body={
              <p>
                Multiple approvers review simultaneously. Execution triggers when a quorum or unanimous
                agreement is reached. Suitable for actions that need cross-functional sign-off — for
                example, a campaign that touches both marketing and finance.
              </p>
            }
          />
          <ContentCard
            title="Conditional approval routing"
            body={
              <p>
                Approval routing is determined by the nature of the action. A social media post routes to
                the marketing lead; an invoice reminder routes to the finance owner. Rules are configured
                during setup and can be updated at any time by designated administrators.
              </p>
            }
          />
          <ContentCard
            title="Delegated approval"
            body={
              <p>
                Approvers can delegate authority to a named deputy for a defined period — for example,
                during leave or travel — without removing the approval requirement from the workflow. The
                delegate&apos;s identity is recorded on every decision they make.
              </p>
            }
          />
          <ContentCard
            title="Approval thresholds"
            body={
              <p>
                Certain actions may require escalation based on scale. For example: routine invoice
                reminders require owner approval; high-value or sensitive chase sequences require a second
                sign-off. Campaign spends below a configured threshold require team-lead approval; above
                that threshold require owner or director approval. Thresholds are fully configurable.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="interface"
        eyebrow="Section 05"
        title="The approval interface"
        tone="white"
      >
        <h3>How approvers experience the review process</h3>
        <p>
          Approvals are delivered to designated approvers through their configured channels — the Antarious
          AI platform, email notification, or integrated communication tools such as Slack or Microsoft
          Teams.
        </p>
        <p>Each approval request contains six components:</p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="1. Action summary"
            body={
              <p>
                A plain-language description of what Freya is proposing to do and why — enough for a busy
                owner to understand the ask in seconds.
              </p>
            }
          />
          <ContentCard
            title="2. Supporting context"
            body={
              <p>
                The data, analysis, or reasoning that informed the recommendation. Sources are cited.
                Assumptions are stated. No guesswork about why Freya prepared this draft.
              </p>
            }
          />
          <ContentCard
            title="3. Proposed output"
            body={
              <p>
                The exact content that will be executed — the email text, the social post, the outreach
                sequence, the invoice reminder — presented for review before anything is sent or published.
              </p>
            }
          />
          <ContentCard
            title="4. Risk flags"
            body={
              <p>
                Any anomalies, conflicts, tone concerns, or uncertainties Freya has detected that the
                approver should be aware of before deciding.
              </p>
            }
          />
          <ContentCard
            title="5. Decision options"
            body={
              <p>
                Approve / Approve with edits / Request revision / Reject — with a free-text field for
                instructions, edits, or reasoning that becomes part of the permanent record.
              </p>
            }
          />
          <ContentCard
            title="6. Deadline indicator"
            body={
              <p>
                Where the action is time-sensitive, the approver is shown the window within which a decision
                is needed and what will happen if no decision is made. Default: the action is held, not
                auto-executed.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="without-approval"
        eyebrow="Section 06"
        title="What happens without approval"
      >
        <h3>Non-approval handling</h3>
        <p>
          Antarious AI is designed to hold, not auto-execute, in the absence of a human decision. Silence
          is never treated as consent.
        </p>
        <ul>
          <li>
            <strong>No response from approver:</strong> The action remains in a pending state. Freya sends
            a reminder after a configurable interval (default: 24 hours). If a deadline is critical, Freya
            escalates to a secondary approver if one is configured.
          </li>
          <li>
            <strong>Rejection:</strong> The action is cancelled. The rejection reason is logged. Freya does
            not retry unless instructed to re-draft and re-submit.
          </li>
          <li>
            <strong>Approver unavailable:</strong> If delegation is configured, approval routes to the
            delegated deputy. If not, the action holds until the approver is available or an administrator
            manually reassigns.
          </li>
          <li>
            <strong>System failure during approval:</strong> If a technical failure interrupts the approval
            process, the action does not proceed. The system logs the failure and notifies administrators.
          </li>
        </ul>
        <p>
          Under no circumstances does Freya self-approve an action or proceed on the assumption of
          approval.
        </p>
      </ContentSection>

      <ContentSection
        id="accountability"
        eyebrow="Section 07"
        title="Accountability records"
        tone="white"
      >
        <h3>Every approval is permanently recorded</h3>
        <p>
          The approval record for every action is stored permanently in the audit trail and contains:
        </p>
        <ul>
          <li>
            <strong>Who approved</strong> — Full name, role, and user ID of the approver
          </li>
          <li>
            <strong>When they approved</strong> — Timestamp to the second (UTC)
          </li>
          <li>
            <strong>What they approved</strong> — The exact version of the output or action at the point of
            approval
          </li>
          <li>
            <strong>Any edits made</strong> — A tracked diff of changes made by the approver before
            authorising
          </li>
          <li>
            <strong>Their stated reasoning</strong> — Any commentary or instructions entered during review
          </li>
          <li>
            <strong>The outcome</strong> — Whether the action was executed, revised, or rejected
          </li>
        </ul>
        <p>
          This record cannot be altered or deleted after the fact. It is available for internal review,
          external audit, regulatory inspection, or legal disclosure at any time.
        </p>
      </ContentSection>

      <ContentSection
        id="compliance"
        eyebrow="Section 08"
        title="Compliance & regulatory relevance"
      >
        <h3>Human approval as a compliance mechanism</h3>
        <p>
          References to ISO 27001, GDPR, NCSC, and similar frameworks on this site describe control
          alignment and internal self-assessment — they are not claims of third-party certification unless
          we say so explicitly.
        </p>
        <p>
          For businesses operating in regulated or high-accountability environments, the Antarious AI human
          approval architecture provides direct support for compliance obligations across multiple
          frameworks.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Regulatory / framework context</th>
                <th>How human approval supports compliance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>UK GDPR / EU GDPR</td>
                <td>
                  Human review of any automated decision with legal or significant effect on individuals —
                  Article 22 aligned by design
                </td>
              </tr>
              <tr>
                <td>ISO 27001</td>
                <td>
                  Documented access control and change management processes supported by approval workflows
                </td>
              </tr>
              <tr>
                <td>Business finance accountability</td>
                <td>
                  Full approval chain for any action with financial consequence — invoice reminders, chase
                  sequences, campaign spends; audit evidence auto-compiled
                </td>
              </tr>
              <tr>
                <td>AI Act (EU) — high-risk AI systems</td>
                <td>
                  Human oversight provisions supported through a mandatory approval gate on all
                  consequential outputs
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Note:</strong> Antarious AI does not provide legal advice. Organisations should confirm
          compliance mapping with their own legal and compliance counsel. The above reflects how the human
          approval architecture is designed to support — not substitute for — compliance obligations.
        </p>
      </ContentSection>

      <ContentSection id="faq" eyebrow="Section 09" title="Frequently asked questions" tone="white">
        <div className="faq-item">
          <p>
            <strong>Can approval be turned off for certain workflows to increase speed?</strong>
          </p>
          <p>
            Approval requirements for external actions cannot be disabled — this is a platform-level
            constraint. However, approval workflows can be streamlined: single-click approval for
            lower-risk actions, pre-approved template libraries, and delegated authority all reduce
            friction without removing the human decision point.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>
              What if our business needs approvals from multiple people in different locations or time
              zones?
            </strong>
          </p>
          <p>
            Antarious AI supports asynchronous approval workflows. Approvers receive notifications through
            configured channels and can act from any location. Parallel and sequential workflows can be
            combined to accommodate distributed teams.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>How long does an approval typically take?</strong>
          </p>
          <p>
            Freya prepares review packages that are designed to be actioned in under five minutes for
            routine approvals. The review package surfaces everything the approver needs to decide — no
            additional research is required from the approver.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Who configures approval workflows?</strong>
          </p>
          <p>
            Approval workflow configuration is completed during onboarding by the Antarious AI
            implementation team, in consultation with your owners and operations leads. Workflows can be
            updated post-deployment by designated system administrators.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Is there a mobile interface for approvals?</strong>
          </p>
          <p>
            Yes. Approvers can review and action approval requests from any device. Email-based approval is
            also supported for businesses where platform access is not always available.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>What happens if the approver approves something incorrectly?</strong>
          </p>
          <p>
            The audit trail records the approval with full context. Freya cannot retroactively undo an
            approved action, but the record of what was approved, by whom, and on what basis is permanently
            available. Post-approval rollback procedures depend on the action type and are configured during
            onboarding.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Can I edit what Freya wrote before it goes out?</strong>
          </p>
          <p>
            Yes. Choose Approve with edits to modify the output yourself, Request revision to send Freya
            new instructions, or Reject entirely. Edits are tracked in the approval record.
          </p>
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Audit Trail", href: "/trust/audit-trail" },
          { label: "Role-Based Control", href: "/trust/role-based-control" },
          { label: "Security", href: "/trust/security" },
          { label: "Get started free", href: "https://app.antarious.com" },
        ]}
      />
    </SitePageShell>
  );
}
