import Link from "next/link";

import Logo from "@/components/Logo";
import PolicyLinks from "@/components/PolicyLinks";

export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen flex flex-col bg-bone">
      {/* Nav */}
      <header className="border-b border-clay/20">
        <div className="max-w-[1100px] mx-auto h-[62px] flex items-center justify-between px-6 sm:px-14">
          <Link href="/" aria-label="MiracleFlow home">
            <Logo variant="full" height={26} />
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/blog"
              className="font-display font-medium text-sm text-ink/70 hover:text-ink transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/#section-cta"
              className="inline-flex items-center border border-ink/30 text-ink font-display font-medium text-xs py-2 px-5 rounded-full hover:bg-ink hover:text-bone hover:border-ink transition-all duration-200"
            >
              Book a free call
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-ink border-t border-clay/10 px-6 sm:px-14 py-8 flex flex-col sm:flex-row items-center justify-between text-xs text-clay/30 mt-20">
        <Link href="/" className="flex items-center gap-3">
          <Logo variant="symbol" height={19} scheme="dark" />
          <span className="font-display font-medium uppercase tracking-wider text-[13px] text-clay/60">
            MiracleFlow
          </span>
        </Link>
        <div className="my-4 text-clay/75 sm:my-0"><PolicyLinks /></div>
        <span>
          &copy; {new Date().getFullYear()} MiracleFlow. All rights reserved.
        </span>
      </footer>
    </div>
  );
}
