# Developer and Agent Guidelines: MiracleFlow

This document details the coding guidelines and communication rules for working with **MiracleFlow**. All developers and coding agents (e.g. Claude Code) must follow these rules when writing code or text copy.

---

## 1. Brand Voice & Copywriting Rules

We talk like a **sharp operator on your side**: plain, confident, and never hypey. We lead with the business outcome, not the tech.

### Tone & Framing
- **Calm complexity**: Automation should *sound* effortless because for the owner, it is.
- **No spa-speak**: Do not use "zen", "magic", "synergy", or other airy marketing words.
- **Outcome-focused**: Always specify *what* the owner gains (e.g., time, leads, control).

### Copywriting Comparison

| We Say (Outcome) | We Do NOT Say (Hype) |
| :--- | :--- |
| **"Stop missing leads."** | "Unlock your potential." |
| **"Booked while you sleep."** | "Experience the magic of automation." |
| **"Live in a week."** | "Begin your journey today." |

---

## 2. Front-end Architecture Rules

Our project runs on **Next.js 15 (App Router)** and **TypeScript**.

### Code Layout
- Main code lives in `src/`.
- Styling uses CSS variables mapped in `src/app/globals.css`.
- Load fonts (`Space Grotesk` and `Hanken Grotesk`) at the layout level (`src/app/layout.tsx`) using `next/font/google`.

### Style Implementation
- Custom components should reference variables:
  - Background: `var(--color-bone)`
  - Text: `var(--color-ink)`
  - Accent/CTA: `var(--color-vermillion)`
  - Divider/Border: `var(--color-clay)`
- Avoid absolute colors in tailwind or plain CSS classes. Always use the semantic theme tokens.
