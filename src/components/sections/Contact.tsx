"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

interface FormState {
  name: string;
  businessType: string;
  email: string;
  phone: string;
  message: string;
}

const CALENDLY_URL = "https://calendly.com/chhetrimandip91";

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    businessType: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-forest py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — CTA copy */}
          <div className="space-y-8">
            <p className="font-sans text-xs text-teal tracking-[0.25em] uppercase">
              Ready to flow?
            </p>
            <h2
              className="font-display font-bold text-bone leading-[1.0] text-balance"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Book a free 30-minute call.
            </h2>
            <p className="font-sans text-base text-bone/55 max-w-sm leading-relaxed">
              We&apos;ll show you exactly where your leads are leaking and map out what automation looks like for your business.
            </p>

            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-teal text-ink font-sans font-semibold text-base rounded-full hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Schedule on Calendly →
            </a>

            <div className="space-y-3 pt-2">
              {[
                "30-minute discovery call",
                "We scope your specific workflow gaps",
                "Custom proposal within 48 hours",
                "Live in 7 days if you move forward",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-teal shrink-0" />
                  <span className="font-sans text-sm text-bone/50">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — message form */}
          <div>
            <p className="font-sans text-xs text-bone/40 tracking-widest uppercase mb-6">
              Or send a message
            </p>

            {submitted ? (
              <div className="border border-bone/10 p-10 flex flex-col items-start gap-4">
                <div className="w-8 h-0.5 bg-teal" />
                <h3 className="font-display text-2xl font-bold text-bone">
                  Message received.
                </h3>
                <p className="font-sans text-sm text-bone/55 leading-relaxed">
                  We&apos;ll be in touch within 24 hours. In the meantime, feel free to book a call directly.
                </p>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-teal hover:opacity-80 transition-opacity"
                >
                  Book a call →
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-sans text-xs text-bone/40 tracking-wide">
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      className="h-11 px-4 bg-transparent border border-bone/15 text-bone text-sm font-sans placeholder:text-bone/20
                                 focus:outline-none focus:border-teal transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="businessType" className="font-sans text-xs text-bone/40 tracking-wide">
                      Business type *
                    </label>
                    <input
                      id="businessType"
                      name="businessType"
                      type="text"
                      required
                      placeholder="e.g. HVAC, salon, law"
                      value={form.businessType}
                      onChange={handleChange}
                      className="h-11 px-4 bg-transparent border border-bone/15 text-bone text-sm font-sans placeholder:text-bone/20
                                 focus:outline-none focus:border-teal transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-sans text-xs text-bone/40 tracking-wide">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@business.com"
                      value={form.email}
                      onChange={handleChange}
                      className="h-11 px-4 bg-transparent border border-bone/15 text-bone text-sm font-sans placeholder:text-bone/20
                                 focus:outline-none focus:border-teal transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="font-sans text-xs text-bone/40 tracking-wide">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      className="h-11 px-4 bg-transparent border border-bone/15 text-bone text-sm font-sans placeholder:text-bone/20
                                 focus:outline-none focus:border-teal transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="font-sans text-xs text-bone/40 tracking-wide">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell us what's slipping through the cracks."
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="px-4 py-3 bg-transparent border border-bone/15 text-bone text-sm font-sans placeholder:text-bone/20
                               focus:outline-none focus:border-teal transition-colors resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 border border-bone/20 text-bone font-sans font-semibold text-sm
                             hover:bg-bone hover:text-ink active:scale-[0.98]
                             disabled:opacity-40 disabled:cursor-not-allowed
                             transition-all duration-150"
                >
                  {loading ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
