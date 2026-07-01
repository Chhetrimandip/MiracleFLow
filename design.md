# Design System Guidelines: MiracleFlow

This document defines the design tokens, typography, layout style, and logo constraints for **MiracleFlow**. All developers, coding agents, and designers must adhere to these specifications.

---

## 1. Color Palette

Our colors reflect a clean, solid, operational feel. The canvas is warm (paper/bone), text is stark ink, and vermillion is used sparingly for accents.

| Token Name | Hex Code | Usage |
| :--- | :--- | :--- |
| **Ink** | `#1C1714` | Primary body text, main headings, dark backgrounds, and solid wordmarks. |
| **Vermillion** | `#EE4A24` | Accent only (automation node, critical CTAs, active status). Use sparingly. |
| **Clay** | `#DBCD8D` | Dividers, muted borders, card strokes, and secondary/subtle fills. |
| **Bone** | `#F4EFE6` | Primary canvas/page background. Gives a premium, tactile paper feel. |

### Alternate/Sub-brand Palette ("Signal Lime" Sanctioned)
- **Dark Ink**: `#15171B`
- **Signal Lime**: `#C4F042`
- **Medium Clay**: `#3A3D42`
- **Light Bone**: `#F1F2EE`

---

## 2. Typography

We use two modern, geometric sans-serif typefaces from Google Fonts:

1. **Display & Headings**: `Space Grotesk`
   - Used for main headlines, hero sections, wordmarks, and subheaders.
   - Character: Tech-forward, structured, geometric, confident.
2. **Body & UI**: `Hanken Grotesk`
   - Used for body copy, buttons, labels, and captions.
   - Character: Highly legible, clean, neutral, premium.

---

## 3. The Logo Specification

The MiracleFlow logo represents a converging process:

- **Concept**: Three manual streams (curved SVG paths) converge into a single automation node, then flow onward as a single smooth, straight channel.
- **Node**: A solid circle representing the moment of automation. **This is the only place the Vermillion accent color (`#EE4A24`) is allowed on the logo.**
- **Output Channel**: A thick, straight horizontal line in Ink (`#1C1714`) or Clay (`#DBCD8D`).
- **Wordmark**: Written in `Space Grotesk` using the **Ink** color.

### Clear Space
- Keep a margin equal to the node's diameter ($x$) on all sides. No other elements, type, or borders may enter this zone.

### Minimum Sizes
- **Full Lockup**: `120px` wide.
- **Symbol Only**: `24px` wide.

---

## 4. Design & Motion Principles

- **Smooth Flow**: Transitions must feel frictionless. Use custom cubic-bezier animations or Framer Motion springs for transitions.
- **No Heavy Effects**: Do not add shadows, glows, or gradients to the logo or solid shapes unless explicitly permitted. Keep the styling flat, clean, and print-like.
- **High Contrast**: Ensure text sits on appropriate backgrounds (Ink text on Bone background; light text on Ink background). Never place Vermillion on low-contrast backings.
