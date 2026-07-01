import Logo from "@/components/Logo";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-bone/95 backdrop-blur-sm border-b border-clay/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 h-16 flex items-center justify-between">
        <Logo variant="full" height={26} scheme="light" className="scale-90 sm:scale-100 origin-left" />
        <a
          href="#section-cta"
          className="font-sans text-xs sm:text-sm font-medium text-ink border border-ink/30 rounded-full px-3.5 py-1.5 sm:px-5 sm:py-2 hover:bg-ink hover:text-bone transition-colors duration-150 shrink-0 whitespace-nowrap"
        >
          Book a free call
        </a>
      </nav>
    </header>
  );
}
