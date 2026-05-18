# Propvidhi Pitch Deck

Single-page, scroll-driven investor pitch deck. 14 slides. Built per the
`Propvidhi_Pitch_Deck_Dev_Handoff.md` spec.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit copy

All deck copy lives in `content/deck.ts`. Engineers should not edit copy
elsewhere — wire all strings through this file.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| ↓ / Space / J | Next section |
| ↑ / Shift+Space / K | Previous section |
| T | Toggle Table of Contents |
| P | Toggle Presenter Mode |
| Esc | Close overlays / exit Presenter |
| Home / End | First / Last slide |
| 1–9, 0 | Jump to slide N (0 → slide 10) |

## Deploy

```bash
npm run build
```

Then push to Vercel. Deck is statically rendered.

## Stack

- Next.js 14 (App Router)
- React 18, TypeScript strict
- Tailwind CSS 3
- Framer Motion (entrance, variants)
- GSAP + ScrollTrigger (loaded lazily inside DeckShell, used for advanced timelines)
- Lenis (smooth scroll, drives ScrollTrigger)
- Radix Dialog + Tooltip
- Fonts: Fraunces (display), Geist Sans (body), Geist Mono (data)

## Structure

```
app/                Next App Router (layout, page, OG image, globals)
components/
  shell/            DeckShell, ProgressRail, SectionNav, Footer
  primitives/       Reveal, SplitText, CountUp, Magnetic, Marquee,
                    HoverCard, KineticNumber
  visuals/          ArchitectureDiagram, FlywheelOrbit, TamSamSom,
                    UnitGridMockup, RevenueChart, RingChart,
                    DeviceFrames, WhyNowGrid
  slides/           01-cold-open ... 14-ask
content/deck.ts     Single source of truth for all copy
lib/                Utils + motion tokens
public/textures/    Grain SVG
```
