const testimonials = [
  {
    quote:
      "By default, no neighborhood plumber gets the next lead on Google. They called us at 8pm — we replied at 8:01.",
    attribution: "Home services client",
  },
  {
    quote:
      "They texted at 4am. The bot captured their details, offered time slots, and booked them. I woke up to a confirmed appointment.",
    attribution: "HVAC contractor",
  },
  {
    quote:
      "A competitor had a better website. Now we reply faster, rank higher, and book more — without touching a phone.",
    attribution: "Local law firm",
  },
];

export default function Problem() {
  return (
    <section className="bg-forest py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <h2
          className="font-display font-bold text-bone/90 leading-[1.04] text-balance mb-16 max-w-3xl"
          style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)" }}
        >
          Most small businesses lose their best leads in the first 3 minutes.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {testimonials.map((t) => (
            <div
              key={t.attribution}
              className="bg-bone/5 border border-bone/10 p-8 flex flex-col gap-6"
            >
              <p className="font-sans text-sm text-bone/60 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <span className="font-sans text-xs text-teal tracking-widest uppercase">
                {t.attribution}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
