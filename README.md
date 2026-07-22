# ANG — Homepage Concept 4 "Cross-Section" (award-direction concept)

An original concept, not modelled on any reference site, built around ANG's
own product truth: panels are layered materials. The whole homepage
narrative and its signature interactions are built on "revealing what's
inside the panel," both literally (exploded-layer hero) and structurally
(drag comparisons, scroll-drawn manufacturing path).

## Signature interactions

- **Exploded-layer scroll hero** (`ExplodedHero.tsx`) — three panel layers
  separate and reassemble as you scroll, using Framer Motion's
  `useScroll`/`useTransform` bound to a pinned section.
- **Draggable MDF vs. PVC comparison slider** (`ComparisonSlider.tsx`) —
  pointer- and keyboard-operable clip-path reveal.
- **Drag-to-explore finish strip** (`SampleStrip.tsx`) — native touch
  scroll + custom pointer-drag on desktop.
- **Scroll-drawn manufacturing path** (`ManufacturingPath.tsx`) — an SVG
  line whose `pathLength` animates with scroll progress.
- **Cursor-following preview** (`ApplicationsHoverList.tsx`) — hovering an
  application name floats a preview image next to the cursor (desktop
  only; falls back to a plain link list without JS/on touch).
- **Custom cursor + magnetic buttons** (`CustomCursor.tsx`,
  `MagneticButton.tsx`) — enabled only on `(hover: hover) and
  (pointer: fine)` devices, and skipped under `prefers-reduced-motion`.

## Visual system

Ink black / warm bone white background pairing, a single warm amber
accent, oversized condensed display type (Bebas Neue) for kinetic
headlines + Inter for body — deliberately different from concepts 1–3.

## Accessibility & performance notes

- All motion respects `prefers-reduced-motion` (hero falls back to a
  static, non-parallax state).
- Custom cursor and magnetic buttons are inert on touch/coarse-pointer
  devices — normal cursor and tap targets are used instead.
- The comparison slider is a real `role="slider"` with keyboard
  (arrow-key) support, not just a mouse-only gimmick.
- Mix-blend header text remains legible against both light and dark
  section backgrounds by design.

## Run locally

```bash
npm install
npm run dev
```

## Deploy as a separate project

```bash
git init
git add .
git commit -m "ANG homepage concept 4: Cross-Section award concept"
git branch -M main
git remote add origin https://github.com/mnaseri94/ang-homepage-concept-4.git
git push -u origin main
```

Then import the new repo at vercel.com/new (same process as concepts 2–3).
Create the GitHub repo first — pushing to a repo that doesn't exist yet is
what caused the "Repository not found" error on the last one.

## Still to verify before publishing

Same checklist as previous concepts: real contact details, licensed
photography (the finish swatches are explicitly placeholder and flagged
in-page), verified dimensions/thicknesses/certifications, and wiring the
contact form to a real backend (currently only logs to console). No
sustainability/performance statistics are invented anywhere.
