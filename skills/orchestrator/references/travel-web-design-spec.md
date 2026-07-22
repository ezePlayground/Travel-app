# Travel Web Design Specification

This file is the canonical design extraction from the current local travel webpage implementation. It is not an inspiration board. It is the stable source of truth that `design-locker` and `code-writer` must follow to keep the final travel outputs visually consistent across runs.

## Design Intent

- Editorial travel article first, utility second.
- Warm, polished, readable, modern, and calm.
- Feels like a premium practical travel guide, not a SaaS dashboard.
- Feels like a real travel blog: useful route logic, meaningful place photography, concise local context, and practical tips without marketing-page framing.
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
- place detail hero: `lg:grid-cols-[0.95fr_1.05fr]`
- overview: `lg:grid-cols-[1.15fr_0.85fr]`
- places grid: `md:grid-cols-2`, `xl:grid-cols-3`
- place detail info grid: `lg:grid-cols-3`
- place detail food row: `lg:grid-cols-[0.95fr_1.05fr]`
- place detail gallery grid: `md:grid-cols-3`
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

## Locked Webpage Archetype

Default local webpage article structure:

- sticky header with brand/title link, section anchors, and print action
- editorial hero with route badge, title, subtitle, metadata chips, primary route-stat card, and secondary support card
- overview section with the approved trip logic and compact supporting stats
- itinerary section using compact expandable day cards
- places section using filterable real-image cards
- day detail pages with app-provided map panels when the itinerary has mapped stops
- driving/logistics notes as a compact note grid
- local tips as a warm rounded shell with smaller white tip cards
- quiet footer

Do not replace this structure with a landing page, dashboard, marketing hero, huge full-screen splash, map-first app, or generic photo gallery unless the human explicitly requests a different product type. Future webpage generation should adapt content inside this archetype rather than inventing a new visual system.

## Itinerary Presentation

Default pattern:

- use compact day cards on all viewport sizes
- show the main stop, timing, drive estimate, and activity chips first
- when day detail pages are enabled, make "See day detail" a route action to `/days/{day_slug}` instead of an inline expansion
- if no day detail page is enabled, place the full schedule, rationale, and adjustment notes inside a `details/summary` block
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

## Day Detail Page And Map Pattern

Use this pattern when the human wants to inspect each itinerary day in detail or when day maps are included.

Route and behavior:

- route format: `/days/{day_slug}`
- the day card action label remains "See day detail"
- browser back must work
- header links should return to the main itinerary anchors
- include a clear back button near the top, styled as a rounded white/translucent editorial chip

Detail page composition:

- editorial hero band uses `bg-gradient-to-br from-stonepaper via-white to-mist/70`
- left hero column contains day number, date, theme, base, drive level, and drive estimate
- right hero column contains map summary, map mode, and pinned-place count
- main body uses a two-column layout on desktop:
  - schedule and why-it-works cards on the left
  - app-provided map, map validation, and not-pinned notes on the right
- mobile layout stacks schedule first, then map and validation details

Map panel rules:

- the map is provided by the app; do not require traveler import steps
- default V1 is an in-app interactive map using real map tiles, not Google My Maps manual import
- the initial viewport must fit the active day's useful pins so the map works as day orientation, not a zoomed-out destination overview
- include an explicit way to refit the active day and an explicit way to expand to the full trip context
- travelers may add their own map pins from the UI; these must be visibly distinct from orchestrator-validated itinerary markers and treated as traveler notes
- active day markers should be visually stronger than trip-context markers
- trip-context markers may remain visible to orient the traveler, but they must still pass itinerary relevance validation
- strict itinerary days use numbered markers and a connecting route line
- flexible day layers show only grouped markers without route lines or implied ordering
- flexible day layers must still pin every concrete option named for that day; flexibility changes sequencing, not marker coverage
- empty/flexible days may show a clear "not pinned yet" state only when no concrete, approved, mappable day option exists
- markers link to a lookup URL where useful, but the app remains the primary map surface

Map accuracy rules:

- apply `day-map-generation-contract.md` before implementation and validation
- every marker must map to an approved `stop_id`, approved day activity, or explicitly documented day option
- every concrete place mentioned in the active day's schedule, options, place-card context, or detail-page copy must be pinned on that day, unless it is explicitly listed in not-pinned notes with a defensible reason
- every marker must include a relevance reason explaining why it belongs to that day
- every marker must include coordinate confidence and a coordinate source or lookup URL
- reject markers that are unrelated to the selected trip, assigned to the wrong day, generic destination centers, vague base placeholders, unrelated businesses, hotels, beach clubs, parking lots, or popular places that conflict with the trip profile
- if coordinates are missing, ambiguous, or only approximate for a vague idea, exclude the marker and list it in the not-pinned notes
- the displayed pinned-place count must match the active-day payload

## Places Presentation

Filter toolbar:

- pill buttons
- active state is forest background with white text and shadow
- inactive state is white with light border and soft hover background

Place cards:

- rounded medium-large white cards
- card is an interactive guide entry point when a place detail page exists
- whole card should be clickable and keyboard-openable, with a visible focus state and a secondary text action such as "Open place guide"
- top visual area uses a real travel photo, not a decorative gradient-only block, when the deliverable is a webpage or webpage article
- photo area uses a stable `4:3` aspect ratio with `object-cover`, lazy loading, and a subtle category gradient overlay only for readability
- category chips sit inside the photo header
- optional badge sits at lower edge of the photo header
- card body uses:
  - serif place name
  - small slateblue metadata line
  - body paragraph
  - attraction chip cloud
  - fact blockquote with terracotta left border
  - short research-backed note when useful
  - unobtrusive image source or attribution line when required

Travel blog image card pattern:

- images should make the page feel like a practical travel blog where every photo helps the traveler understand the actual stop
- each major place card should show the exact place named on the card whenever possible
- use a nearby-area image only when the exact place has no license-safe image and the card copy clearly represents that broader area
- use a representative-area image only for cards that are intentionally broad, such as "quiet north coves" or "Tramuntana viewpoints"
- reject generic beach, street, skyline, food, resort, pool, hotel, aerial, or mood-only images when they do not show the stop or area the traveler would actually visit
- reject images that are dark, blurred, heavily cropped away from the landmark, watermarked, logo-based, AI-generated, or location-ambiguous
- if a precise license-safe image cannot be found, either choose a more specific nearby stop with a valid image or block the image payload instead of using a vague photo
- alt text must name the place or represented area and describe the visible scene
- attribution should be quiet, below the card body, and must not compete with the travel copy

## Place Detail Page Pattern

Use this pattern when the webpage includes clickable key place cards or when the human asks for richer place pages.

Route and behavior:

- route format: `/places/{place_slug}`
- use lightweight app routing or the existing router; browser back must work
- header links should return to the main itinerary anchors
- include a clear back button near the top, styled as a rounded white/translucent editorial chip
- unknown place slugs should not crash the page

Detail page composition:

- editorial hero band uses `bg-gradient-to-br from-stonepaper via-white to-mist/70`
- left hero column contains:
  - back button
  - terracotta uppercase kicker
  - large serif title
  - readable intro paragraph
  - rounded white/translucent visit-style note
- right hero column contains:
  - rounded `[2rem]` image card with the place's primary real image
  - three quick facts in small `stonepaper` cards
- first content band uses three cards:
  - What to do
  - What to see
  - Surprising history
- second content band uses two cards:
  - Where to eat
  - What to eat
- useful-data band uses the same warm rounded shell language as Local Tips:
  - terracotta eyebrow
  - serif heading
  - white tip cards
  - forest data cards for short practical facts
- gallery section uses three real travel images:
  - stable `4:3` crops
  - concise captions
  - quiet attribution/source line

Detail content rules:

- detail pages should make the place more actionable, not longer for its own sake
- required topics: what to do, what to see, surprising history if available, where to eat, what to eat, tips, useful data, and pictures
- food and restaurant guidance must be framed as planning leads unless live hours, booking, and recent quality have been verified
- image galleries follow the same real-place representation filter as place cards
- avoid generic encyclopedic history; include only details that make the stop more memorable or useful for the traveler
- keep the language casual and practical, like a human travel note, not a brochure

Category gradient mapping:

- `Coast`: slateblue to mist to white
- `Nature`: forest to slateblue cool-dark gradient
- `Village`: terracotta to stonepaper to white
- `Heritage`: terracotta to stonepaper to white
- `Activity`: forest to slateblue to terracotta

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
- clickable place cards use the same subtle lift/shadow behavior and visible keyboard focus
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
- place detail hero stacks into text first and image/quick facts second
- place detail info cards, food cards, and gallery cards stack on mobile without hiding content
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
- Place-card route interactions must be keyboard-accessible and must not trap focus on detail pages.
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
- filterable real-image place cards
- guide-style place detail pages when key place cards are clickable
- subtle motion only
- print-friendly output

These may adapt to content:

- section order
- number of cards
- density of comparison tables
- prominence of certain data clusters
- exact gradient assignment for new content categories, as long as it stays within the same palette family
