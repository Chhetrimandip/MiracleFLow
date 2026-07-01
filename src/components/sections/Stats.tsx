const stats = [
  {
    value: "2",
    unit: "×",
    label: "more leads captured",
    sub: "vs. before MiracleFlow",
  },
  {
    value: "45",
    unit: "%",
    label: "faster first response",
    sub: "average lead reply time",
  },
  {
    value: "7",
    unit: " days",
    label: "average time to go live",
    sub: "from zero to automated",
  },
];

export default function Stats() {
  return (
    <section className="bg-bone py-4 border-t border-clay/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`bg-teal/10 px-10 py-14 flex flex-col gap-4 ${
                i > 0 ? "border-t md:border-t-0 md:border-l border-teal/20" : ""
              } ${i === 1 ? "md:ring-1 md:ring-teal/20" : ""}`}
            >
              <p className="font-display font-bold text-teal/80 leading-none">
                <span style={{ fontSize: "clamp(3.5rem, 8vw, 5.5rem)" }}>
                  {stat.value}
                </span>
                <span className="text-3xl">{stat.unit}</span>
              </p>
              <div>
                <p className="font-sans text-sm text-ink/70 font-medium">
                  {stat.label}
                </p>
                <p className="font-sans text-xs text-ink/40 mt-0.5">
                  {stat.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
