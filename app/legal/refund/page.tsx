import AdaLegalLayout, { legalMetadata } from "@/components/AdaLegalLayout";

export const metadata = legalMetadata("refund");

export default function AdaRefundPage() {
  return (
    <AdaLegalLayout title="Refund & Cancellation Policy" updated="January 2026">
      <h2>7-Day Audit Guarantee</h2>
      <p>
        If your $497 ADA Audit does not uncover actionable accessibility fixes
        within 7 days of delivery, email{" "}
        <a href="mailto:hello@truzot.com">hello@truzot.com</a> for a full
        refund. If the audit finds issues (which is typical), the audit fee is
        credited 100% toward your first month of a Protection plan when you
        upgrade within 30 days.
      </p>

      <h2>Remediation sprints</h2>
      <p>
        Sprint pricing is fixed and quoted upfront after your audit. If we
        cannot complete the agreed scope, you pay only for work completed to
        date. If you cancel before work begins, you pay nothing.
      </p>

      <h2>Protection &amp; Managed plans (monthly subscriptions)</h2>
      <ul>
        <li>Cancel anytime from your Stripe customer portal or by emailing us — billing stops at the end of the current period.</li>
        <li>No long-term contract and no cancellation fee.</li>
        <li>Monthly fees are not refunded for partial periods, except where required by law.</li>
      </ul>

      <h2>Free scans</h2>
      <p>
        Free scans are free — there is nothing to refund.
      </p>

      <h2>How to request a refund</h2>
      <p>
        Email <a href="mailto:hello@truzot.com">hello@truzot.com</a> with your
        order details. Approved refunds are processed through Stripe within
        5–10 business days to your original payment method.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:hello@truzot.com">hello@truzot.com</a> · Truzot · S
        Jentilly Ln · Tempe, AZ 85281.
      </p>
    </AdaLegalLayout>
  );
}
