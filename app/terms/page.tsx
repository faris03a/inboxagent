import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms that apply when you use InboxAgent.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="November 2026"
      intro="These terms apply when you use InboxAgent. We've kept them as short and readable as the lawyers allowed."
    >
      <h2>1. The service</h2>
      <p>
        InboxAgent reads the support channels you connect and, within the rules you configure, drafts replies, sends
        replies and takes actions in your connected tools. You decide which ticket types run automatically.
      </p>

      <h2>2. Your account</h2>
      <p>
        You&apos;re responsible for your workspace, the people you invite and the permissions you grant. Keep your
        credentials safe and tell us promptly about any unauthorised use.
      </p>

      <h2>3. Your data</h2>
      <p>
        You own your data and your customers&apos; data. You give us permission to process it only to provide the
        service, as described in our <Link href="/privacy">privacy policy</Link> and Data Processing Agreement.
      </p>

      <h2>4. Responsible use</h2>
      <ul>
        <li>Configure limits and approvals that match your own policies.</li>
        <li>Don&apos;t use the service to send spam, deceive customers or break the law.</li>
        <li>Review the agent&apos;s activity log regularly — every action is recorded there.</li>
      </ul>

      <h2>5. Trials, billing and cancellation</h2>
      <p>
        Trials last 14 days and never charge automatically. Paid plans renew monthly or yearly and can be cancelled at
        any time from settings. Usage above your plan is billed at the rates on our <Link href="/pricing">pricing page</Link>.
      </p>

      <h2>6. Availability</h2>
      <p>
        We work hard to keep InboxAgent running around the clock. Uptime commitments and service credits for the Scale
        plan are set out in its service-level agreement.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent permitted by law, our total liability is limited to the fees you paid in the twelve months before
        the claim. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>8. Changes</h2>
      <p>
        If we make material changes we&apos;ll tell you at least 30 days in advance by email. Continuing to use the
        service after that means you accept the updated terms.
      </p>
    </LegalPage>
  );
}
