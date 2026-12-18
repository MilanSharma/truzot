import AdaLegalLayout, { legalMetadata } from "@/components/AdaLegalLayout";

export const metadata = legalMetadata("privacy");

export default function AdaPrivacyPage() {
  return (
    <AdaLegalLayout title="Privacy Policy" updated="January 2026">
      <p>
        This policy covers Truzot ADA Compliance services — accessibility scans,
        audits, theme remediation, and protection plans for Shopify and
        WooCommerce stores. It does not cover other Truzot products, which have
        their own policies.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Scan requests:</strong> the store URL and work email you submit through our free-scan form, plus scan results we generate.</li>
        <li><strong>Customer information:</strong> name, email, and company details you provide when purchasing an audit or plan. Payments are processed by Stripe; we never see or store full card numbers.</li>
        <li><strong>Store access (fixes only):</strong> if you purchase remediation, we access your theme through Shopify collaborator or WooCommerce admin access you grant. We do not access customer data.</li>
        <li><strong>Communications:</strong> emails and messages you send us, kept to deliver the service.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To run your free scan and deliver the report within 24 hours.</li>
        <li>To deliver audits, remediation, and protection-plan services you purchase.</li>
        <li>To send transactional email about your scan, purchase, or project. Marketing email is opt-in; every message includes an unsubscribe path and we honor &quot;reply no&quot; opt-outs permanently.</li>
        <li>We do not sell your information or your customers&apos; data.</li>
      </ul>

      <h2>Data retention</h2>
      <p>
        Scan reports are retained while your engagement is active and for up to
        12 months afterward for follow-up. You may request deletion of your
        scan request and report at any time by emailing us.
      </p>

      <h2>Cookies</h2>
      <p>
        This site uses privacy-respecting analytics (Vercel Analytics,
        PostHog) to understand page usage. No advertising trackers.
      </p>

      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of your personal
        information at any time. EU/UK visitors may have additional rights
        under GDPR; contact us and we will respond within 30 days.
      </p>

      <h2>Contact</h2>
      <p>
        Questions or requests:{" "}
        <a href="mailto:hello@truzot.com">hello@truzot.com</a>. Truzot · S
        Jentilly Ln · Tempe, AZ 85281.
      </p>
    </AdaLegalLayout>
  );
}
