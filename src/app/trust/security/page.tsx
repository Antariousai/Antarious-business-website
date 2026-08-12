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
  title: "Security",
  description: "Encryption, access control, organisation isolation, and security posture for Antarious AI business data.",
  path: "/trust/security",
  keywords: ["Antarious security","AI SaaS security","encryption"],
});

const onThisPage = [
  { id: "philosophy", label: "Philosophy" },
  { id: "data-protection", label: "Data protection" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "access-identity", label: "Access & identity" },
  { id: "integration", label: "Integration security" },
  { id: "vulnerability", label: "Vulnerability management" },
  { id: "monitoring", label: "Monitoring & incidents" },
  { id: "personnel", label: "Personnel security" },
  { id: "compliance", label: "Compliance posture" },
  { id: "privacy", label: "Data processing & privacy" },
  { id: "faq", label: "FAQ" },
  { id: "documentation", label: "Security documentation" },
];

export default function SecurityPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Security", path: "/trust/security" }])} />
      <ContentHero
        eyebrow="Trust Architecture"
        title="Security"
        description="Antarious AI handles marketing, sales, and finance data for real businesses. Security is not a feature layer — it is the foundation everything else is built on."
        chips={["Least privilege", "Defence in depth", "AES-256 / TLS 1.3"]}
        stats={[
          { label: "Least privilege", value: "Explicit grants, no assumed access" },
          { label: "Defence in depth", value: "Layered controls end to end" },
          { label: "Encryption", value: "AES-256 at rest, TLS 1.3 in transit" },
        ]}
      />

      <OnThisPage items={onThisPage} />

      <ContentSection
        id="philosophy"
        eyebrow="Section 01"
        title="Security philosophy"
        tone="white"
      >
        <h3>Controls that are proportionate to the stakes</h3>
        <p>
          Security architecture for business platforms is not about checking compliance boxes. It is about
          building systems that fail safely, protect the right things with proportionate controls, and give
          security teams the visibility they need to detect and respond to threats in real time.
        </p>
        <p>
          Antarious AI is built on three security principles that shape every design decision:
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="1. Least privilege by default"
            body={
              <p>
                No component of the system — user, agent, integration, or process — has access to more data
                or capability than is required for its specific function. Privilege is granted explicitly,
                not assumed.
              </p>
            }
          />
          <ContentCard
            title="2. Defence in depth"
            body={
              <p>
                No single security control is relied upon exclusively. Layered controls mean that the
                failure of any one mechanism does not create a systemic vulnerability. Access controls,
                encryption, network segmentation, monitoring, and audit are all applied together.
              </p>
            }
          />
          <ContentCard
            title="3. Transparency over obscurity"
            body={
              <p>
                Security posture is documented and auditable, not hidden. Customers, auditors, and security
                teams can verify how Antarious AI protects their data — they do not have to take our word
                for it. Detailed security documentation is available under NDA for enterprise and regulated
                business deployments.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection id="data-protection" eyebrow="Section 02" title="Data protection">
        <h3>How your data is protected at rest and in transit</h3>

        <h3>Encryption at rest</h3>
        <p>
          All data stored within the Antarious AI platform — including operational data, audit records,
          institutional memory, and user data — is encrypted at rest using AES-256, the current gold
          standard for symmetric encryption and the standard required by most enterprise and financial
          sector security frameworks.
        </p>
        <p>Encryption keys are:</p>
        <ul>
          <li>
            Managed using a dedicated key management service with hardware security module (HSM) backing
          </li>
          <li>Rotated on a defined schedule</li>
          <li>Stored separately from the data they protect</li>
          <li>Never accessible to Antarious AI personnel in plaintext form</li>
        </ul>
        <p>
          Customer-managed encryption keys (CMEK) are available for organisations with specific key
          sovereignty requirements — including businesses with regulatory obligations over their encryption
          infrastructure.
        </p>

        <h3>Encryption in transit</h3>
        <p>
          All data in transit between your systems and Antarious AI — and between Antarious AI components —
          is encrypted using TLS 1.3. Older protocol versions (TLS 1.0, TLS 1.1, SSL) are not supported.
          Certificates are managed through automated issuance and renewal to eliminate the risk of expired
          certificate vulnerabilities.
        </p>

        <h3>Data isolation</h3>
        <p>
          Customer data is logically isolated at the infrastructure level. Data from one customer
          organisation cannot be accessed by another — including through cross-tenant queries, shared
          caches, or any other vector. For high-sensitivity deployments, dedicated isolation options are
          available and confirmed during onboarding.
        </p>
      </ContentSection>

      <ContentSection
        id="infrastructure"
        eyebrow="Section 03"
        title="Infrastructure and architecture"
        tone="white"
      >
        <h3>Built on enterprise-grade infrastructure</h3>

        <h3>Cloud infrastructure</h3>
        <p>Antarious AI is deployed on enterprise-grade cloud infrastructure with the following characteristics:</p>
        <ul>
          <li>
            <strong>Availability:</strong> Infrastructure is designed for high availability with redundancy
            across availability zones. Uptime targets and service level commitments are defined in customer
            agreements.
          </li>
          <li>
            <strong>Geographic deployment:</strong> Data residency can be configured to specific geographic
            regions for customers with data sovereignty requirements. Supported regions are confirmed
            during deployment planning.
          </li>
          <li>
            <strong>Scalability:</strong> Infrastructure scales automatically to maintain performance under
            high load — including peak reporting periods, large-scale outreach campaigns, and simultaneous
            multi-team operations.
          </li>
          <li>
            <strong>Backup and recovery:</strong> Data is backed up continuously with defined recovery
            point objectives (RPO) and recovery time objectives (RTO). Backup integrity is tested on a
            regular schedule.
          </li>
        </ul>

        <h3>Network security</h3>
        <ul>
          <li>
            <strong>Network segmentation:</strong> The Antarious AI platform is segmented such that
            compromise of one component does not provide lateral access to others.
          </li>
          <li>
            <strong>Web Application Firewall (WAF):</strong> All external-facing endpoints are protected by
            a WAF configured to detect and block common attack vectors including SQL injection, cross-site
            scripting (XSS), and request forgery.
          </li>
          <li>
            <strong>DDoS protection:</strong> Infrastructure-level distributed denial-of-service protection
            is applied to all external endpoints.
          </li>
          <li>
            <strong>Private connectivity:</strong> For enterprise deployments requiring it, private network
            connectivity options (including VPN and private peering) are available as an alternative to
            public internet routing.
          </li>
        </ul>

        <h3>API security</h3>
        <p>
          All Antarious AI APIs — including those used for integration with your existing systems — are
          secured through:
        </p>
        <ul>
          <li>API key authentication with configurable rotation schedules</li>
          <li>OAuth 2.0 for user-delegated access flows</li>
          <li>Rate limiting to prevent abuse and protect system stability</li>
          <li>Request signing to verify the authenticity of API calls</li>
          <li>Scope-limited tokens that restrict what any given API credential can access</li>
        </ul>
      </ContentSection>

      <ContentSection id="access-identity" eyebrow="Section 04" title="Access control and identity">
        <h3>Who can access what, and how that is verified</h3>

        <h3>Authentication</h3>
        <p>All access to the Antarious AI platform requires authentication. Supported mechanisms:</p>
        <ul>
          <li>
            Username and password with enforced complexity requirements and breach detection (passwords
            identified in known breach datasets are flagged and reset is required)
          </li>
          <li>
            <strong>Multi-factor authentication (MFA):</strong> Required for all users. Supported factors
            include authenticator apps (TOTP), hardware security keys (FIDO2/WebAuthn), and enterprise SSO
            MFA
          </li>
          <li>
            <strong>Single Sign-On (SSO):</strong> Integration with enterprise identity providers including
            Microsoft Azure AD, Google Workspace, Okta, and SAML 2.0-compliant providers — allowing
            Antarious AI access to be governed by your existing identity infrastructure
          </li>
          <li>
            <strong>Session management:</strong> Sessions have configurable timeout periods; concurrent
            session limits can be applied by role
          </li>
        </ul>

        <h3>Privileged access</h3>
        <p>Administrative and system-level access within Antarious AI is subject to additional controls:</p>
        <ul>
          <li>
            Privileged access requires separate authentication (not elevated through a standard session)
          </li>
          <li>
            All privileged access sessions are logged in full, including commands executed and data accessed
          </li>
          <li>
            Privileged access is time-bounded — sessions automatically terminate after a configured period
          </li>
          <li>
            Just-in-time (JIT) privileged access is available for deployments requiring it —
            administrative access is granted on request, for a defined window, and automatically revoked
          </li>
        </ul>

        <h3>Third-party access</h3>
        <p>
          Where Antarious AI personnel require access to customer environments for support, maintenance, or
          incident response purposes:
        </p>
        <ul>
          <li>Access requires explicit customer authorisation</li>
          <li>All access sessions are logged and the log is available to the customer</li>
          <li>Access is scoped to the minimum required for the specific purpose</li>
          <li>No standing access to customer environments is maintained by Antarious AI personnel</li>
        </ul>
      </ContentSection>

      <ContentSection
        id="integration"
        eyebrow="Section 05"
        title="Integration security"
        tone="white"
      >
        <h3>Protecting the connections between Antarious AI and your systems</h3>
        <p>
          Antarious AI integrates with a wide range of external platforms — CRM systems, messaging tools,
          social channels, finance tools, and more. Each integration represents a data connection that must
          be secured.
        </p>

        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Credential management"
            body={
              <p>
                Integration credentials (API keys, OAuth tokens, service account credentials) are stored
                encrypted, never logged in plaintext, and rotated on a configurable schedule. They are
                accessible only to the specific Freya agent or process that requires them.
              </p>
            }
          />
          <ContentCard
            title="Minimum permission integrations"
            body={
              <p>
                Where Antarious AI connects to your external systems, it requests only the permissions
                required for its specific function. A read-only integration does not request write
                permissions. An integration that writes to a specific object in your CRM does not request
                access to unrelated objects.
              </p>
            }
          />
          <ContentCard
            title="Integration audit"
            body={
              <p>
                All data flows through integrations — both inbound and outbound — are logged. This creates
                a complete data lineage record: where data came from, when it was ingested, how it was
                processed, and where it went. This is particularly relevant for board review, finance
                audit, and regulatory evidence requirements.
              </p>
            }
          />
          <ContentCard
            title="Integration health monitoring"
            body={
              <p>
                Antarious AI continuously monitors the health and behaviour of active integrations.
                Anomalous data patterns — unexpected volumes, unusual access times, unfamiliar data shapes
                — trigger alerts to system administrators before they create data quality or security
                issues.
              </p>
            }
          />
        </div>
      </ContentSection>

      <ContentSection id="vulnerability" eyebrow="Section 06" title="Vulnerability management">
        <h3>Finding and fixing weaknesses before they are exploited</h3>

        <h3>Penetration testing</h3>
        <p>
          Antarious AI undergoes regular penetration testing by independent third-party security
          specialists. Testing covers:
        </p>
        <ul>
          <li>Application-layer security (web application, API, authentication)</li>
          <li>Infrastructure-layer security (network, cloud configuration, privilege escalation)</li>
          <li>Social engineering resilience</li>
          <li>Integration security</li>
        </ul>
        <p>
          Penetration test findings are remediated on a risk-prioritised schedule. Summaries of penetration
          test outcomes are available to enterprise customers under NDA.
        </p>

        <h3>Vulnerability scanning</h3>
        <p>
          Automated vulnerability scanning runs continuously across the Antarious AI codebase and
          infrastructure. Findings are triaged by severity:
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Severity</th>
                <th>Response target</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Critical</td>
                <td>Remediation within 24 hours</td>
              </tr>
              <tr>
                <td>High</td>
                <td>Remediation within 7 days</td>
              </tr>
              <tr>
                <td>Medium</td>
                <td>Remediation within 30 days</td>
              </tr>
              <tr>
                <td>Low</td>
                <td>Scheduled remediation in next release cycle</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>Dependency management</h3>
        <p>
          All third-party software dependencies used in the Antarious AI platform are tracked and monitored
          for disclosed vulnerabilities. Security patches for dependencies are applied on the same
          severity-tiered schedule as platform vulnerabilities.
        </p>

        <h3>Responsible disclosure</h3>
        <p>
          Antarious AI maintains a responsible disclosure programme for security researchers who identify
          vulnerabilities in the platform. Findings submitted through the programme are reviewed,
          acknowledged, and remediated in accordance with coordinated disclosure timelines.
        </p>
      </ContentSection>

      <ContentSection
        id="monitoring"
        eyebrow="Section 07"
        title="Security monitoring and incident response"
        tone="white"
      >
        <h3>Detecting, containing, and responding to security events</h3>

        <h3>Continuous security monitoring</h3>
        <p>The Antarious AI platform is monitored continuously for security events, including:</p>
        <ul>
          <li>Authentication anomalies (unusual login times, locations, or failure patterns)</li>
          <li>Access control violations and boundary encounters</li>
          <li>Data access patterns that deviate from established baselines</li>
          <li>Integration anomalies and unexpected data flows</li>
          <li>System configuration changes</li>
          <li>Privileged access session activity</li>
        </ul>
        <p>
          Security monitoring is provided through a security information and event management (SIEM) system
          with real-time alerting to the Antarious AI security team.
        </p>

        <h3>Incident response</h3>
        <p>
          In the event of a confirmed security incident affecting customer data, Antarious AI follows a
          defined incident response process:
        </p>
        <div className="mt-6 grid gap-4">
          <ContentCard
            title="Stage 1 — Detection and containment"
            body={
              <p>
                The affected system or data is isolated to prevent further exposure. This occurs within
                minutes of confirmed detection.
              </p>
            }
          />
          <ContentCard
            title="Stage 2 — Assessment"
            body={
              <p>
                The scope, nature, and impact of the incident is assessed. What data was affected? How was
                access obtained? What is the blast radius?
              </p>
            }
          />
          <ContentCard
            title="Stage 3 — Customer notification"
            body={
              <p>
                Customers whose data is affected are notified within 72 hours of confirmed incident
                detection — in line with GDPR notification requirements and ahead of most other regulatory
                timelines. Notification includes what is known at the time, what actions Antarious AI is
                taking, and what customers should do.
              </p>
            }
          />
          <ContentCard
            title="Stage 4 — Remediation"
            body={
              <p>
                The vulnerability or access vector that enabled the incident is remediated. Affected systems
                are restored from verified clean backups where necessary.
              </p>
            }
          />
          <ContentCard
            title="Stage 5 — Post-incident review"
            body={
              <p>
                A post-incident review produces a written account of the incident, root cause analysis, and
                the changes made to prevent recurrence. This report is shared with affected customers.
              </p>
            }
          />
        </div>

        <h3>Business continuity</h3>
        <p>
          Antarious AI maintains a tested business continuity plan covering infrastructure failure, data
          centre outage, and other operational disruption scenarios. Recovery time objectives are defined
          by service tier and are documented in customer agreements.
        </p>
      </ContentSection>

      <ContentSection id="personnel" eyebrow="Section 08" title="Personnel security">
        <h3>Security starts with people</h3>

        <h3>Background verification</h3>
        <p>
          All Antarious AI personnel with access to customer data or production systems undergo background
          verification appropriate to their role. This includes identity verification, employment history
          checks, and criminal record checks where legally permitted in the relevant jurisdiction.
        </p>

        <h3>Security training</h3>
        <p>
          All Antarious AI personnel complete security awareness training at onboarding and on an annual
          basis. Personnel in roles with elevated data access or security responsibility complete
          additional role-specific training.
        </p>

        <h3>Access governance</h3>
        <p>
          Antarious AI personnel access to customer systems and data is governed by the same
          least-privilege and need-to-know principles applied to customer users. Access is reviewed
          quarterly and revoked immediately upon role change or departure.
        </p>

        <h3>Confidentiality</h3>
        <p>
          All Antarious AI personnel are bound by confidentiality obligations covering customer data. These
          obligations survive the end of employment.
        </p>
      </ContentSection>

      <ContentSection
        id="compliance"
        eyebrow="Section 09"
        title="Compliance and certification posture"
        tone="white"
      >
        <h3>The frameworks that shape our security programme</h3>
        <p>
          Antarious AI&apos;s security programme is designed in alignment with recognised security
          frameworks and applicable regulatory requirements. The following reflects the current posture and
          ongoing certification activity.
        </p>
        <p>
          Except where status explicitly says certification is issued, descriptions of ISO, NCSC, SOC 2, or
          other standards reflect internal alignment, mapping, or assessment — not an independent
          auditor&apos;s certificate.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Framework / standard</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ISO/IEC 27001 — Information Security Management</td>
                <td>Programme aligned; certification in progress</td>
              </tr>
              <tr>
                <td>SOC 2 Type II — Security, Availability, Confidentiality</td>
                <td>Assessment in progress</td>
              </tr>
              <tr>
                <td>UK GDPR / EU GDPR</td>
                <td>Compliant by design; Data Processing Agreements (DPAs) available</td>
              </tr>
              <tr>
                <td>UK Cyber Essentials</td>
                <td>Aligned; certification in progress</td>
              </tr>
              <tr>
                <td>NCSC Cloud Security Principles</td>
                <td>
                  Self-assessed against all 14 principles; detailed mapping available under NDA for
                  enterprise due diligence
                </td>
              </tr>
              <tr>
                <td>NIST Cybersecurity Framework</td>
                <td>
                  Programme mapped to CSF core functions: Identify, Protect, Detect, Respond, Recover
                </td>
              </tr>
              <tr>
                <td>EU AI Act — Security requirements for AI systems</td>
                <td>Design aligned with transparency, robustness, and cybersecurity requirements</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Detailed compliance documentation, including control mappings, is available to enterprise
          customers under NDA as part of the security due diligence process.
        </p>
      </ContentSection>

      <ContentSection
        id="privacy"
        eyebrow="Section 10"
        title="Data processing and privacy"
      >
        <h3>How personal data is handled within the platform</h3>

        <h3>Data Processing Agreements</h3>
        <p>
          For all deployments where Antarious AI processes personal data on behalf of a customer
          organisation, a Data Processing Agreement (DPA) is executed prior to go-live. The DPA defines:
        </p>
        <ul>
          <li>The categories of personal data processed</li>
          <li>The purposes and legal bases for processing</li>
          <li>The obligations of Antarious AI as a data processor</li>
          <li>Sub-processor details and commitments</li>
          <li>Data subject rights support procedures</li>
          <li>Breach notification obligations</li>
        </ul>

        <h3>Sub-processors</h3>
        <p>
          Antarious AI uses a limited number of sub-processors for infrastructure and operational purposes.
          A current list of sub-processors is maintained and made available to customers. Customers are
          notified of changes to the sub-processor list in advance.
        </p>

        <h3>Data minimisation</h3>
        <p>
          Antarious AI processes only the data necessary for the functions your organisation has
          configured. Data that is not required for a specific agent or workflow is not ingested, stored,
          or processed.
        </p>

        <h3>Right to erasure and data portability</h3>
        <p>
          Antarious AI supports data subject rights requests under applicable data protection law,
          including the right to erasure and the right to data portability. Processes for submitting and
          fulfilling such requests are defined in the DPA; contact{" "}
          <a href="mailto:hello@antarious.com">hello@antarious.com</a>.
        </p>
      </ContentSection>

      <ContentSection id="faq" eyebrow="Section 11" title="Frequently asked questions" tone="white">
        <div className="faq-item">
          <p>
            <strong>Where is our data stored geographically?</strong>
          </p>
          <p>
            Data residency is configured during deployment. Supported regions are confirmed during
            pre-deployment planning. High-sensitivity deployments can be configured for specific
            jurisdictions to meet data sovereignty requirements.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Can we conduct our own security assessment of the Antarious AI platform?</strong>
          </p>
          <p>
            Yes. Enterprise customers can request a security review engagement, including access to
            detailed technical documentation, compliance evidence, and in some cases a scoped penetration
            test of the customer-specific deployment. Contact your account team to initiate a security
            review.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Does Antarious AI use our data to train AI models?</strong>
          </p>
          <p>
            No. Customer data is not used to train Antarious AI models or shared with third parties for
            model training purposes. This commitment is documented in the DPA.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>What happens to our data if we end our contract with Antarious AI?</strong>
          </p>
          <p>
            Upon contract termination, customers can export their data in standard formats. Following a
            defined transition period (specified in the customer agreement), data is securely deleted from
            Antarious AI systems. Deletion is confirmed in writing.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>How are security vulnerabilities disclosed to customers?</strong>
          </p>
          <p>
            Vulnerabilities that affect customer security posture or data are communicated directly to
            affected customers through secure channels, with clear information about the vulnerability, its
            impact, and the remediation taken or required.
          </p>
        </div>
        <div className="faq-item">
          <p>
            <strong>Is Antarious AI available for on-premises or private cloud deployment?</strong>
          </p>
          <p>
            Private cloud and dedicated deployment options are available for enterprise customers with
            specific infrastructure requirements. Contact{" "}
            <a href="mailto:sales@antarious.com">sales@antarious.com</a> to discuss deployment architecture
            options.
          </p>
        </div>
      </ContentSection>

      <ContentSection
        id="documentation"
        eyebrow="Section 12"
        title="Requesting security documentation"
      >
        <h3>For due diligence, procurement, and audit purposes</h3>
        <p>
          Antarious AI provides the following security documentation to qualified enterprise customers as
          part of a security due diligence engagement:
        </p>
        <ul>
          <li>Security Architecture Overview</li>
          <li>Data Flow Diagrams</li>
          <li>Penetration Test Summary (most recent, redacted)</li>
          <li>Compliance Control Mapping (ISO 27001, NCSC Cloud Principles, NIST CSF)</li>
          <li>Sub-Processor List</li>
          <li>Data Processing Agreement (standard form)</li>
          <li>Business Continuity and Disaster Recovery Summary</li>
          <li>Incident Response Process Documentation</li>
        </ul>
        <p>
          To request security documentation, contact:{" "}
          <a href="mailto:support@antarious.com">support@antarious.com</a>
        </p>
        <p>
          For procurement and due diligence questionnaires, please submit through the same channel with
          your organisation&apos;s questionnaire attached. Standard questionnaire turnaround is five
          business days.
        </p>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Human Approval", href: "/trust/human-approval" },
          { label: "Audit Trail", href: "/trust/audit-trail" },
          { label: "Role-Based Control", href: "/trust/role-based-control" },
          { label: "Get started free", href: "https://app.antarious.com" },
        ]}
      />
    </SitePageShell>
  );
}
