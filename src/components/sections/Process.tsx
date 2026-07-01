const steps = [
  {
    number: "1",
    heading: "New lead arrives",
    desc: "Via website, SMS, or Google — triggers instantly.",
  },
  {
    number: "2",
    heading: "Bot replies in under 30 seconds",
    desc: "Answers questions, captures details, offers time slots.",
  },
  {
    number: "3",
    heading: "Booking confirmed automatically",
    desc: "Calendar, Stripe payment, confirmation — zero input from you.",
  },
  {
    number: "4",
    heading: "Reminder sent, repeat business starts",
    desc: "Follow-ups and review requests go out on schedule.",
  },
];

function WorkflowDiagram() {
  return (
    <svg
      viewBox="0 0 500 290"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      <rect width="500" height="290" rx="10" fill="#F0EBE2" stroke="var(--color-clay)" strokeWidth="1" />
      {/* Sidebar */}
      <rect width="120" height="290" fill="#E8E2D8" />
      <rect x="12" y="18" width="50" height="7" rx="2" fill="var(--color-clay)" opacity="0.5" />
      <rect x="12" y="36" width="70" height="6" rx="2" fill="var(--color-clay)" opacity="0.3" />
      <rect x="12" y="48" width="58" height="6" rx="2" fill="var(--color-clay)" opacity="0.25" />
      <rect x="12" y="60" width="64" height="6" rx="2" fill="var(--color-clay)" opacity="0.25" />
      <rect x="12" y="72" width="52" height="6" rx="2" fill="var(--color-clay)" opacity="0.2" />
      {/* Search bar */}
      <rect x="136" y="16" width="200" height="20" rx="4" fill="var(--color-bone)" opacity="0.7" />
      <rect x="144" y="22" width="80" height="6" rx="2" fill="var(--color-clay)" opacity="0.3" />
      {/* Node: New Lead (red/vermillion) */}
      <rect x="150" y="98" width="70" height="44" rx="6" fill="var(--color-vermillion)" opacity="0.9" />
      <rect x="158" y="108" width="38" height="6" rx="2" fill="white" opacity="0.85" />
      <rect x="158" y="120" width="28" height="5" rx="2" fill="white" opacity="0.55" />
      <text x="161" y="134" fill="white" fontSize="7" fontFamily="sans-serif" opacity="0.5">Lead</text>
      {/* Arrow right */}
      <path d="M220,120 L252,120" stroke="var(--color-clay)" strokeWidth="1.5" />
      <path d="M248,116 L254,120 L248,124" stroke="var(--color-clay)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Node: SMS Reply */}
      <rect x="254" y="98" width="70" height="44" rx="6" fill="var(--color-bone)" stroke="var(--color-clay)" strokeWidth="1" />
      <rect x="262" y="108" width="28" height="6" rx="2" fill="var(--color-ink)" opacity="0.4" />
      <rect x="262" y="120" width="48" height="5" rx="2" fill="var(--color-clay)" opacity="0.35" />
      {/* Arrow to Book + Reminder */}
      <path d="M324,116 L356,100" stroke="var(--color-clay)" strokeWidth="1.5" />
      <path d="M324,124 L356,140" stroke="var(--color-clay)" strokeWidth="1.5" />
      {/* Node: Book */}
      <rect x="356" y="80" width="70" height="44" rx="6" fill="var(--color-bone)" stroke="var(--color-clay)" strokeWidth="1" />
      <rect x="364" y="90" width="32" height="6" rx="2" fill="var(--color-ink)" opacity="0.4" />
      <rect x="364" y="102" width="52" height="5" rx="2" fill="var(--color-clay)" opacity="0.3" />
      {/* Node: Reminder */}
      <rect x="356" y="136" width="70" height="44" rx="6" fill="var(--color-bone)" stroke="var(--color-clay)" strokeWidth="1" />
      <rect x="364" y="146" width="44" height="6" rx="2" fill="var(--color-ink)" opacity="0.4" />
      <rect x="364" y="158" width="36" height="5" rx="2" fill="var(--color-clay)" opacity="0.3" />
    </svg>
  );
}

export default function Process() {
  return (
    <section className="bg-bone py-24 lg:py-36 border-t border-clay/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <h2
          className="font-display font-bold text-ink leading-[0.95] mb-20 text-balance"
          style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
        >
          Runs forever.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — workflow diagram */}
          <div>
            <WorkflowDiagram />
          </div>

          {/* Right — numbered steps */}
          <div className="space-y-10">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-6">
                <div className="shrink-0 w-8 h-8 rounded-full bg-teal flex items-center justify-center">
                  <span className="font-sans text-xs font-bold text-ink">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink mb-1">
                    {step.heading}
                  </h3>
                  <p className="font-sans text-sm text-ink/55 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
