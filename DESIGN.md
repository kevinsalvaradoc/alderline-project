---
name: Alderline Exteriors
description: One company for the whole exterior, explained calmly on white with one blue.
colors:
  blue: "#0b4db8"
  blue-deep: "#093e95"
  blue-tint: "#eef3fc"
  ground: "#ffffff"
  soft: "#f6f7f9"
  muted: "#eceef2"
  ink: "#0f1216"
  ink-2: "#4a5260"
  ink-3: "#6b7280"
  line: "#e9ebef"
  line-strong: "#d6dae1"
  pending: "#fff4cf"
  pending-ink: "#6b4e00"
  destructive: "#b42318"
typography:
  display:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  section:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  card-title:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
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
  label:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  display-sm:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  display-md:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "3.2rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  section-sm:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  nav-mobile:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
  map-label:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.2
  input:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  map-note:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: "Satoshi, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  focus: "2px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "20px"
  3xl: "28px"
  full: "9999px"
spacing:
  shell-gutter: "1.25rem"
  shell-gutter-md: "2rem"
  shell-max: "1280px"
  section-y: "5rem"
  section-y-md: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.ground}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.blue-deep}"
  button-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "52px"
  button-outline-hover:
    backgroundColor: "{colors.soft}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "48px"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "52px"
  scope-pill:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  photo:
    backgroundColor: "{colors.soft}"
    rounded: "{rounded.2xl}"
  cta-panel:
    backgroundColor: "{colors.soft}"
    rounded: "{rounded.3xl}"
    padding: "64px 56px"
  feature-panel:
    backgroundColor: "{colors.blue-tint}"
    rounded: "{rounded.3xl}"
    padding: "64px 56px"
  small-panel:
    backgroundColor: "{colors.soft}"
    rounded: "{rounded.xl}"
    padding: "20px"
---

# Design System: Alderline Exteriors

## Overview

**Creative North Star: "The Quiet Estimate"**

A calm, image-led contractor site that reads like a clear written estimate: white ground, near-black ink, generous space, and one blue that marks the next action. It replaced an earlier "transit wayfinding" system (wide extrabold Archivo, 3px route lines, ringed stops, mono labels, dark enamel panels) that the client rejected as too heavy. Of that world only two traces survive, and only where order genuinely matters: the thin numbered process stepper and the schematic service-area map.

Hierarchy comes from size, weight and space, never from heavy rules or color. Surfaces alternate between white and a cool soft gray; large rounded photographs carry the warmth. Sections are separated by hairlines or a change of ground, not by bands of dark color. Every page ends with the same three actions: Instant Roof Estimate (primary blue), Request an Estimate (outline), and a call link.

**Key Characteristics:**
- White and soft-gray grounds, near-black ink, one blue (#0b4db8) used sparingly.
- Satoshi everywhere; semibold headings with -0.03em tracking, regular body.
- Generously rounded photos and panels (20px, 28px), 8px controls, full pills.
- Flat surfaces with hairline borders; soft diffuse shadows only on floating elements.
- Quiet motion: hero text is visible at first paint; scroll reveals arm only when JavaScript runs. See Motion.

## Colors

A cool, near-monochrome palette with a single saturated blue taken from the logo.

### Primary
- **Alderline Blue** (#0b4db8): primary action fill (Instant Roof Estimate), the active-nav underline, the final step of the process line, inline "Learn more" and "See all" links, check icons, focus outline, text selection, input caret.
- **Deep Blue** (#093e95): hover state of the primary button; text on selected tint (checked service option).
- **Blue Tint** (#eef3fc): quiet accent ground: check-icon discs, numbered estimator steps, open FAQ toggle, selected form option, input focus halo, the Instant Estimate feature panel and the contact estimator card.

### Neutral
- **White Ground** (#ffffff): page ground, cards, header (85% with blur), mobile CTA bar, outline buttons, inputs.
- **Soft Gray** (#f6f7f9): alternate section ground (services), CTA band, footer, small callouts, photo loading fill, outline-button hover.
- **Muted** (#eceef2): icon-button hover, skeletons, project-photo loading fill.
- **Ink** (#0f1216): headings and primary text; the secondary dark button.
- **Ink 2** (#4a5260): body copy, leads, nav links at rest.
- **Ink 3** (#6b7280): meta text, breadcrumbs, hints, footer legal line.
- **Hairline** (#e9ebef): default border, section dividers, card rings.
- **Hairline Strong** (#d6dae1): control borders, process-line connectors, link underline decoration.

### Utility
- **Pending** (#fff4cf) on **Pending Ink** (#6b4e00): highlight for `[bracketed]` client placeholders only.
- **Destructive** (#b42318): form errors.

### Named Rules
**The One Blue Rule.** Blue is for the primary action and small accents (icons, links, the active marker, the last step). It never fills a full-width band and never colors body text. Tint is the only large blue surface, and only inside a rounded panel.

**The Light Ground Rule.** No dark full-width bands. The footer is soft gray, the mobile CTA bar is white. Ink appears as text, as the secondary button, and as the active filter chip, never as a section background.

## Typography

**Display / Body Font:** Satoshi (self-hosted variable, 300 to 900, via next/font/local), sans-serif fallback.
**Mono:** Geist Mono is loaded but carries no visible role; do not introduce mono text.

**Character:** One geometric-grotesque family doing everything. Headings are semibold with tight tracking (`font-display`: -0.03em) and balanced wrapping; body is regular at a relaxed 1.625 line height with pretty wrapping.

### Hierarchy (literal sizes as used)
- **Home H1** (600, 2.6rem / sm 3.2rem / lg 3.6rem, 1.04): home hero only.
- **Page H1** (600, 2.4rem / md 3.25rem, 1.06): PageHero on service, town, about and listing pages.
- **Utility H1** (600, 2.4rem / md 3.4rem or 3rem, 1.02): contact, thank-you, 404, privacy.
- **Section H2** (600, 1.85rem / md 2.4rem, 1.12): SectionHeading and CtaBand; 1.6rem / md 2rem, tight, for the town-page subheading.
- **Card title** (600, text-2xl 1.5rem): service cards; text-xl (1.25rem) for project titles and the footer phone.
- **Quote** (500, text-xl / md 1.35rem, relaxed): the About mission quote in a soft panel.
- **Mobile menu** (600, 22px for services; 17px for sub-links; text-lg for primary links).
- **Lead** (400, text-lg 1.125rem, relaxed, ink-2, 46 to 56ch): hero intros and section leads; home hero steps up to text-xl at md.
- **Item title** (600, 1rem): point, step and process titles; FAQ question at 17px / 500.
- **Body** (400, 1rem, 1.625, ink-2, 52 to 64ch).
- **UI** (500, 15px): nav links, footer links, "Prefer to talk?" line, form labels (600), inline text links.
- **Small** (text-sm 0.875rem): breadcrumbs, hints, meta, dropdown summaries, footer column titles (600).
- **Label** (500, 13px): scope pills and the footer legal line; 13.5px in the mobile CTA bar; 11px only for the "Placeholder photo" caption.

### Named Rules
**The Weight-Not-Width Rule.** Headings are Satoshi semibold (600) at -0.03em. No extrabold, no wide axes, no uppercase.

**The No-Kicker Rule.** A heading stands alone. No eyebrow, kicker, mono label or uppercase tag above it.

## Layout

A single `shell` container: full width up to 1280px, 1.25rem side gutter, 2rem from md. Sections breathe at 5rem vertical padding, 7rem from md (py-20 / md:py-28). Heroes split into two columns at lg (1fr / 1fr or 1fr / 1.05fr, 4rem gap), text left and a large rounded photo right; they stack on mobile with text first. Content sections commonly use an asymmetric two-column grid at lg (1fr / 1.4fr or 1fr / 1.5fr): heading left (sticky for FAQs), content right. Measure is held by `max-w-2xl` blocks and 46 to 64ch paragraph limits. Service cards sit in a 2-column grid from md; projects use a 1.3fr / 1fr grid where every third item spans two rows. Below lg a fixed white CTA bar (68px plus safe area) is reserved at the bottom of the body.

## Elevation & Depth

Flat by default. Depth comes from alternating white and soft-gray grounds, 1px hairline rings, and rounded containment. Shadows are soft, wide and negative-spread, reserved for things that float.

### Shadow Vocabulary
- **Button lift** (`0 1px 2px rgba(11,77,184,0.25)`): primary blue button only.
- **Step chip** (`0 1px 2px rgba(15,18,22,0.08)`): numbered StopList disc.
- **Card hover** (`0 20px 40px -24px rgba(15,18,22,0.25)`): service cards on hover only.
- **Floating card** (`0 12px 32px -16px rgba(15,18,22,0.35)`): the service-area card over the hero photo.
- **Dropdown** (`0 24px 60px -28px rgba(15,18,22,0.22)`): Services mega menu.
- **Dialog** (`0 40px 80px -30px rgba(15,18,22,0.4)`): estimator dialog, over an ink/40 blurred backdrop.
- **Focus halo** (`0 0 0 3px var(--blue-tint)`): focused inputs.

### Named Rules
**The Flat-At-Rest Rule.** Cards and panels have no shadow at rest; shadow is a response to hover or to genuinely floating UI.

## Shapes

Generous, consistent rounding. Controls (buttons, inputs, radio cards, nav items, icon buttons) are gently rounded at 8px. Project photos and dashed empty-state boxes use 12px; the floating hero card, small callouts and the dropdown use 16px; hero and card photos, service cards, the map frame, the estimator dialog, the contact estimator card and the about quote use 20px; the large CTA and feature panels use 28px. Pills, numbered discs, check discs, FAQ toggles and the active-nav underline are fully round. Borders are always 1px hairlines; the only 2px line is the active-nav underline. Photos clip their children so hover zoom (scale 1.02 to 1.03) stays inside the corner.

## Components

### Buttons
Refined and restrained: solid, 8px, medium weight, never uppercase.
- **Sizes:** sm 40px / 14px, md 48px / 15px, lg 52px / 16px; horizontal padding 16 / 20 / 24px; 18px Phosphor bold icons.
- **Primary (blue):** Instant Roof Estimate, with ruler icon. Hover to Deep Blue.
- **Outline:** white with a Hairline Strong border; hover darkens the border to ink-3 and fills Soft Gray. Used for Request an Estimate (arrow icon) and call.
- **Ink:** default tone for standalone secondary links (estimator fallback).
- **Quiet:** ink-2 text that darkens on hover; the header phone.
- **Press:** scale 0.98 on active; 200ms expo-out transitions.
- **RouteCta pattern:** primary + outline side by side (stacked on mobile), then a 15px ink-3 line "Prefer to talk? Call ..." with an underlined ink link.

### Chips
- **Scope pills:** white, 1px hairline, full round, 13px / 500, ink-2; list what a page covers under the hero intro.
- **Service sub-links:** Soft Gray, full round, 13px / 500; hover to Blue Tint with blue text.
- **Project filters:** outline pills; active is ink fill with white text.

### Cards / Containers
- **Service card:** white, 20px, 1px hairline ring, 16:9 photo flush on top, 24 to 32px padding, 1.5rem title, blue "Learn more" with nudging arrow; whole card is the link.
- **CtaBand:** Soft Gray, 28px, 48 to 64px vertical padding, heading and lead left, RouteCta right at lg.
- **Feature panel:** same geometry on Blue Tint (Instant Estimate explainer).
- **Small callout:** Soft Gray, 16px, 20px padding, blue icon, 15px text (warranty).

### Inputs / Fields
- **Style:** white, 1px Hairline Strong, 8px, 52px tall, 17px text, ink-3 placeholder; hover border ink-3.
- **Focus:** blue border plus a 3px Blue Tint halo, no outline.
- **Radio cards:** 52px min, 8px, hairline-strong border; checked turns border blue, ground Blue Tint, text Deep Blue.
- **Error:** destructive border and a small icon line beneath; form-level error on #fdf1ef.

### Navigation
- **Header:** sticky, 64px (72px at lg), white 85% with backdrop blur and a hairline bottom. Logo left, links 15px / 500 ink-2, phone + outline + primary small buttons right.
- **Active:** link turns ink and a 2px full-round blue underline scales in beneath it.
- **Services dropdown:** 620px, 16px radius, hairline border, dropdown shadow; two columns of title + ink-3 summary items with Soft Gray hover; roofing sub-links hang off a hairline left rule.
- **Mobile:** phone and menu icon buttons (44px); full-height white sheet with 22px semibold service names, active items in blue.
- **Footer:** Soft Gray with hairline top, logo and contact block left, four link columns (14px semibold titles, 15px ink-2 links), 13px ink-3 legal line.
- **Mobile CTA bar:** fixed, white 92% with blur, hairline top; 48px call icon button, outline Request Estimate, primary Instant Roof Estimate.

### Photo
Rounded 20px figure on a Soft Gray fill, object-cover. Stock images carry a "Placeholder photo" caption: a white 85% blurred full-round pill, 11px / 500 ink-2, top-left.

### Numbered steps
- **StopList:** 32px white discs with a hairline ring and step-chip shadow, blue numeral, title and body to the right.
- **PointList:** 24px Blue Tint discs with a blue bold check; one or two columns.
- **ProcessLine:** 36px numbered discs (white with a strong hairline ring; the last step solid blue) joined by a 1px Hairline Strong connector; vertical by default, horizontal at xl for six steps or fewer.

### FAQ
Hairline-divided disclosure list, 17px / 500 questions with a 32px round Soft Gray plus/minus toggle that turns Blue Tint when open.

### Service-area map
Schematic SVG in a 20px hairline frame on a faint grid, Lake Michigan as a tint shape, two route paths (blue and ink) with ringed stops and semibold town labels; draws on scroll where supported. On mobile it becomes a vertical list with a soft blue rail.

### Placeholder text
`[Bracketed]` client placeholders render through the `Text` component as a small Pending-yellow mark with Pending Ink text (title "Waiting on client input").

## Do's and Don'ts

### Do:
- **Do** reserve Alderline Blue (#0b4db8) for the primary action and small accents: icons, inline links, the active marker, the last process step.
- **Do** set headings in Satoshi semibold (600) with -0.03em tracking and balanced wrapping, using the literal ramp above.
- **Do** separate sections with hairlines (#e9ebef) or a switch to Soft Gray (#f6f7f9).
- **Do** round controls 8px, small panels 12 to 16px, photos and cards 20px, large panels 28px, and pills fully.
- **Do** end pages with the RouteCta trio: Instant Roof Estimate, Request an Estimate, call link.
- **Do** render `[bracketed]` client placeholders through `Text` so they show as pending highlights, and keep them out of meta titles, descriptions and JSON-LD schema.
- **Do** caption every stock image with the "Placeholder photo" pill.
- **Do** animate with transform, opacity and clip-path only, gated behind prefers-reduced-motion: no-preference; follow the Motion section.

### Don't:
- **Don't** add heavy rules, 3px route lines or ringed-stop decoration outside the process line and the area map.
- **Don't** use mono or uppercase tracked labels.
- **Don't** put an eyebrow or kicker above a heading.
- **Don't** use side-stripe (border-left accent) callouts.
- **Don't** stack an icon tile above a heading.
- **Don't** add dark full-width bands; the footer and mobile bar stay light.
- **Don't** introduce a second accent color or use blue as a section background.
- **Don't** add shadows to resting cards.

## Dark theme

Light and dark are the same system with the ground inverted. The theme follows the visitor's OS by default (`next-themes`, `.dark` class on `<html>`), and a sun/moon toggle sits in the header on desktop and mobile; the choice persists across visits.

| Token | Light | Dark |
|---|---|---|
| ground | #ffffff | #0c0e12 |
| surface | #ffffff | #14171c |
| soft | #f6f7f9 | #191c22 |
| ink / ink-2 / ink-3 | #0f1216 / #4a5260 / #6b7280 | #f2f4f7 / #b3bac5 / #8f98a5 |
| line / line-strong | #e9ebef / #d6dae1 | #24282f / #353b45 |
| blue (button fill, white text) | #0b4db8 | #2f6ae0 (4.9:1 with white) |
| link (text, icons, accents) | #0b4db8 | #6aa5ff (7.8:1 on ground) |
| blue-tint | #eef3fc | #15223a |

Rules: never hard-code white or hex colors in components; use `bg-surface`, `text-ground`, `fill-surface`, `stroke-ink` and the other tokens so both themes stay correct. Use `text-link` (not `text-blue`) for colored text and icons. The header and footer logo swap to the white-ink version in dark mode.

## Motion

Motion is quiet and earned. One authored moment, one-time reveals, continuity between pages, and small feedback; nothing loops, nothing scrubs with the scrollbar. All motion is CSS (plus one tiny IntersectionObserver), lives in the Motion block of `app/globals.css`, and uses transform, opacity and clip-path only.

| Where | What | Timing |
|---|---|---|
| Hero (home and page heroes) | Headline lines rise 18px (transform only, text visible at first paint); the photo unveils with a clip-path wipe while the image settles from 1.08 scale; the home area card fades in last | 1000 to 1800ms, `--ease-out-expo`, 90ms stagger |
| Scroll reveals | `data-reveal` fades and rises 18px once; `data-reveal-stagger` does the same for direct children with a 70ms step, capped at 400ms | 800 to 900ms |
| Service-area map | Routes draw once when the map is revealed, then stops pop in order | 1500ms draw, 140ms stop step |
| Page navigation | React `<ViewTransition>` in `app/template.tsx`: old page fades out and lifts 6px, new page fades in and rises 10px; header and mobile bar hold still | 180ms out, 420ms in |
| Theme switch | Whole-document cross-fade via `startViewTransition` with the `theme` type | 360ms |
| Header | Soft shadow appears over the first 120px of scroll (scroll-driven, no JS) | scroll-linked |
| FAQ | Answers expand and collapse in height (`::details-content`, `interpolate-size`); the plus turns 45deg into a close mark | 420ms |
| Dialog | Fades and rises from 12px and 0.98 scale; backdrop fades (`@starting-style`) | 260 to 360ms |
| Mobile menu | Sheet fades and slides 8px; groups settle in with a 40ms step | 300 to 500ms |
| Navigation progress | `nextjs-toploader`: a 2px bar at the very top in `--link` (Alderline blue, lighter in dark), no spinner, no glow; also shown on the form's redirect to /thank-you via `useRouter` from `nextjs-toploader/app` | 320ms steps, `--ease-out-expo` |
| Controls | Buttons press to 0.98, arrows nudge 2px on hover, card images zoom 1.02 | 200 to 700ms |

Rules:
- Mark sections with `data-reveal` (single block) or `data-reveal-stagger` (lists and grids). Never put reveals on hero content; the hero has its own load sequence.
- Reveals only arm when the inline script in `app/layout.tsx` adds `.reveal-ready` to `<html>`. Without JavaScript, or if the observer never starts within 4s, everything stays visible.
- `prefers-reduced-motion: reduce` disables every spatial animation, reveals included; state changes stay instant and legible.
- Exit faster than entrance. No bounce or elastic easing. No parallax or scroll-jacking.
