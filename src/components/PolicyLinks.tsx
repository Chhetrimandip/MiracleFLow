import Link from "next/link";

export default function PolicyLinks() {
  return (
    <nav aria-label="Privacy and data" className="flex flex-wrap gap-x-5 gap-y-2">
      <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link>
      <Link href="/data-deletion" className="underline underline-offset-4">Data deletion</Link>
    </nav>
  );
}
