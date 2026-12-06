import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Data Deletion Instructions",
  description: "How to request deletion of information held by MiracleFlow, including data received from Meta.",
  alternates: { canonical: "/data-deletion" },
};

export default function DataDeletionPage() {
  return (
    <>
      <h1>Data Deletion Instructions</h1>
      <p>Use these steps to ask MiracleFlow to delete information it holds about you or your organization, including data received through a Meta integration.</p>

      <h2>Request deletion</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Open <strong>Chat with us</strong> in the bottom-right corner of this page.</li>
        <li>Write <strong>Data deletion request</strong> and provide your name, a reply email, and enough information to identify the account or records. For a Meta integration, include the business, Page, or ad account name or ID if you know it.</li>
        <li>If you are making the request for a business, tell us your role. Keep passwords, access tokens, and payment details out of the message.</li>
      </ol>
      <p>We may ask you to verify your identity or authority. After verification, we will process the request, explain any records we need to retain, and reply with the outcome.</p>

      <h2>Disconnect Meta access</h2>
      <p>You can also remove the integration from your Meta settings to revoke future access. To request deletion of information MiracleFlow already holds, follow the steps above.</p>
      <p>See our <Link href="/privacy">privacy policy</Link> for how we use information.</p>
    </>
  );
}
