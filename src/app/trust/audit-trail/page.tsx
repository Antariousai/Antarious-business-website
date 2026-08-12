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

export const metadata: Metadata = createPageMetadata({
  title: "Audit Trail",
  description: "Immutable records of what Freya prepared, what humans approved, and what executed — built for accountability in Antarious AI.",
  path: "/trust/audit-trail",
  keywords: ["AI audit trail","approval logging","Antarious transparency"],
});

const onThisPage = [
  { id: "transparency", label: "Radical transparency" },
  { id: "seven-layers", label: "Seven layers" },
  { id: "immutability", label: "Immutability" },
  { id: "retrieval", label: "Retrieval & query" },
  { id: "governance", label: "Governance use cases" },
  { id: "regulated", label: "Regulated environments" },
  { id: "retention", label: "Retention" },
  { id: "faq", label: "FAQ" },
];

export default function AuditTrailPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Audit Trail", path: "/trust/audit-trail" }])} />
      <ContentHero
        eyebrow="Trust Architecture"
        title="Audit Trail"
        description="Every decision Freya prepares. Every action you approve. Every outcome that follows. Recorded clearly from day one — complete, retrievable, and incontestable."
        chips={["Evidence chain", "Queryable", "Governance-ready"]}
        stats={[
          { label: "Evidence chain", value: "Immutable records from trigger to outcome" },
          { label: "Queryable", value: "Export & audit-ready retrieval" },
          { label: "Governance-ready", value: "Built for boards & compliance" },
        ]}
      />

      <OnThisPage items={onThisPage} />

      <ContentSection
        id="transparency"
        eyebrow="Section 01"
        title="The case for radical transparency"
        tone="white"
      >
        <h3>Why audit trails are not enough — and what ours does differently</h3>
        <p>
          Most enterprise software keeps logs. Antarious AI keeps a ledger.
        </p>
        <p>
          The difference is intentional. A log records that something happened. A ledger records what
          happened, why it happened, who authorised it, what context existed at the time, and what
          followed. One is useful for debugging. The other is useful for governance — and for the kind of
          accountability that business owners, boards, finance teams, compliance officers, and external
          auditors actually require.
        </p>
        <p>
          In high-stakes operational environments, the audit trail is not a back-office function. It is the
          evidence base for business accountability. It is how an owner demonstrates that a customer message
          was properly authorised. It is how a GTM director shows a board that a campaign was approved and
          executed by the right people. It is how a finance lead validates that invoice reminders went out
          under defined controls. It is how a procurement or vendor committee validates that an AI system
          operated within defined governance boundaries.
        </p>
        <p>
          Antarious AI is built to make that evidence complete, retrievable, and incontestable — at any
          point, for any action, going back to the beginning.
        </p>
      </ContentSection>

      <ContentSection
        id="seven-layers"
        eyebrow="Section 02"
        title="What the audit trail captures"
      >
        <h3>A complete record, not a selective one</h3>
        <p>
          Every event in the Antarious AI system generates an audit record. There are no gaps by design, no
          categories of action that are excluded, and no period of operation that falls outside the record.
        </p>
        <h3>The seven layers of every audit record</h3>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Layer 1 — The trigger"
            body={
              <p>
                What initiated this chain of events? A scheduled task, a live data anomaly, a user
                instruction, an incoming message or data feed, or a system-generated alert. The trigger is
                recorded with its source, timestamp, and the conditions that caused it to fire.
              </p>
            }
          />
          <ContentCard
            title="Layer 2 — Freya's reasoning"
            body={
              <p>
                What did Freya analyse, and what did she conclude? The full reasoning chain is recorded —
                which data sources were queried, what patterns were detected, what recommendation was
                formed, and what alternatives were considered and discarded. This is not a summary. It is
                the complete analytical thread.
              </p>
            }
          />
          <ContentCard
            title="Layer 3 — The review package"
            body={
              <p>
                What was presented to the human approver? The exact content of the approval request — the
                proposed action, the supporting data, the risk flags, the recommendation — is stored at the
                moment of delivery. This record does not change if the action is later modified.
              </p>
            }
          />
          <ContentCard
            title="Layer 4 — The human decision"
            body={
              <p>
                Who approved, rejected, or revised the action? The approver&apos;s identity, role, and user
                ID are recorded alongside the precise timestamp of their decision. If edits were made, a
                tracked diff records every change. If a reason was stated, it is stored verbatim.
              </p>
            }
          />
          <ContentCard
            title="Layer 5 — The executed output"
            body={
              <p>
                What was actually done? The final version of every executed output — the email sent, the
                post published, the outreach sequence launched, the invoice reminder delivered — is stored
                exactly as it was executed. This is the definitive record of what went out under your
                business name.
              </p>
            }
          />
          <ContentCard
            title="Layer 6 — The outcome signal"
            body={
              <p>
                What happened next? Where measurable outcomes are available — a reply received, a KPI
                shift, a payment collected, a deal advanced, a delivery milestone reached — these are linked
                to the originating action record, creating a causal chain from decision to outcome.
              </p>
            }
          />
          <ContentCard
            title="Layer 7 — The exception record"
            body={
              <p>
                What didn&apos;t happen, and why? Rejected actions, failed executions, system errors, and
                unresolved escalations are all recorded with full context. The absence of an action is as
                important as its presence in a complete governance record.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection id="immutability" eyebrow="Section 03" title="Immutability" tone="white">
        <h3>Why the record cannot be changed</h3>
        <p>
          The Antarious AI audit trail is write-once by architecture. Once an event is recorded, it cannot
          be edited, deleted, or overwritten — by any user, at any permission level, including system
          administrators and Antarious AI personnel.
        </p>
        <p>This is not a policy. It is a technical constraint.</p>
        <p>Every audit record is:</p>
        <ul>
          <li>
            <strong>Cryptographically timestamped</strong> at the moment of creation, producing a unique
            hash that changes if any field is altered
          </li>
          <li>
            <strong>Append-only</strong> — new information (such as outcome signals) is added as new linked
            records, never as edits to the original
          </li>
          <li>
            <strong>Independently verifiable</strong> — the hash chain can be inspected to confirm that no
            record has been modified since creation
          </li>
          <li>
            <strong>Redundantly stored</strong> — records are held across geographically separated storage
            locations to prevent loss through infrastructure failure
          </li>
        </ul>
        <p>
          The practical consequence is simple: if an audit record exists in Antarious AI, it reflects
          exactly what happened. It cannot have been sanitised, corrected, or adjusted after the fact. For
          regulatory inspectors, board reviews, external auditors, and legal proceedings, this matters
          enormously.
        </p>
      </ContentSection>

      <ContentSection id="retrieval" eyebrow="Section 04" title="Retrieval and query">
        <h3>Finding exactly what you need, when you need it</h3>
        <p>
          An audit trail that cannot be interrogated efficiently is a liability, not an asset. Antarious AI
          makes the full record searchable, filterable, and exportable across any dimension relevant to
          business governance.
        </p>
        <h3>Query capabilities</h3>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="By time period"
            body={
              <p>
                Retrieve all records within any date range — a fiscal quarter, a campaign phase, a calendar
                year, or a precise window defined by an audit or board scope.
              </p>
            }
          />
          <ContentCard
            title="By agent or workflow"
            body={
              <p>
                Retrieve all records generated by a specific Freya workflow type — marketing drafts, sales
                outreach, money reminders — or a specific automated process.
              </p>
            }
          />
          <ContentCard
            title="By approver"
            body={
              <p>
                Retrieve every action approved by a specific individual — useful for understanding decision
                patterns, supporting performance reviews, or responding to investigations.
              </p>
            }
          />
          <ContentCard
            title="By action category"
            body={
              <p>
                Filter by action type: all external communications, all content publishes, all sales
                outreach, all financial actions, all system changes.
              </p>
            }
          />
          <ContentCard
            title="By outcome"
            body={
              <p>
                Retrieve records linked to a specific outcome — all actions that contributed to a closed
                deal, a collected payment, a resolved customer issue, or a completed campaign.
              </p>
            }
          />
          <ContentCard
            title="By data source"
            body={
              <p>
                Retrieve all actions that drew on a specific data source or integration — useful for data
                lineage queries and impact assessments when a source is found to have been inaccurate.
              </p>
            }
          />
          <ContentCard
            title="By exception"
            body={
              <p>
                Retrieve all rejected actions, all pending approvals past their deadline, all system errors
                — the exception record is as queryable as the success record.
              </p>
            }
          />
        </div>
        <h3>Export formats</h3>
        <p>
          Audit records can be exported in the following formats for use in external review processes:
        </p>
        <ul>
          <li>
            <strong>PDF</strong> — formatted audit report, suitable for board presentation and formal
            submission
          </li>
          <li>
            <strong>CSV / Excel</strong> — structured data, suitable for analysis and reconciliation
          </li>
          <li>
            <strong>JSON</strong> — machine-readable format, suitable for integration with external audit
            management or GRC systems
          </li>
          <li>
            <strong>Custom report</strong> — Freya can generate a narrative audit summary for any scope,
            structured to the requirements of a specific review body, board pack, or external auditor
          </li>
        </ul>
      </ContentSection>

      <ContentSection
        id="governance"
        eyebrow="Section 05"
        title="Governance use cases"
        tone="white"
      >
        <h3>How different roles use the audit trail</h3>
        <p>
          The audit trail serves different functions for different people in your business. Each of the
          following is a first-class use case, not an edge case.
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="For owners and executive leadership"
            body={
              <p>
                Complete visibility of every significant action taken under business authority. The ability
                to ask &quot;what happened on this date, who authorised it, and why&quot; and receive a
                complete, sourced answer in seconds — not hours of manual reconstruction across inboxes and
                chat threads.
              </p>
            }
          />
          <ContentCard
            title="For compliance and operations"
            body={
              <p>
                A continuously updated evidence base that eliminates the pre-audit scramble. Every
                controlled action recorded, every deadline met (or missed, with reason) — compiled into an
                audit-ready portfolio on demand. No evidence gaps. No surprises.
              </p>
            }
          />
          <ContentCard
            title="For finance"
            body={
              <p>
                A complete record of every action with financial consequence — invoice reminders approved,
                payment chase sequences executed, campaign spends authorised. Line-by-line visibility from
                authorisation to outcome, available for internal finance review or external auditor
                inspection.
              </p>
            }
          />
          <ContentCard
            title="For legal and risk functions"
            body={
              <p>
                A forensically complete record for any legal, regulatory, or disciplinary proceeding. The
                ability to reconstruct the exact sequence of events, decisions, and authorisations for any
                incident — with cryptographic proof that the record has not been altered.
              </p>
            }
          />
          <ContentCard
            title="For boards and governance committees"
            body={
              <p>
                Periodic audit summary reports generated by Freya — covering the scope, volume, and
                distribution of approved actions, exception rates, approval chain adherence, and any
                anomalies — delivered in board-ready format on any schedule.
              </p>
            }
          />
          <ContentCard
            title="For external auditors"
            body={
              <p>
                A self-contained, exportable evidence package for any defined audit scope. Auditors receive
                exactly the records they request, in the format they require, with the provenance and
                verification information they need to rely on the record.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="regulated"
        eyebrow="Section 06"
        title="Audit trail in regulated environments"
      >
        <h3>Meeting the evidence standards that matter</h3>
        <p>
          Framework references below describe how audit trail capabilities support those standards through
          design and mapping. They are not substitutes for independent certification unless separately
          agreed in writing.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Regulatory / framework context</th>
                <th>Audit trail capability</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>UK GDPR / EU GDPR — Article 5(2) accountability</td>
                <td>
                  Full record of all data processing activities, decision basis, and human oversight points
                  — available for supervisory authority inspection
                </td>
              </tr>
              <tr>
                <td>EU AI Act — high-risk AI logging requirements</td>
                <td>
                  Automated logging of system operation sufficient to assess outputs and enable post-hoc
                  monitoring, as required under Article 12
                </td>
              </tr>
              <tr>
                <td>ISO 27001 — Annex A.8 asset management</td>
                <td>
                  Asset-linked activity records supporting information asset accountability and access
                  control audit requirements
                </td>
              </tr>
              <tr>
                <td>SOX / internal financial controls</td>
                <td>
                  Decision and approval chain for material financial actions — invoice reminders, spend
                  authorisations, and related outbound finance communications — supporting management
                  assertion and external audit sampling
                </td>
              </tr>
              <tr>
                <td>Financial Conduct Authority (FCA) — conduct rules</td>
                <td>
                  Decision and approval chain for material actions — supporting individual accountability
                  requirements under Senior Managers and Certification Regime where applicable
                </td>
              </tr>
              <tr>
                <td>Anti-bribery and corruption frameworks</td>
                <td>
                  Transparent record of all external engagements, approvals, and communications —
                  supporting adequate procedures defence
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Note:</strong> Compliance mapping should be confirmed with your organisation&apos;s legal
          and compliance advisors. Antarious AI provides the evidential infrastructure; compliance
          determinations remain the responsibility of your organisation.
        </p>
      </ContentSection>

      <ContentSection
        id="retention"
        eyebrow="Section 07"
        title="Retention and data governance"
        tone="white"
      >
        <h3>How long records are kept and who controls them</h3>
        <h3>Default retention</h3>
        <p>
          Audit records are retained for a minimum of seven years from the date of creation, in line with
          common regulatory and business record-keeping requirements. Retention periods are configurable to
          meet your organisation&apos;s specific obligations.
        </p>
        <h3>Retention hierarchy</h3>
        <p>
          Where multiple retention requirements apply — for example, a business subject to both company law
          record-keeping and a sector-specific compliance requirement — Antarious AI applies the longest
          applicable retention period unless specifically instructed otherwise.
        </p>
        <h3>Data sovereignty</h3>
        <p>
          Audit records are stored in the jurisdiction specified during deployment. Organisations with data
          residency requirements can configure storage locations accordingly.
        </p>
        <h3>Access to audit data</h3>
        <p>
          Access to audit records is governed by role-based permissions configured during onboarding.
          Typical access tiers:
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Access level</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>System administrator</td>
                <td>Full read access across all records; no write or delete access</td>
              </tr>
              <tr>
                <td>Compliance / operations lead</td>
                <td>Full read access; can generate and export audit reports</td>
              </tr>
              <tr>
                <td>Department head / owner</td>
                <td>Read access scoped to their department or function</td>
              </tr>
              <tr>
                <td>Approver</td>
                <td>Read access to their own approval records</td>
              </tr>
              <tr>
                <td>External auditor (temporary)</td>
                <td>
                  Scoped read access granted for the duration of a review; access logged and revoked on
                  schedule
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          No user has write or delete access to audit records. This includes Antarious AI personnel. If
          records require correction due to a technical error (which should not occur given the write-once
          architecture), the correction process requires documented justification and produces a new linked
          record — the original is never altered.
        </p>
      </ContentSection>

      <ContentSection id="faq" eyebrow="Section 08" title="Frequently asked questions">
        <div className="faq-item">
          <p>
            <strong>How quickly is an audit record created after an action occurs?</strong>
          </p>
          <p>
            Audit records are generated in real time — at the moment each event occurs, not in batch
            processes. There is no gap between an action and its audit record.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>
              Can our internal audit team access the trail directly, or do they need to go through
              Antarious AI?
            </strong>
          </p>
          <p>
            Your internal audit team can be granted direct read access to the audit trail through the
            platform. No Antarious AI intermediary is required for routine access. For bulk exports or
            custom audit report formats, Antarious AI support is available.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>What if an audit record is needed as legal evidence?</strong>
          </p>
          <p>
            Audit records include cryptographic timestamps and hash verification that support their use as
            evidence in legal proceedings. We recommend working with your legal counsel to confirm the
            evidential requirements in your jurisdiction. Antarious AI can provide technical documentation
            of the audit architecture for legal proceedings on request.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Does the audit trail capture Freya&apos;s internal reasoning, or just the actions?</strong>
          </p>
          <p>
            Both. The full reasoning chain — what Freya analysed, what she concluded, and why — is recorded
            alongside every action. This is particularly relevant for AI Act compliance and for any
            proceeding where the basis of an AI recommendation is scrutinised.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>
              Can we integrate Antarious AI audit data with our existing audit management or GRC system?
            </strong>
          </p>
          <p>
            Yes. Audit data can be exported in JSON format for integration with external governance, risk,
            and compliance (GRC) platforms. API-based integration is available for organisations requiring
            continuous sync.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>
              Is there an alert if someone tries to access or modify audit records inappropriately?
            </strong>
          </p>
          <p>
            Yes. Attempts to access audit records outside configured permissions generate an automated alert
            to the system administrator. Attempts to modify records are blocked at the architecture level
            and logged.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Can records be deleted by a user?</strong>
          </p>
          <p>
            Operational users cannot rewrite or delete history. Access is governed by role. No permission
            level — including administrators — has write or delete access to audit records.
          </p>
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Human Approval", href: "/trust/human-approval" },
          { label: "Role-Based Control", href: "/trust/role-based-control" },
          { label: "Security", href: "/trust/security" },
          { label: "Get started free", href: "https://app.antarious.com" },
        ]}
      />
    </SitePageShell>
  );
}
