import type { Metadata } from "next";
import { createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ContentHero,
  ContentSection,
  OnThisPage,
  RelatedLinks,
  SitePageShell,
} from "@/components/site/ContentPage";

export const metadata: Metadata = createPageMetadata({
  title: "Legal & Policy",
  description: "Terms of Service, Privacy Policy, Cookie Policy, Data Processing, and Acceptable Use for Antarious AI.",
  path: "/company/legal",
  keywords: ["Antarious terms","Antarious privacy","DPA"],
});

const navItems = [
  { id: "terms", label: "Terms of Service" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "cookies", label: "Cookie Policy" },
  { id: "dpa", label: "Data Processing Agreement" },
  { id: "aup", label: "Acceptable Use Policy" },
  { id: "contact-legal", label: "Contact Legal" },
];

export default function LegalPage() {
  return (
    <SitePageShell>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Legal", path: "/company/legal" }])} />
      <ContentHero
        eyebrow="Company"
        title="Legal & Policy"
        description="The full terms, privacy notices, cookie practices, data processing commitments, and acceptable use rules that govern Antarious AI — including Freya and every associated agent, feature, and service."
        chips={["Terms", "Privacy", "Cookies", "DPA", "Acceptable use", "Contact"]}
        stats={[
          { label: "Effective date", value: "12 August 2026" },
          { label: "Governing law", value: "England & Wales" },
          { label: "Document version", value: "1.0" },
        ]}
      />

      <OnThisPage items={navItems} />

      {/* ── Terms of Service ─────────────────────────────────────────────── */}
      <ContentSection id="terms" eyebrow="Terms of Service" title="Terms of Service" tone="white">
        <p>
          <strong>Effective date:</strong> 2026-08-12 · <strong>Last updated:</strong> August 2026 ·{" "}
          <strong>Document version:</strong> 1.0
        </p>

        <h3>1. Introduction and Acceptance</h3>
        <p>
          These Terms of Service (&quot;Terms&quot;) govern access to and use of the Antarious AI
          platform, including Freya and all associated agents, features, integrations, and services
          (collectively, the &quot;Platform&quot;), provided by Antarious AI Limited
          (&quot;Antarious&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;).
        </p>
        <p>
          By accessing or using the Platform, or by signing an Order Form or Master Services Agreement
          that references these Terms, you (&quot;Customer&quot;) agree to be bound by these Terms. If
          you are accessing the Platform on behalf of an organisation, you represent that you have
          authority to bind that organisation to these Terms.
        </p>
        <p>If you do not agree to these Terms, you may not access or use the Platform.</p>

        <h3>2. Definitions</h3>
        <ul>
          <li>
            <strong>&quot;Customer&quot;</strong> means the organisation or individual that has entered
            into an agreement with Antarious to access the Platform.
          </li>
          <li>
            <strong>&quot;Customer Data&quot;</strong> means all data, content, and information submitted
            to or processed by the Platform by or on behalf of the Customer.
          </li>
          <li>
            <strong>&quot;Authorised Users&quot;</strong> means individuals authorised by the Customer to
            access and use the Platform under the Customer&apos;s account.
          </li>
          <li>
            <strong>&quot;Order Form&quot;</strong> means a written or electronic order document
            specifying the commercial terms of a Customer&apos;s access to the Platform.
          </li>
          <li>
            <strong>&quot;Services&quot;</strong> means the Platform and any associated implementation,
            configuration, training, and support services provided by Antarious.
          </li>
          <li>
            <strong>&quot;Confidential Information&quot;</strong> means any non-public information
            disclosed by one party to the other that is designated as confidential or that reasonably
            should be understood to be confidential given the nature of the information and circumstances
            of disclosure.
          </li>
        </ul>

        <h3>3. Access to the Platform</h3>

        <h3>3.1 Licence Grant</h3>
        <p>
          Subject to these Terms and payment of applicable fees, Antarious grants the Customer a limited,
          non-exclusive, non-transferable licence to access and use the Platform during the subscription
          term solely for the Customer&apos;s internal business operations and in accordance with these
          Terms.
        </p>

        <h3>3.2 Authorised Users</h3>
        <p>
          The Customer is responsible for managing access to the Platform by Authorised Users, including
          ensuring that credentials are not shared and that access is revoked promptly when an Authorised
          User departs or changes role.
        </p>

        <h3>3.3 Account Responsibility</h3>
        <p>
          The Customer is responsible for all activity that occurs under its account, including actions
          taken by Authorised Users. The Customer must notify Antarious immediately if it becomes aware of
          any unauthorised access to its account.
        </p>

        <h3>3.4 Restrictions</h3>
        <p>The Customer may not:</p>
        <ul>
          <li>
            Sublicence, resell, or make the Platform available to third parties except as explicitly
            permitted in a signed partner agreement
          </li>
          <li>Reverse engineer, decompile, or attempt to extract source code from the Platform</li>
          <li>Use the Platform in a manner that violates applicable law or these Terms</li>
          <li>
            Use the Platform to process data in categories that have not been agreed with Antarious in
            writing
          </li>
          <li>Attempt to access Platform components or data outside the Customer&apos;s configured scope</li>
        </ul>

        <h3>4. Customer Data</h3>

        <h3>4.1 Ownership</h3>
        <p>
          Customer Data remains the property of the Customer. Antarious acquires no ownership rights over
          Customer Data by virtue of processing it through the Platform.
        </p>

        <h3>4.2 Use of Customer Data</h3>
        <p>
          Antarious processes Customer Data solely to provide and improve the Services as described in
          these Terms and the Data Processing Agreement. Antarious does not use Customer Data to train AI
          models for use by other customers or for any purpose outside the scope of the Services.
        </p>

        <h3>4.3 Customer Responsibility for Data</h3>
        <p>
          The Customer is responsible for ensuring that Customer Data submitted to the Platform complies
          with applicable law, including data protection law, and that appropriate consents or legal bases
          exist for processing.
        </p>

        <h3>4.4 Data Security</h3>
        <p>
          Antarious implements security measures designed to protect Customer Data as described in the{" "}
          <a href="/trust/security" className="font-semibold text-cyan-bright hover:underline">
            Security
          </a>{" "}
          page and the Data Processing Agreement. The Customer is responsible for security within its own
          systems and networks.
        </p>

        <h3>5. Fees and Payment</h3>

        <h3>5.1 Fees</h3>
        <p>
          Fees for access to the Platform are set out in the applicable Order Form. Fees are quoted
          exclusive of applicable taxes unless otherwise stated.
        </p>

        <h3>5.2 Payment Terms</h3>
        <p>
          Unless otherwise specified in the Order Form, invoices are due within thirty (30) days of the
          invoice date. Late payments may incur interest at the rate specified in the Order Form or, if
          not specified, at the applicable statutory rate.
        </p>

        <h3>5.3 Fee Changes</h3>
        <p>
          Antarious may change fees with not less than ninety (90) days&apos; written notice prior to the
          start of a renewal term.
        </p>

        <h3>6. Confidentiality</h3>
        <p>Each party agrees to:</p>
        <ul>
          <li>Keep the other party&apos;s Confidential Information strictly confidential</li>
          <li>
            Not disclose Confidential Information to third parties without prior written consent, except to
            employees, contractors, or advisors who have a need to know and are bound by equivalent
            confidentiality obligations
          </li>
          <li>
            Use Confidential Information only for the purposes of performing obligations or exercising
            rights under these Terms
          </li>
        </ul>
        <p>
          Confidentiality obligations do not apply to information that is or becomes publicly available
          through no breach of these Terms, was already known to the receiving party, or is required to be
          disclosed by law or regulatory authority.
        </p>

        <h3>7. Intellectual Property</h3>

        <h3>7.1 Antarious IP</h3>
        <p>
          The Platform, including all software, agents, models, interfaces, and documentation, is the
          intellectual property of Antarious and its licensors. These Terms do not transfer any
          intellectual property rights to the Customer.
        </p>

        <h3>7.2 Customer IP</h3>
        <p>
          Customer Data and any Customer-specific configurations, workflows, or content remain the
          intellectual property of the Customer. These Terms do not transfer any Customer intellectual
          property rights to Antarious.
        </p>

        <h3>7.3 Feedback</h3>
        <p>
          If the Customer provides feedback or suggestions about the Platform, Antarious may use that
          feedback without restriction or obligation to the Customer.
        </p>

        <h3>8. Warranties and Disclaimers</h3>

        <h3>8.1 Antarious Warranties</h3>
        <p>Antarious warrants that:</p>
        <ul>
          <li>
            The Platform will perform materially in accordance with its documentation during the
            subscription term
          </li>
          <li>Antarious will implement reasonable security measures to protect Customer Data</li>
          <li>
            Antarious will comply with applicable data protection law in its processing of Customer Data
          </li>
        </ul>

        <h3>8.2 Customer Warranties</h3>
        <p>The Customer warrants that:</p>
        <ul>
          <li>It has the authority to enter into these Terms</li>
          <li>Its use of the Platform and submission of Customer Data complies with applicable law</li>
          <li>It will maintain appropriate security over Authorised User credentials and access</li>
        </ul>

        <h3>8.3 Disclaimers</h3>
        <p>
          Except as expressly set out in these Terms, the Platform is provided &quot;as is&quot;.
          Antarious disclaims all implied warranties, including warranties of merchantability, fitness for
          a particular purpose, and non-infringement, to the fullest extent permitted by applicable law.
        </p>

        <h3>9. Limitation of Liability</h3>

        <h3>9.1 Exclusion of Consequential Loss</h3>
        <p>
          To the fullest extent permitted by applicable law, neither party will be liable to the other for
          any indirect, incidental, special, or consequential losses, including loss of revenue, loss of
          profit, loss of data, or loss of opportunity, arising out of or in connection with these Terms.
        </p>

        <h3>9.2 Cap on Liability</h3>
        <p>
          Each party&apos;s total cumulative liability arising out of or related to these Terms, whether in
          contract, tort, or otherwise, will not exceed the total fees paid or payable by the Customer to
          Antarious in the twelve (12) months preceding the event giving rise to the claim.
        </p>

        <h3>9.3 Essential Basis</h3>
        <p>
          The limitations in this section reflect an allocation of risk that is an essential element of the
          basis of the bargain between the parties. Antarious would not provide the Platform on the terms
          set out in these Terms without these limitations.
        </p>

        <h3>10. Term and Termination</h3>

        <h3>10.1 Term</h3>
        <p>
          These Terms commence on the date the Customer first accesses the Platform and continue for the
          subscription term specified in the Order Form, unless terminated earlier in accordance with these
          Terms.
        </p>

        <h3>10.2 Termination for Cause</h3>
        <p>
          Either party may terminate these Terms immediately on written notice if the other party
          materially breaches these Terms and fails to remedy the breach within thirty (30) days of
          receiving written notice of the breach.
        </p>

        <h3>10.3 Effect of Termination</h3>
        <p>On termination:</p>
        <ul>
          <li>The Customer&apos;s access to the Platform is revoked</li>
          <li>
            Antarious will provide Customer Data in a standard exportable format within thirty (30) days of
            the termination date, if requested
          </li>
          <li>
            Following a transition period specified in the Order Form, Antarious will securely delete
            Customer Data and provide written confirmation of deletion
          </li>
          <li>
            Provisions that by their nature should survive termination (including confidentiality,
            intellectual property, limitation of liability, and governing law) will survive
          </li>
        </ul>

        <h3>11. Governing Law and Disputes</h3>
        <p>
          These Terms are governed by the laws of England and Wales. The parties submit to the exclusive
          jurisdiction of the courts of England and Wales for the resolution of any dispute arising out of
          or in connection with these Terms, subject to either party&apos;s right to seek emergency
          injunctive relief in any jurisdiction.
        </p>

        <h3>12. General</h3>

        <h3>12.1 Amendments</h3>
        <p>
          Antarious may amend these Terms with thirty (30) days&apos; notice for existing customers.
          Continued use of the Platform after the effective date of the amended Terms constitutes
          acceptance. For material changes, Antarious will seek Customer acknowledgement where required by
          applicable law.
        </p>

        <h3>12.2 Assignment</h3>
        <p>
          The Customer may not assign its rights or obligations under these Terms without Antarious&apos;s
          prior written consent. Antarious may assign these Terms in connection with a merger, acquisition,
          or sale of substantially all of its assets.
        </p>

        <h3>12.3 Entire Agreement</h3>
        <p>
          These Terms, together with the applicable Order Form, Data Processing Agreement, and any other
          documents incorporated by reference, constitute the entire agreement between the parties with
          respect to their subject matter and supersede all prior agreements.
        </p>

        <h3>12.4 Severability</h3>
        <p>
          If any provision of these Terms is found to be unenforceable, the remaining provisions will
          continue in full force and effect.
        </p>
      </ContentSection>

      {/* ── Privacy Policy ───────────────────────────────────────────────── */}
      <ContentSection id="privacy" eyebrow="Privacy Policy" title="Privacy Policy">
        <p>
          <strong>Effective date:</strong> 2026-08-12 · <strong>Last updated:</strong> August 2026
        </p>

        <h3>1. Who We Are</h3>
        <p>
          Antarious AI Limited (&quot;Antarious&quot;, &quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;) is the data controller for personal data collected through our website
          (antarious.com) and our customer-facing communications. For personal data processed within the
          Platform on behalf of our customers, Antarious acts as a data processor — in which case the
          customer is the data controller and the Data Processing Agreement governs that processing.
        </p>

        <h3>2. Personal Data We Collect</h3>

        <h3>2.1 Data You Provide to Us</h3>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Data Category</th>
                <th>Examples</th>
                <th>When Collected</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Contact information</td>
                <td>Name, job title, organisation, email address, phone number</td>
                <td>Demo requests, contact form submissions, account creation</td>
              </tr>
              <tr>
                <td>Account information</td>
                <td>Username, password (hashed), role, access level</td>
                <td>Account creation and management</td>
              </tr>
              <tr>
                <td>Communication data</td>
                <td>Content of emails, enquiries, support requests</td>
                <td>When you contact us</td>
              </tr>
              <tr>
                <td>Payment information</td>
                <td>
                  Billing contact details (payment card data is processed by our payment processor, not
                  stored by Antarious)
                </td>
                <td>Invoicing and payment processing</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.2 Data Collected Automatically</h3>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Data Category</th>
                <th>Examples</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Usage data</td>
                <td>Pages visited, features used, time on platform, actions taken</td>
                <td>Platform improvement, security monitoring</td>
              </tr>
              <tr>
                <td>Technical data</td>
                <td>IP address, browser type, device type, operating system</td>
                <td>Security and fraud prevention</td>
              </tr>
              <tr>
                <td>Cookie data</td>
                <td>Session identifiers, preference settings</td>
                <td>Platform functionality and analytics (see Cookie Policy)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.3 Data We Do Not Collect</h3>
        <p>
          Antarious does not intentionally collect sensitive personal data (special category data under
          UK/EU GDPR) through its website or commercial communications. If you believe sensitive data has
          been inadvertently submitted, please contact us at{" "}
          <a href="mailto:hello@antarious.com" className="font-semibold text-cyan-bright hover:underline">
            hello@antarious.com
          </a>
          .
        </p>

        <h3>3. How We Use Personal Data</h3>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Purpose</th>
                <th>Legal Basis</th>
                <th>Data Used</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Providing the Platform and Services</td>
                <td>Contract performance</td>
                <td>Account information, contact information</td>
              </tr>
              <tr>
                <td>Responding to enquiries and demo requests</td>
                <td>Legitimate interest / consent</td>
                <td>Contact information, communication data</td>
              </tr>
              <tr>
                <td>Account management and support</td>
                <td>Contract performance</td>
                <td>Account information, usage data</td>
              </tr>
              <tr>
                <td>Security monitoring and incident response</td>
                <td>Legitimate interest</td>
                <td>Technical data, usage data</td>
              </tr>
              <tr>
                <td>Improving the Platform</td>
                <td>Legitimate interest</td>
                <td>Usage data (anonymised or aggregated where possible)</td>
              </tr>
              <tr>
                <td>Marketing communications (where opted in)</td>
                <td>Consent</td>
                <td>Contact information</td>
              </tr>
              <tr>
                <td>Legal and regulatory compliance</td>
                <td>Legal obligation</td>
                <td>As required by applicable law</td>
              </tr>
              <tr>
                <td>Invoicing and payment</td>
                <td>Contract performance</td>
                <td>Payment and contact information</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>4. How We Share Personal Data</h3>
        <p>Antarious does not sell personal data. We share personal data only in the following circumstances:</p>
        <ul>
          <li>
            <strong>Service providers and sub-processors:</strong> We share data with third-party providers
            who support our operations (cloud infrastructure, payment processing, email delivery, security
            services). An up-to-date sub-processor register is available from{" "}
            <a href="mailto:hello@antarious.com" className="font-semibold text-cyan-bright hover:underline">
              hello@antarious.com
            </a>
            ; we notify customers of material changes as set out in the Data Processing Agreement. All
            sub-processors are bound by data processing agreements and adequate data protection standards.
          </li>
          <li>
            <strong>Business transfers:</strong> In the event of a merger, acquisition, or sale of
            substantially all assets, personal data may be transferred to the acquiring entity, subject to
            equivalent protection.
          </li>
          <li>
            <strong>Legal requirements:</strong> We may disclose personal data where required by law,
            regulation, or court order, or where necessary to protect the rights and safety of Antarious,
            its customers, or the public.
          </li>
          <li>
            <strong>With your consent:</strong> We share data with third parties where you have provided
            explicit consent to that sharing.
          </li>
        </ul>

        <h3>5. International Data Transfers</h3>
        <p>
          Where personal data is transferred outside the UK or European Economic Area, Antarious
          implements appropriate safeguards — including Standard Contractual Clauses or equivalent
          mechanisms — to ensure that data protection standards equivalent to UK/EU GDPR apply.
        </p>
        <p>
          <strong>Data residency:</strong> Production hosting regions are chosen per deployment (including
          UK and EU options). The regions that apply to your organisation are set out in your Order Form,
          Data Processing Agreement, or deployment pack.
        </p>

        <h3>6. Data Retention</h3>
        <p>
          We retain personal data for as long as necessary for the purposes set out in this policy, or as
          required by applicable law or contract. Specific retention periods:
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Data Category</th>
                <th>Retention Period</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Account data</td>
                <td>Duration of account plus two years</td>
              </tr>
              <tr>
                <td>Contact and communication data</td>
                <td>Three years from last interaction</td>
              </tr>
              <tr>
                <td>Usage and technical data</td>
                <td>Two years, or as required for security purposes</td>
              </tr>
              <tr>
                <td>Audit records (Platform)</td>
                <td>Seven years minimum (configurable per customer requirements)</td>
              </tr>
              <tr>
                <td>Payment records</td>
                <td>Seven years (legal and tax requirement)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>7. Your Rights</h3>
        <p>
          Under applicable data protection law, you have the following rights in relation to your personal
          data:
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Right</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Access</td>
                <td>Request a copy of the personal data we hold about you</td>
              </tr>
              <tr>
                <td>Rectification</td>
                <td>Request correction of inaccurate or incomplete data</td>
              </tr>
              <tr>
                <td>Erasure</td>
                <td>
                  Request deletion of your data where there is no lawful basis for continued processing
                </td>
              </tr>
              <tr>
                <td>Restriction</td>
                <td>Request that we restrict processing of your data in certain circumstances</td>
              </tr>
              <tr>
                <td>Portability</td>
                <td>
                  Receive your data in a machine-readable format where processing is based on consent or
                  contract
                </td>
              </tr>
              <tr>
                <td>Object</td>
                <td>Object to processing based on legitimate interest</td>
              </tr>
              <tr>
                <td>Withdraw consent</td>
                <td>Withdraw consent at any time where processing is consent-based</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          To exercise any of these rights, contact:{" "}
          <a href="mailto:hello@antarious.com" className="font-semibold text-cyan-bright hover:underline">
            hello@antarious.com
          </a>
        </p>
        <p>
          We will respond to valid requests within one month. Where requests are complex or numerous, we
          may extend this period by a further two months with notice.
        </p>
        <p>
          You also have the right to lodge a complaint with the relevant supervisory authority — in the UK,
          the Information Commissioner&apos;s Office (ICO) at{" "}
          <a
            href="https://ico.org.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-bright hover:underline"
          >
            ico.org.uk
          </a>
          .
        </p>
      </ContentSection>

      {/* ── Cookie Policy ────────────────────────────────────────────────── */}
      <ContentSection id="cookies" eyebrow="Cookie Policy" title="Cookie Policy" tone="white">
        <p>
          <strong>Effective date:</strong> 2026-08-12 · <strong>Last updated:</strong> August 2026
        </p>

        <h3>1. What Cookies Are</h3>
        <p>
          Cookies are small text files placed on your device when you visit a website. They are used to
          recognise your device, remember your preferences, and enable certain functionality. We also use
          similar technologies such as pixels and local storage where relevant.
        </p>

        <h3>2. Cookies We Use</h3>

        <h3>2.1 Strictly Necessary Cookies</h3>
        <p>
          These cookies are required for the website and Platform to function and cannot be disabled.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Session identifier</td>
                <td>Maintains your authenticated session</td>
                <td>Session (deleted on browser close)</td>
              </tr>
              <tr>
                <td>CSRF token</td>
                <td>Protects against cross-site request forgery</td>
                <td>Session</td>
              </tr>
              <tr>
                <td>Load balancer</td>
                <td>Routes requests to the correct server</td>
                <td>Session</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.2 Functional Cookies</h3>
        <p>
          These cookies enable enhanced functionality and personalisation. They may be set by us or by
          third-party providers.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Purpose</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Preference settings</td>
                <td>Remembers your UI preferences (e.g., language, display mode)</td>
                <td>12 months</td>
              </tr>
              <tr>
                <td>Onboarding state</td>
                <td>Tracks onboarding progress for new users</td>
                <td>30 days</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.3 Analytics and marketing cookies</h3>
        <p>
          The public marketing site at antarious.com does not set third-party analytics or advertising
          cookies. If we introduce them in future, this policy will be updated before those cookies are
          activated and, where required, we will obtain consent before non-essential cookies are set.
        </p>

        <h3>3. Managing Cookies</h3>
        <p>You can control cookies through:</p>
        <ul>
          <li>
            <strong>Our cookie preference centre:</strong> Accessible via the cookie banner on first visit
            and from the footer of our website at any time
          </li>
          <li>
            <strong>Your browser settings:</strong> Most browsers allow you to view, manage, and delete
            cookies. Note that disabling strictly necessary cookies will affect Platform functionality
          </li>
          <li>
            <strong>Opt-out tools:</strong> For analytics and marketing cookies from third-party providers,
            you may use the provider&apos;s own opt-out mechanisms
          </li>
        </ul>
      </ContentSection>

      {/* ── Data Processing Agreement ────────────────────────────────────── */}
      <ContentSection id="dpa" eyebrow="Data Processing" title="Data Processing Agreement">
        <h3>Overview</h3>
        <p>
          For all Antarious deployments where Antarious processes personal data on behalf of a Customer
          organisation, a Data Processing Agreement (DPA) is executed prior to go-live.
        </p>

        <h3>What the DPA governs</h3>
        <p>The DPA governs:</p>
        <ul>
          <li>The categories of personal data processed by Antarious on the Customer&apos;s behalf</li>
          <li>The purposes and duration of processing</li>
          <li>
            The obligations of Antarious as a data processor under UK GDPR, EU GDPR, and applicable
            national data protection law
          </li>
          <li>Security measures applied to Customer personal data</li>
          <li>
            Sub-processor arrangements, including the sub-processor list and notification of changes
          </li>
          <li>Data subject rights support procedures</li>
          <li>
            Breach notification obligations (notification to the Customer within 72 hours of confirmed
            awareness)
          </li>
          <li>Data return and deletion obligations on termination</li>
          <li>International transfer safeguards</li>
          <li>
            Audit rights — the Customer&apos;s right to audit Antarious&apos;s compliance with the DPA on
            reasonable notice
          </li>
        </ul>

        <h3>Requesting a DPA</h3>
        <p>
          The Antarious standard DPA is available on request. To request the DPA, or to submit a
          Customer&apos;s own DPA for review, contact:{" "}
          <a href="mailto:hello@antarious.com" className="font-semibold text-cyan-bright hover:underline">
            hello@antarious.com
          </a>
        </p>
        <p>
          For enterprise deployments, DPA negotiations are handled in conjunction with the customer&apos;s
          deployment engagement.
        </p>
      </ContentSection>

      {/* ── Acceptable Use Policy ────────────────────────────────────────── */}
      <ContentSection id="aup" eyebrow="Acceptable Use" title="Acceptable Use Policy" tone="white">
        <p>
          <strong>Effective date:</strong> 2026-08-12 · <strong>Last updated:</strong> August 2026
        </p>

        <h3>1. Purpose</h3>
        <p>
          This Acceptable Use Policy (&quot;AUP&quot;) sets out the rules governing use of the Antarious
          Platform by Customers and Authorised Users. It forms part of the Terms of Service.
        </p>

        <h3>2. Permitted Use</h3>
        <p>
          The Platform may be used only for lawful purposes and in accordance with the Terms of Service.
          Permitted use includes:
        </p>
        <ul>
          <li>Automating operational workflows within the Customer&apos;s organisation</li>
          <li>Processing Customer Data as described in the agreed deployment configuration</li>
          <li>Generating intelligence, drafts, and recommendations for human review and approval</li>
          <li>
            Managing the approval and execution of business operations within configured governance
            structures
          </li>
        </ul>

        <h3>3. Prohibited Use</h3>
        <p>Customers and Authorised Users may not use the Platform to:</p>

        <h3>3.1 Process prohibited data categories</h3>
        <ul>
          <li>
            Process data relating to children under 16 without explicit parental consent and Antarious
            agreement
          </li>
          <li>
            Process data in special categories (health, biometric, genetic, political, religious, etc.)
            without explicit Antarious agreement and documented legal basis
          </li>
          <li>
            Process classified information above the security classification level agreed for the
            deployment
          </li>
        </ul>

        <h3>3.2 Conduct harmful or illegal activities</h3>
        <ul>
          <li>
            Generate, distribute, or act upon content that is unlawful, defamatory, discriminatory, or
            harassing
          </li>
          <li>
            Engage in automated outreach or communications in violation of anti-spam laws (including GDPR,
            CAN-SPAM, CASL)
          </li>
          <li>Conduct or facilitate fraud, deception, or misrepresentation</li>
          <li>
            Circumvent the Platform&apos;s human approval requirements to enable unauthorised automated
            action
          </li>
        </ul>

        <h3>3.3 Compromise Platform integrity</h3>
        <ul>
          <li>
            Attempt to gain unauthorised access to any part of the Platform or any other system accessible
            through it
          </li>
          <li>
            Submit input designed to manipulate, destabilise, or exploit Freya or the agent architecture
          </li>
          <li>Use the Platform in a manner that creates disproportionate load on shared infrastructure</li>
          <li>
            Circumvent or attempt to circumvent access controls, rate limits, or security measures
          </li>
        </ul>

        <h3>3.4 Misuse intellectual property</h3>
        <ul>
          <li>
            Use the Platform to generate content that infringes third-party intellectual property rights
          </li>
          <li>
            Reproduce or distribute Antarious&apos;s proprietary platform components, documentation, or
            models outside the terms of the licence
          </li>
        </ul>

        <h3>4. Enforcement</h3>
        <p>
          Antarious reserves the right to investigate suspected violations of this AUP and to suspend or
          terminate access where a violation is confirmed or reasonably suspected. Antarious will provide
          notice where practical, except where immediate suspension is necessary to protect the Platform,
          other customers, or third parties.
        </p>
      </ContentSection>

      {/* ── Contact Legal ────────────────────────────────────────────────── */}
      <ContentSection id="contact-legal" eyebrow="Contact" title="Contact Legal">
        <p>For all legal, contractual, and policy-related enquiries:</p>
        <ul>
          <li>
            <strong>Contact:</strong>{" "}
            <a href="mailto:legal@antarious.com" className="font-semibold text-cyan-bright hover:underline">
              legal@antarious.com
            </a>
          </li>
          <li>
            <strong>General / policy:</strong>{" "}
            <a href="mailto:hello@antarious.com" className="font-semibold text-cyan-bright hover:underline">
              hello@antarious.com
            </a>
          </li>
          <li>
            <strong>Response target:</strong> Three business days
          </li>
        </ul>
        <p>
          For data subject rights requests under UK GDPR:{" "}
          <a href="mailto:hello@antarious.com?subject=Data%20Subject%20Rights%20Request" className="font-semibold text-cyan-bright hover:underline">
            hello@antarious.com
          </a>{" "}
          (subject line: Data Subject Rights Request)
        </p>
        <p>
          For security-related legal matters:{" "}
          <a href="mailto:support@antarious.com" className="font-semibold text-cyan-bright hover:underline">
            support@antarious.com
          </a>
        </p>
        <p>
          Antarious AI Limited · Legal &amp; Policy · Last reviewed: 2026-08-12
        </p>
      </ContentSection>

      <RelatedLinks
        links={[
          { label: "Security", href: "/trust/security" },
          { label: "Human approval", href: "/trust/human-approval" },
          { label: "Contact", href: "/company/contact" },
          { label: "Help Centre", href: "/resources/help-center" },
        ]}
      />
    </SitePageShell>
  );
}
