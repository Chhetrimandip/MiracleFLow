import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MiracleFlow handles website, support, and Meta integration data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>This policy explains how MiracleFlow handles information from this website and the Meta integrations we operate.</p>

      <h2>Information we use</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>When you contact us, subscribe, or book a call, we use the details you enter, such as your name, email address, and message, to respond, arrange the call, or send the newsletter you requested.</li>
        <li>Our hosting and security services process request information such as IP addresses and browser details to serve the site and prevent abuse. Site features can use cookies or browser storage to work.</li>
        <li>When a business authorizes a Meta integration, we use the credentials and business data it grants access to. This can include Page and ad account identifiers, campaign and creative details, and performance metrics. We use this information to manage authorized assets and report on performance.</li>
      </ul>

      <h2>Service providers</h2>
      <p>We use hosting and security providers, Chatwoot for support chat, Calendly for bookings, Listmonk for newsletters, and Composio to connect to Meta where applicable. These services process information needed for their role.</p>

      <h2>Retention and your choices</h2>
      <p>We keep information as needed for the purposes described above, including handling requests, account administration, and applicable recordkeeping. You can unsubscribe through the link in newsletter emails. Use our <Link href="/data-deletion">data deletion instructions</Link> to request deletion or contact us about your information.</p>
    </>
  );
}
