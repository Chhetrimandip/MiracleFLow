"use client";

import { useState } from "react";
import {
  MakeIcon,
  N8nIcon,
  NextJsIcon,
  PythonIcon,
  NodeJsIcon,
} from "@/components/TechIcons";

function GoogleIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M32.5 18.4c0-1.1-.1-2.1-.3-3.1H18v5.9h8.2c-.4 2-1.5 3.7-3.2 4.8v4h5.1c3-2.7 4.7-6.7 4.4-11.6z" fill="#4285F4" />
      <path d="M18 33c4 0 7.4-1.3 9.9-3.6l-5.1-4c-1.3.9-3 1.4-4.8 1.4-3.7 0-6.8-2.5-7.9-5.8H4.9v4.1C7.4 30.1 12.4 33 18 33z" fill="#34A853" />
      <path d="M10.1 21c-.3-.9-.5-1.8-.5-2.8s.2-1.9.5-2.8v-4H5c-1 2-1.6 4.2-1.6 6.5s.6 4.5 1.6 6.5l5.1-3.4z" fill="#FBBC05" />
      <path d="M18 10.4c2 0 3.8.7 5.3 2l4-4C24.4 6.2 21.4 5 18 5c-5.6 0-10.6 3-13.1 7.4l5.2 4c1.1-3.3 4.2-5.8 7.9-6z" fill="#EA4335" />
    </svg>
  );
}

function TwilioIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="16" fill="#F22F46" />
      <circle cx="13" cy="13" r="3" fill="white" />
      <circle cx="23" cy="13" r="3" fill="white" />
      <circle cx="13" cy="23" r="3" fill="white" />
      <circle cx="23" cy="23" r="3" fill="white" />
    </svg>
  );
}

function OpenAIIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="16" fill="#1A1A1A" />
      <text x="18" y="23" textAnchor="middle" fill="white" fontSize="14" fontFamily="sans-serif" fontWeight="bold">ai</text>
    </svg>
  );
}

const slides = [
  {
    icon: <GoogleIcon />,
    label: "Google Business",
    heading: "Be found. Every time.",
    desc: "We fully manage your Google Business Profile — posts, photos, review replies and Q&A — so you rank when locals search your category.",
  },
  {
    icon: <TwilioIcon />,
    label: "Twilio",
    heading: "SMS + voice. In 30 seconds.",
    desc: "We use Twilio to power your messaging automation — reply to leads, confirm bookings and send reminders via text, instantly.",
  },
  {
    icon: <N8nIcon size={40} />,
    label: "n8n / Make",
    heading: "The automation engine.",
    desc: "n8n and Make wire everything together — lead comes in, bot fires, calendar books, payment runs, reminder goes out. Zero manual steps.",
  },
  {
    icon: <PythonIcon size={36} />,
    label: "Python",
    heading: "Glue that holds it all.",
    desc: "Python runs the custom logic that off-the-shelf tools can't handle — data transforms, ML hooks, custom API bridges between every layer.",
  },
  {
    icon: <OpenAIIcon />,
    label: "OpenAI",
    heading: "AI that answers for you.",
    desc: "GPT-powered chatbots handle FAQs, qualify leads, and collect booking details — 24/7, in your business's voice.",
  },
  {
    icon: <MakeIcon size={36} />,
    label: "Make",
    heading: "Visual workflows, real results.",
    desc: "Make's no-code canvas turns complex multi-step automations into flows you can actually see and understand.",
  },
  {
    icon: <NextJsIcon size={36} />,
    label: "Next.js",
    heading: "Sites built to convert.",
    desc: "Fast, SEO-ready, mobile-first websites that turn visitors into booked appointments — not just traffic.",
  },
  {
    icon: <NodeJsIcon size={36} />,
    label: "Node.js",
    heading: "The backend that never sleeps.",
    desc: "Real-time webhooks, API integrations, and custom server logic that keeps your automations firing around the clock.",
  },
];

export default function TechStack() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-forest py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center min-h-[360px]">
          {/* Left — icon card */}
          <div className="flex items-start">
            <div className="w-60 h-60 bg-bone/5 border border-bone/10 rounded-2xl flex flex-col items-center justify-center gap-5 shrink-0">
              <div className="w-16 h-16 bg-bone/10 rounded-xl flex items-center justify-center">
                {slides[active].icon}
              </div>
              <span className="font-sans text-sm text-bone/60">
                {slides[active].label}
              </span>
            </div>
          </div>

          {/* Right — text */}
          <div>
            <h3
              className="font-display font-bold text-bone leading-[1.04] mb-5"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              {slides[active].heading}
            </h3>
            <p className="font-sans text-base text-bone/55 leading-relaxed max-w-md">
              {slides[active].desc}
            </p>
          </div>
        </div>

        {/* Dot navigation */}
        <div className="flex items-center gap-2 mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View ${slides[i].label}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-teal" : "w-1.5 bg-bone/25 hover:bg-bone/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
