---
name: Alderline Exteriors
description: Architectural night and logo blue. A premium exterior company, shown through night-lit homes, serif display and the logo's own blues.
colors:
  ground: "#f4f6f9"
  surface: "#ffffff"
  soft: "#e9edf3"
  ink: "#0c0f14"
  ink-2: "#444d5c"
  ink-3: "#5f6878"
  line: "#dfe4eb"
  line-strong: "#c7cfda"
  night: "#08132a"
  night-2: "#0e1d3b"
  night-line: "#1d3157"
  on-night: "#eef3fb"
  on-night-2: "#aab6cc"
  brand: "#2880f8"
  brand-ink: "#0b4fb8"
  brand-light: "#6fb1ff"
  action: "#0b57d0"
  action-hover: "#0846a8"
  destructive: "#b42318"
typography:
  display:
    fontFamily: "Gambetta, Georgia, serif"
    fontSize: "4.9rem"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  page-title:
    fontFamily: "Gambetta, Georgia, serif"
    fontSize: "4.6rem"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  section:
    fontFamily: "Gambetta, Georgia, serif"
    fontSize: "3.1rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  card-title:
    fontFamily: "Gambetta, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.2
  eyebrow:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.22em"
  lead:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  ui:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
---

# Design System: Alderline Exteriors

## Overview

A premium architectural exterior company, not a contractor template. Layout and mood follow the client's own mock (October 2026): dusk photography of high-end homes, serif display type, alternating light and dark bands. The palette is held to the logo's colors (near-black, deep navy and the bright logo blue) until the client asks otherwise. The logo is used unchanged; the reverse version sits on dark grounds.

Two grounds alternate down every page: **cool white** and **night**, a deep navy taken from the logo, so the reverse logo belongs on it. Logo blue is the only action and accent color. Every page opens on a night hero with the header floating over it.

## Colors

- **Ground** `#f4f6f9`, **white** `#ffffff` surfaces for cards and alternating sections, **soft** `#e9edf3` for image placeholders.
- **Ink** `#0c0f14` text (the logo's near-black), **ink-2** `#444d5c` body copy, **ink-3** `#5f6878` meta.
- **Night** `#08132a` bands, **night-2** `#0e1d3b` panels on night, **night-line** `#1d3157` hairlines. Text on night: **on-night** `#eef3fb`, **on-night-2** `#aab6cc`.
- **Logo blue**:
  - **action** `#0b57d0`: button fill with white text (6.4:1).
  - **action-hover** `#0846a8`.
  - **brand** `#2880f8`: the logo's bright blue, used for rules, drawn lines and icons.
  - **brand-ink** `#0b4fb8`: eyebrows and numerals on light.
  - **brand-light** `#6fb1ff`: eyebrows, rules and focus on night.
- **Dark theme**: actions switch to `#4d9bff` with navy text.

### Named rules

- **One color family.** Every action and accent is the logo blue. No second accent.
- **Alternate, do not stack.** No two night bands touch except the closing CTA band and the footer.
- **Scrims, not tints.** Photos under text get a directional navy gradient; the photo itself is never color-tinted.

## Typography

**Gambetta** (variable, regular weight 400) carries every heading and display line, numerals in lists, and the phone number in the footer. **Satoshi** carries body, UI, labels and buttons. Both are self-hosted woff2; italics are not loaded.

- Display H1: 2.6rem mobile, up to 4.9rem desktop, line-height 1.04, each line in its own mask so it can rise.
- Section titles: 2.15rem to 3.1rem, line-height 1.08.
- Eyebrow: Satoshi 12px, 600, tracking 0.22em, uppercase, preceded by a 32px hairline in the same color.
- Lead copy 18px, body 16px, line-height 1.6+, max 54 to 64ch.
- Numerals in sequences are two-digit (`01`, `02`) in Gambetta, brand.

## Layout

- `shell`: max 1320px, 20px gutters on mobile, 40px from md.
- Section rhythm: 96px mobile, 128px desktop (`py-24 md:py-32`).
- Split sections use an asymmetric grid (`0.85fr / 1.4fr`) with the heading sticky on desktop.
- Every asymmetric layout collapses to one column below `md`.

## Shapes and elevation

- Radii: 2px (`rounded-xs`) for buttons, cards, photos and inputs. Circles only for numbered steps and the FAQ toggle.
- Hairlines carry structure: `line` / `line-strong` on light, `night-line` on night.
- Shadows only on hover lift of cards and under the primary button (a blue-tinted diffuse shadow). Resting cards have none.

## Components

- **Buttons** (`components/site/button-styles.ts`): `action` (logo-blue fill), `outline` (ink hairline, fills ink on hover), `night` (on-night hairline, fills on-night on hover). Sizes 40, 48, 56px. Primary CTAs are magnetic on fine pointers.
- **Header**: transparent with light text over the hero; solid white with blur after 24px of scroll; slides away on scroll down, returns on scroll up. Services opens a full-width mega panel with four image cards.
- **Mobile menu**: full-screen night sheet that wipes down; large serif service links; estimate and call actions at the bottom.
- **Mobile bar**: fixed, Call and Request an Estimate.
- **PageHero**: night band, optional full-bleed photo with scrim and parallax, breadcrumbs, eyebrow, masked H1, lead, scope tags and actions; optional aside (area map).
- **Service cards**: white card, 4:3 photo, serif title, summary, brand "Learn more".
- **Standard pillars**: six cells in a hairline grid, Phosphor thin icons in brand.
- **Process line**: numbered circles on a vertical rule that draws itself in brand as the section scrolls.
- **Options and materials**: sticky stacked panels on night; earlier panels recede as the next arrives.
- **FAQ**: hairline-separated `details`, round toggle that fills brand when open.
- **Forms**: underline fields with uppercase labels, brand focus line, choice tiles that fill night when checked.
- **Data-gated blocks**: featured projects, before/after slider, testimonials, credentials and warranty render only when real data exists.

## Motion

GSAP (ScrollTrigger, SplitText, Flip) and Lenis, loaded after hydration (`components/motion/motion-root.tsx`). Pages declare intent with data attributes; the runtime builds the timelines.

- **First visit**: a 1.3s navy curtain with the logo rising out of a blur and a blue progress rule, then it lifts (once per session, desktop widths only, CSS only, armed by the inline script; never on phones, for ad traffic, on landing pages, without JS or under reduced motion).
- **Hero (CSS only, plays at first paint)**: every word of the H1 rises out of its own mask with a slight tilt; the photo settles from 1.12 scale and drifts against the pointer; eyebrow, copy, actions and trust bar fade up; a looping scroll cue.
- **Headings**: words rise inside masked lines (SplitText lines + words). Eyebrow hairlines draw and the letters close in.
- **Scroll**:
  - Content fades up and lists cascade.
  - Images wipe up with clip-path while the inner image settles.
  - Hero and CTA photos drift with scrubbed parallax, and the hero dims as it leaves.
  - Long quotes light up word by word as they pass.
  - Process steps fill blue as the drawn rule reaches them.
  - Service-area routes draw.
  - Material panels stack.
  - The town marquee speeds up and reverses with scroll velocity.
  - The footer wordmark rises letter by letter.
- **Interaction**:
  - Primary buttons get a shine sweep; outline buttons fill from the bottom.
  - Primary CTAs are magnetic.
  - Cards carry a pointer spotlight.
  - Footer links draw their underline.
  - Projects rearrange with Flip.
  - Pages wipe in as you navigate.
- **Smooth scroll**: Lenis lerp 0.16, wheel 1:1, native touch.
- **Easing**: `expo.out` / `cubic-bezier(0.16, 1, 0.3, 1)`; 0.9 to 1.5s for reveals, 300 to 600ms for interactive states.
- **Reduced motion and no JS**: no intro, no Lenis, static marquee, every element visible in its final state.

## Do and don't

- Do use real data only: reviews, credentials, warranty, projects and before/after appear when supplied and verified.
- Do keep the logo unchanged and use the reverse version on night.
- Do keep body text at 16px or larger and every tap target at 44px or larger.
- Don't use cream or beige grounds, a second accent color, gradients on text, or glows.
- Don't introduce a second accent color; the logo blue carries every action.
- Don't animate layout properties; transform, opacity and clip-path only.
