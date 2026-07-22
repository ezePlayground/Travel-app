# Content Document

## Metadata

- Artifact content ID (`artifact_id`): artifact-mallorca-webpage-content
- Brief ID (`brief_id`): brief-september-18-24-trip
- Trip dossier ID (`trip_doc_id`): trip-doc-september-18-24-trip
- Dossier path: `saved-plans/brief-september-18-24-trip.md`
- Discovery ID (`discovery_id`): discovery-september-beach-2026
- Plan set ID (`plan_set_id`): plans-mallorca-september-2026
- Selected plan ID (`plan_id`): plan-mallorca-north-east-balanced
- Output type: local webpage article
- Dossier read before content: yes

## Hero Payload

- Title: Mallorca north/east, quietly
- Subtitle: A relaxed September route from Madrid with a rental car, quiet coves, short hikes, small villages, one restrained Tramuntana day, and enough flexibility to avoid crowds.
- Route badge: Madrid / Palma / Pollenca or Arta base / quiet coves / Tramuntana / Madrid
- Chips: September 18-24, 2026; Rental car confirmed; North/east Mallorca; No special accessibility needs
- Stats:
  - Best base logic: Pollenca, Arta, or a quiet northeast base away from lively resort strips
  - Calmest beach rhythm: early or late cove visits, with backup beaches by wind and crowd level
  - Village layer: Pollenca and Arta as core stops, Tramuntana villages kept restrained
  - Plan B: swap boat/snorkel with a flexible beach or village day if sea state changes

## Itinerary Payload

- `segment-mallorca-ne-01-arrival`: arrival, rental car, quiet base check-in, easy village dinner.
- `segment-mallorca-ne-02-north-cove`: quiet north/east cove, possible snorkel, Pollenca village stop.
- `segment-mallorca-ne-03-short-hike`: short nature walk, relaxed beach or dinner afterward.
- `segment-mallorca-ne-04-tramuntana-light`: limited Tramuntana village/viewpoint day; avoid checklist pacing.
- `segment-mallorca-ne-05-east-cove-drive`: Arta and east cove drive with early/late timing.
- `segment-mallorca-ne-06-boat-snorkel`: calm boat/cove or snorkeling day; flexible by sea state.
- `segment-mallorca-ne-07-departure`: simple departure buffer.

## Places Payload

- Palma arrival and car pickup.
- Pollenca, with Pine Walk / Cala Sant Vicenc context and real place image.
- Arta, with east-cove pairing context and real place image.
- Quiet north/east coves, with early/late timing, facilities, backup-cove context, and real place image.
- Mondrago or equivalent nature-beach area, with linked-cove/easy-walk context and real place image.
- Serra de Tramuntana restrained village route, with one-or-two-stop pacing and real place image.
- Boat/snorkel cove day, with sea-state flexibility and real cove image.

## Place Detail Page Payload

- Place detail pages required: yes.
- Interaction model: clicking any key place card opens `/places/{place_slug}` as a dedicated detail page while browser back returns to the main itinerary page.
- Detail pages implemented for: Pollenca, Arta, Quiet north and east coves, Serra de Tramuntana, Mondrago-style nature beach, Boat or snorkeling cove day.
- Required sections per detail page: overview, visit style, quick facts, what to do, what to see, surprising history, where to eat, what to eat, tips, useful data, and a three-image gallery.
- Image rule: every detail gallery image must be a free-to-use real representation of the exact place, a justified nearby area, or a justified representative area for broad cards.
- Restaurant guidance rule: named restaurants are recommendation leads only and require current opening/reservation checks before relying on them.
- Content source of truth in code: `src/data/tripData.ts` `place.detail` payloads.

## Day Detail Map Payload

- Day detail map pages required: yes.
- Interaction model: clicking `See day detail` opens `/days/{day_slug}` as a dedicated day page with the full schedule and an app-provided map panel.
- Map provider: app-provided interactive in-page map using OpenStreetMap tiles; no traveler import steps are required.
- Day map generation contract applied: yes; see `skills/orchestrator/references/day-map-generation-contract.md`.
- Map marker accuracy rule: only approved itinerary stops or documented day options are pinned; vague bases, unselected options, generic destination centers, and unrelated popular places are excluded.
- Concrete place pin rule: every concrete place connected to a day is pinned on that day's map when reliable coordinates are available; if not pinned, it must appear in excluded map candidates with a specific reason.
- Day-by-day pin coverage audit: passed for all seven days.
- Orientation rule: each day map opens focused on the active day's pins, with pan/zoom interaction and a `Fit trip` control for wider Mallorca context.
- Traveler pin rule: travelers can click the map to save personal candidate pins for that day; these are stored locally in the browser and must remain visually distinct from orchestrator-validated recommendations.
- Strict sequence days: Day 2 north cove + Pollenca, Day 5 Arta + east cove.
- Flexible day layers: Day 1 arrival, Day 3 short hike/recovery, Day 4 Tramuntana options, Day 6 boat/snorkel, Day 7 departure.
- Implemented day routes: `/days/day-1-arrival`, `/days/day-2-north-cove-pollenca`, `/days/day-3-short-hike-recovery`, `/days/day-4-tramuntana-light`, `/days/day-5-arta-east-cove`, `/days/day-6-boat-snorkel`, `/days/day-7-departure`.
- Pinned map stops visible for trip orientation: Palma Airport, Pollenca, Alcudia old town, Arta, Cala Sant Vicenc, El Calvari, Pine Walk, Llevant Natural Park, Ermita de Betlem, Mondrago Natural Park, Cala Mesquida, Valldemossa, Soller, Deia, Port de Soller, Mirador de Sa Foradada, Sant Salvador Arta, Ses Paisses, Cala Torta, S'Amarador, Cala Mondrago, Portopetro, Santanyi.
- Excluded map candidates include: generic dinners, unresolved generic labels where concrete alternatives are already pinned, exact boat route, and breakfast.

## Destination Research Payload

- Research required for output: yes
- Travel blog or guide pages inspected: 6
- Research relevance filter: relaxed pace, quiet coves, short hikes, village layer, rental car, crowd avoidance, September timing, no nightlife/lively resort strips

### Research Source: Lonely Planet Mallorca 7-day itinerary

- Source ID: source-lonely-planet-mallorca-week
- URL: https://www.lonelyplanet.com/articles/ultimate-seven-day-itinerary-mallorca
- Publisher or site: Lonely Planet
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Mallorca route and key towns
- Traveler-relevant insights used: keep Pollenca as an evening/town layer; use Valldemossa or Soller selectively; take mountain and cove drives slowly.
- Excluded points and reason: Palma-heavy and restaurant-specific recommendations were kept out because this route is north/east beach-first.

### Research Source: The Gap Decaders Mallorca road trip

- Source ID: source-gap-decaders-mallorca-road-trip
- URL: https://thegapdecaders.com/mallorca-road-trip/
- Publisher or site: The Gap Decaders
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Mallorca driving loop
- Traveler-relevant insights used: a car is useful for half-hidden calas, quiet villages after day-trippers leave, and a compact island loop that avoids punishing drives.
- Excluded points and reason: Full 7-10 day loop structure was not copied because the approved plan already uses a north/east base.

### Research Source: Mallorca Plus 7-day road trip

- Source ID: source-mallorca-plus-road-trip
- URL: https://www.mallorca-plus.de/en/blog/mallorca-island-road-trip-7-days
- Publisher or site: Mallorca Plus
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Mallorca road trip, Tramuntana, east coast coves, villages
- Traveler-relevant insights used: September/October are strong road-trip months; a rental car is important for remote stages; avoid rushing through Tramuntana.
- Excluded points and reason: Palma-centered first-day detail was minimized to protect the soft arrival day.

### Research Source: The Mallorcan Pollenca guide

- Source ID: source-the-mallorcan-pollenca
- URL: https://www.themallorcan.com/blog/pollenca
- Publisher or site: The Mallorcan
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Pollenca, nearby beaches, Pine Walk, Cala Sant Vicenc
- Traveler-relevant insights used: Pollenca works because it combines old-town charm, Tramuntana access, nearby coves, and the Pine Walk without needing a city day.
- Excluded points and reason: Beach-club and hotel recommendations were not used because the traveler wants calm, low-nightlife routing.

### Research Source: The Unlisted Tramuntana guide

- Source ID: source-the-unlisted-tramuntana
- URL: https://www.theunlisted.es/en/blog/serra-de-tramuntana-guide
- Publisher or site: The Unlisted
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Serra de Tramuntana villages, drives, walks, coves
- Traveler-relevant insights used: the Tramuntana is best handled as a slow scenic day with honey-stone villages, coastal road views, and limited stops.
- Excluded points and reason: Luxury lodging recommendations were excluded because lodging and budget are unverified.

### Research Source: Mallorca.com beaches near Arta

- Source ID: source-mallorca-com-arta-beaches
- URL: https://www.mallorca.com/en/guide/places/arta/beaches
- Publisher or site: mallorca.com
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Arta-side beaches and practical beach access
- Traveler-relevant insights used: Arta-side coves are quieter and more natural, but require water, shade, careful driving, and early/late timing.
- Excluded points and reason: Longer hikes and rougher access were softened because the traveler asked for relaxed beach days and short hikes.

## Place Image Payload

### Image: Pollenca / Pine Walk

- Image ID: image-mallorca-pollenca-pinewalk
- Associated stop ID (`stop_id`): stop-mallorca-pollenca-village
- Associated section ID: section-places
- Place or area represented: Port de Pollenca Pine Walk
- Confidence: exact_place
- Representation check: pass; the photo shows Pine Walk, one of the named Pollenca card stops.
- Rejected candidate notes: skipped generic beach and village images that did not clearly show a Pollenca stop.
- Image URL or local asset path: https://commons.wikimedia.org/wiki/Special:FilePath/Pinewalk.JPG?width=1000
- Source page URL: https://commons.wikimedia.org/wiki/File:Pinewalk.JPG
- Source/license label: CC BY-SA / GFDL via Wikimedia Commons
- Photographer or creator: Haydn Vernals
- Attribution required: yes
- Attribution text: Pinewalk.JPG by Haydn Vernals via Wikimedia Commons
- Alt text: Pine Walk promenade beside the water in Port de Pollenca, Mallorca

### Image: Arta

- Image ID: image-mallorca-arta-steps
- Associated stop ID (`stop_id`): stop-mallorca-arta
- Associated section ID: section-places
- Place or area represented: Sant Salvador steps, Arta
- Confidence: exact_place
- Representation check: pass; the photo shows the Sant Salvador steps in Arta, a named attraction on the card.
- Rejected candidate notes: skipped generic old-street images without a clear Arta landmark.
- Image URL or local asset path: https://commons.wikimedia.org/wiki/Special:FilePath/Treppe%20Arta.jpg?width=1000
- Source page URL: https://commons.wikimedia.org/wiki/File:Treppe_Arta.jpg
- Source/license label: CC BY-SA 4.0
- Photographer or creator: Olaf Meister
- Attribution required: yes
- Attribution text: Treppe Arta.jpg by Olaf Meister via Wikimedia Commons, CC BY-SA 4.0
- Alt text: Stone steps at the Sanctuary of Sant Salvador in Arta, Mallorca

### Image: Quiet north and east coves

- Image ID: image-mallorca-cala-sant-vicenc
- Associated stop ID (`stop_id`): stop-mallorca-quiet-north-cove
- Associated section ID: section-places
- Place or area represented: Cala Sant Vicenc, northern Mallorca
- Confidence: representative_area
- Representation check: pass; the card is a broad north/east cove cluster and the photo shows Cala Sant Vicenc, one of its named cove examples.
- Rejected candidate notes: skipped generic turquoise-water images that did not identify a Mallorca cove.
- Image URL or local asset path: https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20St.%20Vicenc%20-%20Mallorca.jpg?width=1000
- Source page URL: https://commons.wikimedia.org/wiki/File:Cala_St._Vicenc_-_Mallorca.jpg
- Source/license label: CC BY 2.0
- Photographer or creator: Barry Lewis
- Attribution required: yes
- Attribution text: Cala St. Vicenc - Mallorca.jpg by Barry Lewis via Wikimedia Commons, CC BY 2.0
- Alt text: Turquoise water and rocky edges at Cala Sant Vicenc in northern Mallorca

### Image: Serra de Tramuntana

- Image ID: image-mallorca-serra-tramuntana
- Associated stop ID (`stop_id`): stop-mallorca-tramuntana-viewpoint
- Associated section ID: section-places
- Place or area represented: Serra de Tramuntana near Cala Tuent
- Confidence: representative_area
- Representation check: pass; the card represents the Serra de Tramuntana as a broad scenic area and the photo shows that mountain-and-sea landscape near Cala Tuent.
- Rejected candidate notes: skipped village-only or mood-only mountain images that did not communicate the route landscape.
- Image URL or local asset path: https://commons.wikimedia.org/wiki/Special:FilePath/Serra_de_Tramuntana_Mallorca_msu_2018-4084.jpg?width=1000
- Source page URL: https://commons.wikimedia.org/wiki/File:Serra_de_Tramuntana_Mallorca_msu_2018-4084.jpg
- Source/license label: CC BY-SA 4.0
- Photographer or creator: Matthias Sussen
- Attribution required: yes
- Attribution text: Serra de Tramuntana Mallorca msu 2018-4084.jpg by Matthias Sussen via Wikimedia Commons, CC BY-SA 4.0
- Alt text: Mountain and sea landscape in the Serra de Tramuntana near Cala Tuent, Mallorca

### Image: Mondrago-style nature beach

- Image ID: image-mallorca-mondrago-park
- Associated stop ID (`stop_id`): stop-mallorca-east-cove
- Associated section ID: section-places
- Place or area represented: Mondrago Natural Park
- Confidence: exact_place
- Representation check: pass; the photo shows Mondrago Natural Park, the exact area represented by the card.
- Rejected candidate notes: skipped generic beach images that did not show Mondrago or its protected landscape.
- Image URL or local asset path: https://commons.wikimedia.org/wiki/Special:FilePath/Vista%20del%20parque%20natural%20de%20Mondrag%C3%B3.jpg?width=1000
- Source page URL: https://commons.wikimedia.org/wiki/File:Vista_del_parque_natural_de_Mondrag%C3%B3.jpg
- Source/license label: CC0 1.0
- Photographer or creator: Jaume Meneses
- Attribution required: no
- Attribution text: none
- Alt text: View over the protected landscape of Mondrago Natural Park in Mallorca

### Image: Boat or snorkeling cove day

- Image ID: image-mallorca-cala-mondrago-water
- Associated stop ID (`stop_id`): stop-mallorca-snorkel-cove
- Associated section ID: section-places
- Place or area represented: Cala Mondrago
- Confidence: representative_area
- Representation check: pass; the card is an optional broad snorkeling/cove day and the photo shows clear Cala Mondrago water matching that real visit context.
- Rejected candidate notes: skipped boat, resort, and generic snorkeling images that did not represent the calm cove experience.
- Image URL or local asset path: https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20mondrago.jpg?width=1000
- Source page URL: https://commons.wikimedia.org/wiki/File:Cala_mondrago.jpg
- Source/license label: CC BY-SA 4.0
- Photographer or creator: Ankievandeweerd
- Attribution required: yes
- Attribution text: Cala mondrago.jpg by Ankievandeweerd via Wikimedia Commons, CC BY-SA 4.0
- Alt text: Clear turquoise water at Cala Mondrago in Mallorca

## Practical Notes

- Rental car is confirmed.
- Avoid lively resort strips and peak midday at famous beaches.
- Treat famous Tramuntana villages as a limited scenic layer.
- Keep September 2026 booking details flexible until flights, lodging, car, and tours can be checked directly.

## Handoff

- Code writer should implement this content in the existing data-driven page, adding real image treatment inside the established place-card design.
