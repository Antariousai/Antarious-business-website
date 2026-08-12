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
  title: "Role-Based Control",
  description: "Who can see data, instruct Freya, and approve posts, messages, or money actions — layered roles for Antarious AI workspaces.",
  path: "/trust/role-based-control",
  keywords: ["RBAC AI","role based access","Antarious roles"],
});

const onThisPage = [
  { id: "governance-problem", label: "Governance problem" },
  { id: "role-layers", label: "Role layers" },
  { id: "permission-dimensions", label: "Six dimensions" },
  { id: "gtm-example", label: "Business / GTM example" },
  { id: "delegation", label: "Delegation" },
  { id: "failure-modes", label: "Failure modes" },
  { id: "governance-reporting", label: "Governance reporting" },
  { id: "compliance", label: "Compliance" },
  { id: "faq", label: "FAQ" },
];

export default function RoleBasedControlPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Role-Based Control", path: "/trust/role-based-control" }])} />
      <ContentHero
        eyebrow="Trust Architecture"
        title="Role-Based Control"
        description="Freya is powerful. Who can direct her, approve her work, and see your data is governed with precision — by role and responsibility, so the authority that exists in your business is also the authority that exists in your AI operations."
        chips={["Layered roles", "Six dimensions", "Bounded authority"]}
        stats={[
          { label: "Layered roles", value: "Admin, leadership, operators, view-only" },
          { label: "Six dimensions", value: "Data, initiation, approval, modes" },
          { label: "Bounded authority", value: "Thresholds & escalation by design" },
        ]}
      />

      <OnThisPage items={onThisPage} />

      <ContentSection
        id="governance-problem"
        eyebrow="Section 01"
        title="The governance problem Antarious AI solves"
        tone="white"
      >
        <h3>Why access control in AI systems is different</h3>
        <p>
          In conventional software, access control manages who can view data and who can modify it. In an
          AI operating system for small business — marketing, sales, and finance — access control must
          answer a harder set of questions.
        </p>
        <p>
          Who can instruct Freya to initiate a workflow? Who can approve the actions she prepares? Who can
          see the customer and pipeline data she is analysing? Who can modify the boundaries she operates
          within? Who can escalate decisions upward — and to whom? Who is accountable when something goes
          wrong?
        </p>
        <p>
          These questions do not have simple answers in most organisations. They reflect real authority
          structures, delegation arrangements, departmental boundaries, and governance requirements that
          vary by role, by function, and by the nature of the action being taken.
        </p>
        <p>
          Antarious AI role-based control is designed to encode those structures into the platform — so
          that the governance that exists in your business is also the governance that exists in your AI
          operations. Not approximated. Reflected with precision.
        </p>
      </ContentSection>

      <ContentSection id="role-layers" eyebrow="Section 02" title="The role architecture">
        <h3>Four foundational role layers</h3>
        <p>
          Every Antarious AI deployment is built around four foundational role layers. Within each layer,
          roles are customised to reflect the specific structures of your organisation.
        </p>

        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Layer 1 — System administration"
            body={
              <>
                <p>
                  <strong>Who this is:</strong> Technical administrators responsible for the configuration
                  and security of the Antarious AI deployment.
                </p>
                <p className="mt-2">
                  <strong>What they can do:</strong>
                </p>
                <ul>
                  <li>Configure user roles and permission sets</li>
                  <li>Manage integrations and data connections</li>
                  <li>Set system-wide parameters and Freya agent configurations</li>
                  <li>Access audit trails for system administration purposes</li>
                  <li>Manage user accounts, access grants, and revocations</li>
                </ul>
                <p className="mt-2">
                  <strong>What they cannot do:</strong>
                </p>
                <ul>
                  <li>Approve operational actions on behalf of designated approvers</li>
                  <li>Modify audit records</li>
                  <li>Access operational data outside their designated scope</li>
                  <li>Override approval requirements for external actions</li>
                </ul>
              </>
            }
          />
          <ContentCard
            title="Layer 2 — Operational leadership"
            body={
              <>
                <p>
                  <strong>Who this is:</strong> Owners, directors, CMOs, GTM leads, finance leads, and
                  equivalent senior decision-makers.
                </p>
                <p className="mt-2">
                  <strong>What they can do:</strong>
                </p>
                <ul>
                  <li>Receive and action high-authority approval requests</li>
                  <li>Access cross-functional dashboards and intelligence outputs</li>
                  <li>Configure approval thresholds and escalation rules within their authority</li>
                  <li>Commission strategic reports and briefings from Freya</li>
                  <li>Set operational priorities and workflow parameters at the leadership level</li>
                </ul>
                <p className="mt-2">
                  <strong>What they cannot do:</strong>
                </p>
                <ul>
                  <li>
                    Modify system architecture or role configurations (without administrator involvement)
                  </li>
                  <li>Access departments or functions outside their designated scope</li>
                  <li>Approve actions that require a different designated authority</li>
                </ul>
              </>
            }
          />
          <ContentCard
            title="Layer 3 — Operational users"
            body={
              <>
                <p>
                  <strong>Who this is:</strong> Team leads, marketing managers, SDRs, operations staff,
                  finance coordinators — the people doing the day-to-day work that Freya supports.
                </p>
                <p className="mt-2">
                  <strong>What they can do:</strong>
                </p>
                <ul>
                  <li>Initiate workflows within their designated scope</li>
                  <li>Review and approve actions within their authorised threshold</li>
                  <li>Access data and dashboards relevant to their function</li>
                  <li>
                    Communicate with Freya through natural language queries within their permission scope
                  </li>
                  <li>Escalate decisions that exceed their approval authority</li>
                </ul>
                <p className="mt-2">
                  <strong>What they cannot do:</strong>
                </p>
                <ul>
                  <li>Approve actions above their configured authority threshold</li>
                  <li>Access data from functions outside their scope</li>
                  <li>Modify workflow configurations or approval routing rules</li>
                  <li>View other users&apos; approval queues or decision records</li>
                </ul>
              </>
            }
          />
          <ContentCard
            title="Layer 4 — View-only and external access"
            body={
              <>
                <p>
                  <strong>Who this is:</strong> Board members, external auditors, advisors, agency
                  partners, investors under NDA, and others who require read access to specific outputs or
                  records without operational involvement.
                </p>
                <p className="mt-2">
                  <strong>What they can do:</strong>
                </p>
                <ul>
                  <li>
                    Access specified dashboards, reports, and data views within their granted scope
                  </li>
                  <li>Export records and reports within their permission level</li>
                  <li>
                    Submit queries to Freya where this is configured (for example, an advisor reviewing
                    GTM performance summaries)
                  </li>
                </ul>
                <p className="mt-2">
                  <strong>What they cannot do:</strong>
                </p>
                <ul>
                  <li>Initiate or approve any operational action</li>
                  <li>Access data outside their explicitly granted scope</li>
                  <li>Modify any system configuration or record</li>
                </ul>
              </>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="permission-dimensions"
        eyebrow="Section 03"
        title="Permission dimensions"
        tone="white"
      >
        <h3>The six dimensions of role configuration</h3>
        <p>
          Each role in Antarious AI is defined across six dimensions. Taken together, they produce a
          precise governance profile for every user — not a rough approximation of their authority, but an
          accurate reflection of what they should and should not be able to do.
        </p>

        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Dimension 1 — Data access scope"
            body={
              <>
                <p>Which data sources, dashboards, and intelligence outputs can this role see?</p>
                <p className="mt-2">Scoping options include:</p>
                <ul>
                  <li>
                    <strong>Function scope:</strong> Access limited to data from a specific department,
                    team, or business unit (marketing, sales, finance)
                  </li>
                  <li>
                    <strong>Geography scope:</strong> Access limited to a specific region, market, or
                    delivery area
                  </li>
                  <li>
                    <strong>Project scope:</strong> Access limited to a specific campaign, product line, or
                    initiative
                  </li>
                  <li>
                    <strong>Full scope:</strong> Access across all connected data sources (typically
                    reserved for owners, senior leadership, and system administrators)
                  </li>
                </ul>
                <p className="mt-2">
                  Data access can be further restricted by sensitivity classification — ensuring that
                  personally identifiable customer information, financial data, or commercially sensitive
                  intelligence is accessible only to roles with a legitimate need.
                </p>
              </>
            }
          />
          <ContentCard
            title="Dimension 2 — Workflow initiation authority"
            body={
              <>
                <p>Which workflows can this role instruct Freya to begin?</p>
                <p className="mt-2">Examples of workflow initiation boundaries:</p>
                <ul>
                  <li>
                    An SDR can initiate a prospect outreach workflow but not a campaign strategy workflow
                  </li>
                  <li>
                    A marketing manager can initiate content drafting and scheduling but not a budget
                    reallocation recommendation
                  </li>
                  <li>
                    A finance coordinator can initiate invoice reminder preparation but not system-wide
                    integration changes
                  </li>
                </ul>
                <p className="mt-2">
                  Initiation authority is defined by workflow category and can be scoped further by
                  threshold — for example, a team lead can initiate outreach campaigns up to 500 contacts;
                  above that, director or owner approval is required to initiate.
                </p>
              </>
            }
          />
          <ContentCard
            title="Dimension 3 — Approval authority"
            body={
              <>
                <p>Which actions can this role approve for execution?</p>
                <p className="mt-2">
                  Approval authority is the most governance-critical dimension. It defines:
                </p>
                <ul>
                  <li>Which action categories this role can approve</li>
                  <li>At what scale or threshold their approval is sufficient</li>
                  <li>
                    Whether their approval is final or triggers a further step in a multi-level chain
                  </li>
                </ul>
                <p className="mt-2">
                  Approval authority is always bounded upward — a role can approve within its threshold but
                  cannot grant itself additional authority. Escalation above threshold is automatic and
                  non-bypassable.
                </p>
              </>
            }
          />
          <ContentCard
            title="Dimension 4 — Freya interaction mode"
            body={
              <>
                <p>How can this role communicate with and direct Freya?</p>
                <p className="mt-2">Options include:</p>
                <ul>
                  <li>
                    <strong>Full natural language:</strong> The role can ask Freya any question and
                    instruct any workflow within their scope using conversational input
                  </li>
                  <li>
                    <strong>Structured query only:</strong> The role can submit queries using defined
                    templates or a structured interface — useful for ensuring consistency in how certain
                    roles interact with the system
                  </li>
                  <li>
                    <strong>Report and dashboard access only:</strong> The role cannot initiate queries but
                    receives scheduled outputs and has read access to dashboards
                  </li>
                </ul>
              </>
            }
          />
          <ContentCard
            title="Dimension 5 — Configuration authority"
            body={
              <>
                <p>What can this role change about how Freya operates?</p>
                <p className="mt-2">
                  Configuration authority is typically restricted to system administrators and senior
                  operational leadership. It governs:
                </p>
                <ul>
                  <li>Ability to modify workflow parameters and agent configurations</li>
                  <li>Ability to update approval routing rules and thresholds</li>
                  <li>Ability to manage integrations and data connections</li>
                  <li>
                    Ability to create, modify, or revoke other user roles (typically system administrators
                    only)
                  </li>
                </ul>
              </>
            }
          />
          <ContentCard
            title="Dimension 6 — Audit and reporting access"
            body={
              <>
                <p>What audit records and governance reports can this role access?</p>
                <p className="mt-2">
                  This dimension ensures that oversight functions — compliance leads, internal audit,
                  external reviewers, board advisors — have the access they need without that access
                  extending to operational control. It also ensures that operational users cannot access
                  the audit records of colleagues, protecting both privacy and governance integrity.
                </p>
              </>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="gtm-example"
        eyebrow="Section 04"
        title="Business / GTM team role example"
      >
        <h3>How role-based control is configured in practice</h3>
        <p>
          The table below shows a typical configuration for a growth or go-to-market team using Freya for
          marketing, sales, and related operations. Your deployment maps to your real titles and
          thresholds.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Data scope</th>
                <th>Initiation</th>
                <th>Approval authority</th>
                <th>Audit access</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>CMO</td>
                <td>All GTM functions</td>
                <td>All GTM workflows</td>
                <td>Campaign and budget authority</td>
                <td>Full GTM</td>
              </tr>
              <tr>
                <td>GTM Operations Lead</td>
                <td>All GTM functions</td>
                <td>Operational workflows</td>
                <td>Operational actions</td>
                <td>Full GTM</td>
              </tr>
              <tr>
                <td>Marketing Manager</td>
                <td>Marketing function</td>
                <td>Marketing workflows</td>
                <td>Marketing actions within threshold</td>
                <td>Marketing scope</td>
              </tr>
              <tr>
                <td>SDR Lead</td>
                <td>Sales function</td>
                <td>Outreach workflows</td>
                <td>Outreach actions within volume threshold</td>
                <td>Sales scope</td>
              </tr>
              <tr>
                <td>Agency Client (view)</td>
                <td>Client workspace</td>
                <td>None</td>
                <td>None</td>
                <td>Client reporting only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection
        id="delegation"
        eyebrow="Section 05"
        title="Delegation and temporary access"
        tone="white"
      >
        <h3>Governing authority when people are unavailable</h3>
        <p>
          Businesses do not pause when key people are on leave, in transition, or temporarily unavailable.
          Antarious AI role-based control includes structured delegation mechanisms that preserve
          governance continuity without creating permanent access exceptions.
        </p>

        <h3>Formal delegation</h3>
        <p>
          An approver with authority can formally delegate their approval role to a named deputy for a
          specified period. The delegation:
        </p>
        <ul>
          <li>
            Requires the delegating authority to specify the deputy, the scope of delegation, and the
            duration
          </li>
          <li>Is recorded in the audit trail with full detail</li>
          <li>Automatically expires at the defined end date — no manual revocation required</li>
          <li>
            Cannot exceed the delegating authority&apos;s own permission level (you cannot delegate
            authority you do not have)
          </li>
        </ul>

        <h3>Temporary elevated access</h3>
        <p>
          System administrators can grant time-bounded elevated access for specific purposes — for example,
          an external auditor requiring access during a review period, or a temporary contractor requiring
          access during a project.
        </p>
        <p>Temporary access:</p>
        <ul>
          <li>Is scoped precisely to the data and actions required</li>
          <li>Has a defined expiry that cannot be extended without a new access grant</li>
          <li>
            Is fully logged in the audit trail, including the reason for the grant and who authorised it
          </li>
          <li>Automatically revokes at expiry, with no action required from the administrator</li>
        </ul>

        <h3>Staff transitions</h3>
        <p>
          When a person leaves or changes roles, their access is revoked immediately upon role change in
          the Antarious AI system. Institutional knowledge is preserved in Freya&apos;s memory — it does
          not leave with the individual. The incoming person in the role can be granted access with their
          own defined permission profile, which may differ from their predecessor&apos;s.
        </p>
      </ContentSection>

      <ContentSection
        id="failure-modes"
        eyebrow="Section 06"
        title="What role-based control prevents"
      >
        <h3>The failure modes it is designed to eliminate</h3>
        <p>
          Role-based control in Antarious AI is not primarily about restriction — it is about ensuring that
          every action is taken by someone with the authority, context, and accountability appropriate to
          that action. The following failure modes are structurally prevented by the role architecture:
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Unauthorised workflow initiation"
            body={
              <p>
                A user cannot instruct Freya to begin a workflow outside their designated scope. Attempts
                to do so are blocked and logged — not simply declined with an error message.
              </p>
            }
          />
          <ContentCard
            title="Approval authority overreach"
            body={
              <p>
                A user cannot approve an action that exceeds their configured authority threshold. The
                system automatically escalates to the appropriate higher authority without requiring the
                original approver to redirect manually.
              </p>
            }
          />
          <ContentCard
            title="Data access beyond function"
            body={
              <p>
                A user cannot access intelligence, dashboards, or records from outside their configured
                data scope — even if they can see those scopes exist. Data isolation is enforced at the
                query level, not at the interface level.
              </p>
            }
          />
          <ContentCard
            title="Permission self-escalation"
            body={
              <p>
                No user can modify their own permissions or approve actions on their own behalf.
                Configuration authority is separated from approval authority by design, and both are
                separated from audit access.
              </p>
            }
          />
          <ContentCard
            title="Permanent access drift"
            body={
              <p>
                Temporary access arrangements expire automatically. Role configurations are reviewed at
                configurable intervals and any access that has not been actively confirmed is flagged for
                administrator review.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection
        id="governance-reporting"
        eyebrow="Section 07"
        title="Governance reporting"
        tone="white"
      >
        <h3>Visibility into how authority is being used</h3>
        <p>
          Role-based control is not only a preventive mechanism — it is a source of governance
          intelligence. Freya generates periodic governance reports for system administrators and senior
          leadership that surface:
        </p>
        <ul>
          <li>
            <strong>Active roles and permission profiles</strong> — a current map of who has what authority
            in the system
          </li>
          <li>
            <strong>Approval distribution</strong> — which roles are approving what volume and types of
            actions
          </li>
          <li>
            <strong>Escalation patterns</strong> — which action categories most frequently escalate above
            initial approval authority, and why
          </li>
          <li>
            <strong>Delegation log</strong> — all active and expired delegations within the review period
          </li>
          <li>
            <strong>Exception log</strong> — all blocked initiation attempts and access boundary encounters
          </li>
          <li>
            <strong>Dormant access alerts</strong> — roles that have not been used within a configured
            period, flagged for review
          </li>
        </ul>
        <p>
          These reports are available on demand and can be scheduled for delivery to boards, internal
          audit, or senior leadership at any frequency.
        </p>
      </ContentSection>

      <ContentSection
        id="compliance"
        eyebrow="Section 08"
        title="Compliance and framework alignment"
      >
        <p>
          References to ISO, GDPR, and similar frameworks describe how role-based controls align with those
          expectations through internal assessment — not third-party certification unless explicitly stated.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Framework</th>
                <th>Role-based control relevance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ISO 27001 — Access Control (Annex A.9)</td>
                <td>
                  Role-based access control aligned with least-privilege principle; access provisioning and
                  revocation processes documented
                </td>
              </tr>
              <tr>
                <td>UK GDPR / EU GDPR — Data minimisation</td>
                <td>
                  Data access scoped to functional necessity; no role has access to data beyond its
                  legitimate operational purpose
                </td>
              </tr>
              <tr>
                <td>EU AI Act — Human oversight requirements</td>
                <td>
                  Clear authority structures for human oversight of AI outputs; approval authority bounded
                  by role and threshold
                </td>
              </tr>
              <tr>
                <td>Sarbanes-Oxley / Internal controls</td>
                <td>
                  Separation of duties enforced by role architecture; no individual has unilateral authority
                  over both initiation and approval
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection id="faq" eyebrow="Section 09" title="Frequently asked questions" tone="white">
        <div className="faq-item">
          <p>
            <strong>How long does it take to configure roles for our organisation during deployment?</strong>
          </p>
          <p>
            Role configuration is completed as part of the onboarding engagement, typically over two to
            four weeks depending on organisational complexity. Antarious AI&apos;s implementation team
            works with your owners, IT, and operations leads to map your existing authority structures into
            the system before go-live.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Can we modify roles after deployment?</strong>
          </p>
          <p>
            Yes. Role configurations can be updated by system administrators at any time. All configuration
            changes are logged in the audit trail, including who made the change, when, and what the
            previous configuration was.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>What happens if someone needs access urgently outside their normal role?</strong>
          </p>
          <p>
            Temporary elevated access can be granted by a system administrator within minutes. The access
            is scoped, time-bounded, and fully logged. It cannot be self-granted.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Can a user see what permissions they have?</strong>
          </p>
          <p>
            Yes. Users can view a summary of their own permission profile within the platform. They cannot
            see other users&apos; profiles unless they have administrator access.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>
              How does role-based control interact with our existing SSO or identity management system?
            </strong>
          </p>
          <p>
            Antarious AI supports integration with enterprise identity providers — including Microsoft
            Active Directory, Azure AD, Google Workspace, and SAML-compliant providers — so that role
            assignments can be synchronised with your existing user management infrastructure.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>
              What if our organisation&apos;s authority structure is informal or matrix-based rather than
              hierarchical?
            </strong>
          </p>
          <p>
            Role-based control in Antarious AI is flexible enough to reflect non-hierarchical authority
            structures. Matrix approval configurations — where an action requires approval from
            representatives of two or more functions simultaneously — are fully supported.
          </p>
        </div>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Human Approval", href: "/trust/human-approval" },
          { label: "Audit Trail", href: "/trust/audit-trail" },
          { label: "Security", href: "/trust/security" },
          { label: "Get started free", href: "https://app.antarious.com" },
        ]}
      />
    </SitePageShell>
  );
}
