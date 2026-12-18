import AdaLegalLayout, { legalMetadata } from "@/components/AdaLegalLayout";

export const metadata = legalMetadata("terms");

export default function AdaTermsPage() {
  return (
    <AdaLegalLayout title="Terms of Service" updated="January 2026">
      <h2>Services</h2>
      <p>
        Truzot ADA Compliance provides: free automated WCAG 2.2 AA scans of
        publicly accessible store pages; fixed-price accessibility audits;
        fixed-price theme remediation sprints; and monthly protection plans
        (automated re-scans, fix PRs on preview themes, conformance evidence
        logs). Services are offered for Shopify and WooCommerce stores; other
        platforms are quoted per engagement.
      </p>

      <h2>Free scans</h2>
      <p>
        Free scan reports are provided as-is for informational purposes. An
        automated scan detects a subset of WCAG issues (typically 30–50% of
        what a manual audit finds) and does not constitute a compliance
        certification or legal advice.
      </p>

      <h2>Paid services</h2>
      <ul>
        <li><strong>ADA Audit ($497 one-time):</strong> automated scan plus manual keyboard and screen-reader testing, a prioritized remediation plan, and a walkthrough call. The $497 is credited toward your first month of a Protection plan if you upgrade within 30 days.</li>
        <li><strong>Remediation sprint:</strong> fixed-price theme fixes delivered on an unpublished preview/duplicate theme. Quoted upfront after your audit; typical range $500–$1,500 for targeted fixes and $1,500–$5,000 for full-theme remediation.</li>
        <li><strong>Protection plans ($299–$599/month):</strong> billed monthly via Stripe, cancel anytime. We never modify your live theme without your approval.</li>
      </ul>

      <h2>Not legal advice</h2>
      <p>
        Truzot is an engineering firm, not a law firm. Our scans, reports, and
        remediation reduce WCAG barriers and document a remediation program,
        but we do not guarantee that your site will not be subject to an ADA
        demand letter or lawsuit, and nothing on this site is legal advice.
        Consult qualified counsel for legal questions.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Provide accurate store URLs and contact information.</li>
        <li>Grant theme access only through official collaborator/admin channels.</li>
        <li>Review and approve all changes before publishing to your live store.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        Code fixes we deliver are licensed to you for use on your store.
        Our scanner, reports format, and site content remain Truzot
        property.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Truzot&apos;s total liability
        for any claim relating to these services is limited to the amount you
        paid us in the 12 months preceding the claim.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:hello@truzot.com">hello@truzot.com</a> · Truzot · S
        Jentilly Ln · Tempe, AZ 85281.
      </p>
    </AdaLegalLayout>
  );
}
