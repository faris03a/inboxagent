import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/shared/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How InboxAgent collects, uses and protects personal data, in plain English.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="November 2026"
      intro="The short version: we process your customers' messages only to answer them on your behalf, we never sell data, and we never use it to train AI models."
    >
      <h2>Who we are</h2>
      <p>
        InboxAgent provides an AI customer-support agent for online businesses. For the customer data you connect, you
        are the controller and we act as your processor under our Data Processing Agreement.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Account details: your name, work email, company and billing information.</li>
        <li>Connected data: support conversations, order and payment metadata from the tools you authorise.</li>
        <li>Usage data: product analytics needed to run, secure and improve the service.</li>
      </ul>

      <h2>How we use it</h2>
      <p>
        To provide the service: reading tickets, drafting and sending replies, and taking the actions you enable. To
        secure it: fraud prevention, audit logs and abuse detection. To support you when you ask us to.
      </p>
      <p>
        We do not sell personal data, show ads, or use your content to train general-purpose AI models. Our model
        providers operate under zero-retention agreements.
      </p>

      <h2>Where it lives and for how long</h2>
      <p>
        Data is encrypted in transit (TLS 1.3) and at rest (AES-256), hosted in the US or, on the Scale plan, in the EU.
        You choose a retention period between 30 days and 7 years, and can delete any customer&apos;s data at any time.
      </p>

      <h2>Your rights</h2>
      <p>
        You and your customers can access, correct, export or delete personal data. Requests from your customers are
        routed to you as the controller; we help you fulfil them within the legal deadlines.
      </p>

      <h2>Sub-processors</h2>
      <p>
        We use a small number of vetted sub-processors for hosting, model inference, email delivery and payments. The
        current list is part of our <Link href="/security#pack">security pack</Link>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Use the <Link href="/security#pack">security request form</Link> and our data
        protection team will reply within one business day.
      </p>
    </LegalPage>
  );
}
