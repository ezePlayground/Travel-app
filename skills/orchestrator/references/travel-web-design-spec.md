# Travel Web Design Specification

This file is the canonical design extraction from the current local travel webpage implementation. It is not an inspiration board. It is the stable source of truth that `design-locker` and `code-writer` must follow to keep the final travel outputs visually consistent across runs.

## Design Intent

- Editorial travel article first, utility second.
- Warm, polished, readable, modern, and calm.
- Feels like a premium practical travel guide, not a SaaS dashboard.
- Visual hierarchy is driven by large serif headings, restrained metadata labels, and generous spacing.
- The system should support long-form itinerary content without becoming visually dense.
- Generated trip articles should be scan-first: avoid duplicated summary blocks, stale copy from previous trips, and long tables for day-by-day content.

## Brandless Visual Identity

- Do not mimic any external travel publisher brand assets or logos.
- Keep the visual direction consistent with the current local page:
  - warm off-white background
  - forest/slate/terracotta editorial palette
  - serif display headings
  - rounded card surfaces
  - soft gradients and subtle atmosphere
- This is a fixed identity family. Only content-fit adjustments are allowed.

## Color System

Named colors and exact values:

- `forest`: `#18352f`
- `slateblue`: `#4b5f7f`
- `stonepaper`: `#f4efe7`
- `terracotta`: `#b96e50`
- `ink`: `#1c2430`
- `mist`: `#dbe4ea`

Usage rules:

- `forest`
  - primary headings
  - dark action chips
  - high-importance labels
  - strong table headers or emphasis surfaces
- `slateblue`
  - secondary accents
  - schedule metadata
  - cool editorial support tone
- `stonepaper`
  - main page background
  - soft neutral chip and surface background
- `terracotta`
  - section eyebrow labels
  - must-see badges
  - focus rings
  - warm accent emphasis
- `ink`
  - default body text
  - readable medium-contrast content
- `mist`
  - cool support surfaces
  - low-intensity emphasis backgrounds

Opacity patterns:

- use transparent borders and fills such as `forest/10`, `forest/15`, `white/70`, `white/80`, `white/90`
- body copy often uses `ink` at reduced opacity levels such as `/75`, `/78`, `/80`
- white text over gradients often uses `white/65`, `white/70`, `white/80`

## Typography System

Display font stack:

- `Iowan Old Style`
- `Palatino Linotype`
- `Book Antiqua`
- `Georgia`
- `serif`

Body font stack:

- `Avenir Next`
- `Segoe UI`
- `Helvetica Neue`
- `Arial`
- `sans-serif`

Display heading behavior:

- serif only
- large scale
- compact but elegant leading
- used for hero title and all major section headings
- examples of scale:
  - hero title: `text-4xl`, `sm:text-5xl`, `lg:text-6xl`
  - section titles: `text-3xl`, `sm:text-4xl`
  - secondary card titles: `text-2xl`

Body copy behavior:

- sans serif only
- long-form readable leading
- common sizes:
  - lead text: `text-lg` or `sm:text-xl`
  - body paragraphs: `text-sm` to `text-lg`
  - paragraph leading commonly `leading-6`, `leading-7`, or `leading-8`

Metadata / eyebrow style:

- uppercase
- small size
- semibold
- wide tracking such as `tracking-[0.2em]`, `tracking-[0.24em]`, `tracking-[0.28em]`
- used sparingly above section titles or inside stat labels

## Page Background And Atmosphere

Base body background:

- layered warm background, not flat color
- top radial highlight: `radial-gradient(circle at top, rgba(255, 255, 255, 0.9), transparent 35%)`
- global warm vertical wash: `linear-gradient(180deg, #f4efe7 0%, #f7f3ec 100%)`

Hero atmosphere:

- main hero surface uses `bg-gradient-to-br from-stonepaper via-white to-mist/70`
- additional grain-style overlay stored as `backgroundImage.grain`
- grain effect built from layered radial gradients
- overall result should feel airy, premium, and soft, never noisy

## Layout And Width System

Global container:

- `max-w-7xl`
- centered with `mx-auto`

Horizontal spacing:

- `px-4`
- `sm:px-6`
- `lg:px-8`

Major vertical spacing:

- content sections generally use `py-16`
- hero uses `py-16` on smaller screens and `lg:py-24` on large screens

Section intro pattern:

- section label
- section heading
- short supporting paragraph
- then content block or grid

Grid behavior:

- hero: `lg:grid-cols-[1.2fr_0.8fr]`
- overview: `lg:grid-cols-[1.15fr_0.85fr]`
- places grid: `md:grid-cols-2`, `xl:grid-cols-3`
- local tips grid: `md:grid-cols-2`
- driving notes grid: `md:grid-cols-2`

## Surface, Border, And Shadow System

Primary rounded shapes:

- `rounded-[2rem]` for major cards and section shells
- `rounded-[1.75rem]` for medium editorial cards
- `rounded-2xl` and `rounded-3xl` for nested cards and callouts

Border style:

- light and low-contrast
- usually `border-forest/10`
- sometimes `border-white/70` or `border-white/80`
- borders separate surfaces without adding heaviness

Shadows:

- `shadow-card`: `0 10px 30px rgba(28, 36, 48, 0.08)`
- `shadow-soft`: `0 16px 40px rgba(24, 53, 47, 0.08)`
- shadows are soft and editorial, not dramatic

## Navigation System

Header nav behavior:

- sticky top navigation
- `top-0`, `z-50`
- translucent warm background: `bg-stonepaper/90`
- blur: `backdrop-blur-md`
- thin bottom border with translucent white
- hidden in print

Nav link style:

- pill-like hover behavior
- default text uses reduced opacity ink
- hover adds white background and stronger forest text
- visible keyboard focus ring in terracotta

Print button:

- rounded full pill
- white background
- forest text
- light border and small shadow
- slight lift on hover
- calls `window.print()`

Skip link:

- visually hidden by default
- becomes visible on keyboard focus
- rounded white chip with shadow

## Hero Composition

Hero structure:

- full-width section with soft gradient and grain overlay
- two-column layout on desktop
- left side contains route badge, eyebrow, headline, subtitle, and trip chips
- right side contains a high-emphasis route-summary card and a lighter supporting card

Route badge:

- inline-flex pill
- white translucent fill
- low-contrast forest border
- slateblue text

Hero metadata chips:

- rounded full pills
- white or white-translucent fill
- subtle borders
- compact travel metadata

Primary stat card:

- strong gradient from forest through slateblue to terracotta
- white text
- large internal padding
- divided list items using subtle white separators

Secondary support card:

- white translucent surface
- low-noise explanatory text

## Section Pattern

Every main section should feel like an article chapter:

- eyebrow in terracotta or slateblue
- serif heading in forest
- readable lead paragraph
- content cluster below

Sections in the current implementation:

- Overview
- Itinerary
- Places
- Driving Notes
- Local Tips

## Itinerary Presentation

Default pattern:

- use compact day cards on all viewport sizes
- show the main stop, timing, drive estimate, and activity chips first
- place the full schedule, rationale, and adjustment notes inside a `details/summary` block
- use a responsive card grid on desktop and a single-column stack on mobile
- avoid large desktop itinerary tables unless the user explicitly asks for a comparison-heavy printable table

Badge system:

- required / must-do badge
  - terracotta fill
  - white text
- optional badge
  - pale slate/blue background
  - slateblue text
  - sometimes bordered variant

Density rules:

- keep first-scan day cards concise
- avoid repeating the same route facts in hero, overview, and support cards
- if a section repeats content already shown elsewhere, remove it or make it more specific

## Places Presentation

Filter toolbar:

- pill buttons
- active state is forest background with white text and shadow
- inactive state is white with light border and soft hover background

Place cards:

- rounded medium-large white cards
- top visual band is a gradient block with category-dependent palette
- category chips sit inside the visual header
- optional badge sits at lower edge of the visual header
- card body uses:
  - serif place name
  - small slateblue metadata line
  - body paragraph
  - attraction chip cloud
  - fact blockquote with terracotta left border

Category gradient mapping:

- `City`: slateblue-heavy cool gradient
- `Mountain`: forest to slateblue cool-dark gradient
- `Coast`: slateblue to mist to white
- `Heritage`: terracotta to stonepaper to white
- `Goal Stop`: forest to terracotta to stonepaper

Comparison tables:

- do not include a places comparison table by default
- preserve activity/category filters when they help scanning
- only add comparison tables when the user explicitly asks for side-by-side decision support

## Support Sections

Driving Notes:

- intro block followed by two-column note card grid
- cards are white, rounded, bordered, and lightly shadowed

Local Tips:

- larger rounded shell with gradient background
- internal tip cards are smaller white tiles
- layout is airy and not overly dense

Footer:

- quiet white footer with top border
- low-contrast text
- compact concluding copy

## Motion And Interaction

- `scroll-behavior: smooth`
- hover states are subtle:
  - slight translate on cards or button
  - stronger shadow
  - small color/background emphasis
- no aggressive animation, bouncing, or flashy transitions
- focus rings use terracotta and are always visible on keyboard interaction

## Responsiveness

Desktop:

- preserve editorial density and side-by-side composition

Tablet:

- maintain card structure but reduce columns as needed

Mobile:

- simplify wide structures into stacked cards or accordions
- keep content complete rather than hiding major sections
- maintain large readable section headings and comfortable spacing

Specific conversions:

- itinerary table becomes accordion day cards
- card grids reduce from 3 columns to 2, then 1
- control rows wrap
- nav remains horizontally scrollable if needed

## Accessibility-Aware Presentation Adaptations

These rules are additive overlays. They adapt presentation for explicit accessibility needs without redesigning the visual identity.

- Preserve the same forest/slate/terracotta palette, serif display family, sans body family, rounded card language, and editorial atmosphere.
- When readable density is requested, increase breathing room inside itinerary rows, cards, accordions, and comparison tables without removing content.
- When clearer hierarchy is requested, strengthen existing section intros, headings, labels, chip grouping, and table headers using the established typography and color system.
- When stronger content grouping is requested, cluster related schedule items, practical notes, and stop cards into clearer sections or accordions while keeping the current card language.
- When simplified navigation is requested, reduce nav choices to the major sections and keep anchor labels literal and predictable.
- Keyboard focus must remain visible with the terracotta focus language, including nav links, filters, accordions, print buttons, and any interactive cards.
- Print output must preserve headings, itinerary order, segment labels, stop labels, and practical notes clearly on white paper.
- Do not introduce a new theme, palette, type scale, dashboard layout, or unrelated component language for accessibility variants.

## Print Behavior

- navigation hidden in print
- body background becomes white
- sections and footer avoid awkward internal breaks
- document remains usable for save-as-PDF

## Design Invariants

These rules must remain stable across executions:

- warm stone editorial background
- forest/slate/terracotta palette
- serif display headings + sans body pairing
- rounded generous cards
- soft atmospheric gradients
- clear narrative section intros
- subtle motion only
- print-friendly output

These may adapt to content:

- section order
- number of cards
- density of comparison tables
- prominence of certain data clusters
- exact gradient assignment for new content categories, as long as it stays within the same palette family
