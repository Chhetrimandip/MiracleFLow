import Link from "next/link";

import Logo from "@/components/Logo";
import PolicyLinks from "@/components/PolicyLinks";

export default function PolicyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bone text-ink">
      <header className="border-b border-clay/20">
        <Link href="/" aria-label="MiracleFlow home" className="mx-auto flex h-16 max-w-3xl items-center px-6">
          <Logo variant="full" height={26} />
        </Link>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-5 px-6 py-12 leading-relaxed sm:py-16 [&_h1]:font-display [&_h1]:text-4xl [&_h2]:pt-3 [&_h2]:font-display [&_h2]:text-xl [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </main>
      <footer className="border-t border-clay/20 px-6 py-6 text-sm">
        <div className="mx-auto max-w-3xl"><PolicyLinks /></div>
      </footer>
    </div>
  );
}
