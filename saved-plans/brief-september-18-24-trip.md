# Live Trip Dossier

## Dossier Metadata

- Brief ID (`brief_id`): brief-september-18-24-trip
- Trip dossier ID (`trip_doc_id`): trip-doc-september-18-24-trip
- Dossier path: `saved-plans/brief-september-18-24-trip.md`
- Current stage: complete
- Current status: complete
- Last updated: 2026-07-12T15:20:58Z

## Interaction Log

### Interaction: interaction-20260711T114201Z-new-idea-start

- Stage: new-idea
- Human said: "Hi, I'm planning to make a trip on the second week of september dates, around 18-09 and 24-09"
- Agent did: created initial live dossier and prepared concise intake questions
- Decisions captured:
  - Timing appears to be around September 18-24, but year is not confirmed
  - Destination is not yet provided
  - Trip length appears to be about 6-7 days, depending on whether travel days are included
- Dossier changes:
  - Created initial trip brief
  - Marked destination, travelers, transport, budget, style, and accessibility as unknown
  - Marked next stage as discovery after minimal clarification

### Interaction: interaction-20260711T114629Z-new-idea-date-clarification

- Stage: new-idea
- Human said: "dates are slightly flexible for 18-24 of september."
- Agent did: recorded clarified date flexibility and prepared a shorter follow-up focused on destination/profile discovery
- Decisions captured:
  - Date window is around September 18-24
  - Dates are slightly flexible
  - Travel year remains unconfirmed
- Dossier changes:
  - Updated timing and constraints
  - Removed date flexibility from open unknowns
  - Kept destination discovery open

### Interaction: interaction-20260711T114728Z-new-idea-year-confirmation

- Stage: new-idea
- Human said: "yes september 2026"
- Agent did: recorded travel year confirmation and prepared a destination/profile follow-up
- Decisions captured:
  - Travel year is 2026
  - Date window remains slightly flexible around September 18-24, 2026
- Dossier changes:
  - Updated timing to September 18-24, 2026
  - Removed travel year from open unknowns

### Interaction: interaction-20260711T114846Z-discovery-beach-from-madrid

- Stage: discovery
- Human said: "I'm based in madrid and I want to go to the beach."
- Agent did: recorded Madrid as origin and beach/coast as the destination type, then prepared a discovery question about beach-trip style
- Decisions captured:
  - Starting city is Madrid
  - Destination type is beach/coast
- Dossier changes:
  - Set current stage to discovery
  - Set discovery mode to discovery_combined
  - Added beach/coast as a strong interest and selected travel type
  - Updated destination state from unknown to destination_discovery_needed

### Interaction: interaction-20260711T115553Z-discovery-spain-only

- Stage: discovery
- Human said: "within spain."
- Agent did: recorded Spain-only destination constraint and prepared a concise follow-up for beach style and transport tolerance
- Decisions captured:
  - Destination must be within Spain
- Dossier changes:
  - Added Spain-only as a fixed constraint
  - Updated destination discovery notes

### Interaction: interaction-20260711T120249Z-discovery-beach-style

- Stage: discovery
- Human said: "domestic flights are fine, I prefer quiet coves and nature, don't want nightlife/lively beach towns, I prefer relax nice beachs and easy resort beach."
- Agent did: recorded beach-style preferences and researched a short Spain-only destination candidate list
- Decisions captured:
  - Domestic flights are acceptable
  - Strong preference for quiet coves, nature, relaxing beaches, and easy resort beach comfort
  - Nightlife and lively beach towns should be avoided
- Dossier changes:
  - Added transport preference
  - Added selected, secondary, and avoided travel types
  - Added destination candidates for traveler selection

### Interaction: interaction-20260711T121937Z-discovery-activities-car-crowds

- Stage: discovery
- Human said: "I also want that other activities apart from lay down all day in the beach can be done, maybe some short hiking, also I don't mind renting a car and drive a little, also I want to avoid overcrowds"
- Agent did: recorded activity, car-rental, and crowd-avoidance preferences and refined candidate ranking
- Decisions captured:
  - Wants non-beach activities in addition to relaxed beach time
  - Short hiking is desirable
  - Renting a car and driving a little is acceptable
  - Avoiding overcrowds is important
- Dossier changes:
  - Added short hiking and light exploration as strong interests
  - Added rental car as acceptable
  - Added overcrowds as an avoid
  - Updated activity discovery status and candidate tradeoffs

### Interaction: interaction-20260711T123019Z-discovery-cost-comparison

- Stage: discovery
- Human said: "before making a desicion which one is more expensive, taking into consideration flights, accomodation, activities."
- Agent did: checked current/recent price signals and compared Menorca vs Cabo de Gata across flights, accommodation, car, and activities
- Decisions captured:
  - Cost is now an explicit decision factor before destination choice
- Dossier changes:
  - Added relative cost notes to the two leading candidates
  - Kept destination choice pending

### Interaction: interaction-20260711T125340Z-discovery-menorca-selected

- Stage: discovery
- Human said: "let's go with menorca then."
- Agent did: recorded Menorca as selected destination and prepared Menorca-specific activity discovery menu
- Decisions captured:
  - Selected destination candidate: destination-menorca-quiet-coves
  - Destination is Menorca
- Dossier changes:
  - Set destination state to selected
  - Set known destination to Menorca
  - Updated discovery mode to discovery_human
  - Updated discovery status to needs_activity_selection

### Interaction: interaction-20260711T144603Z-discovery-activity-selection-mallorca-day-trip

- Stage: discovery
- Human said: "use all activities you mentioned, the ones to keep and the maybes. Also include one day trip to mallorca to see the best of mallorca if it's recommended to do."
- Agent did: selected all Menorca activities and evaluated whether a Mallorca day trip fits the trip profile
- Decisions captured:
  - All proposed Menorca activities are selected
  - Mallorca day trip requested only if recommended
  - Mallorca day trip is not recommended by default for this relaxed, low-crowd Menorca trip
- Dossier changes:
  - Moved Menorca activities from maybe to selected
  - Added Mallorca day-trip option as likely_mismatch / optional-only
  - Kept plan handoff pending human acceptance of excluding Mallorca

### Interaction: interaction-20260711T145512Z-discovery-mallorca-as-destination

- Stage: discovery
- Human said: "what about mallorca as destination?"
- Agent did: reopened destination comparison between Menorca and Mallorca as primary destinations
- Decisions captured:
  - Mallorca is being considered as a main destination, not a day trip
  - Menorca remains the selected destination until the traveler explicitly switches
- Dossier changes:
  - Marked discovery as needing destination choice again
  - Added Mallorca-as-main-destination comparison notes

### Interaction: interaction-20260711T151822Z-discovery-switch-to-mallorca

- Stage: discovery
- Human said: "let's switch to Mallorca for now, but just in case let's work in Menorca after finish with Mallorca."
- Agent did: switched active destination to Mallorca and preserved Menorca as the backup destination to work on later
- Decisions captured:
  - Active destination is Mallorca
  - Menorca should be handled after the Mallorca plan is finished
  - Existing Menorca activity choices remain saved as backup-plan inputs
- Dossier changes:
  - Set destination or area to Mallorca
  - Set selected destination candidate to destination-mallorca-northeast-coves
  - Mapped the existing activity profile to Mallorca-specific activities
  - Kept Menorca activities as backup context instead of deleting them

### Interaction: interaction-20260711T153613Z-plan-mallorca-activities-confirmed

- Stage: plan
- Human said: "yes I confirm the activities."
- Agent did: confirmed the Mallorca activity mix and created candidate Mallorca plan options
- Decisions captured:
  - Confirmed Mallorca activities
  - Include relaxed coves/beaches, short hike, cove drive, snorkeling, boat/cove day, quiet village dinners, Mondrago nature visit, and a limited Tramuntana village/viewpoint day
- Dossier changes:
  - Marked discovery as ready for plan
  - Created plan set `plans-mallorca-september-2026`
  - Added two candidate plan options for traveler selection

### Interaction: interaction-20260711T161201Z-plan-villages-added

- Stage: plan
- Human said: "what about if I want to include some visit to village or small charmin cities?"
- Agent did: added charming villages/small towns as a selected activity layer and refined both Mallorca plan options
- Decisions captured:
  - Traveler wants some village or small charming city visits
  - These should fit the relaxed, low-crowd style rather than become a packed sightseeing route
- Dossier changes:
  - Added village/small-town visits to secondary interests
  - Added selected activity `activity-mallorca-charming-villages`
  - Updated plan options with recommended village routing

### Interaction: interaction-20260711T161727Z-plan-option-2-selected

- Stage: plan
- Human said: "I want option 2 better"
- Agent did: selected the north/east balanced variety Mallorca plan and prepared an itinerary preview for approval
- Decisions captured:
  - Selected plan ID: plan-mallorca-north-east-balanced
  - Plan should emphasize villages/small charming towns, coves, nature, short hikes, and low-crowd routing
- Dossier changes:
  - Updated selected plan ID
  - Set approval state to pending_generation_approval
  - Added itinerary preview segments

### Interaction: interaction-20260711T162359Z-plan-assumptions-confirmed

- Stage: plan
- Human said: "I'm going to rent a car, no special accessibility, local web page is fine."
- Agent did: recorded confirmed rental car, no accessibility needs, and webpage article deliverable; kept itinerary pending explicit approval
- Decisions captured:
  - Rental car is confirmed
  - Traveler accessibility needs: no special needs
  - Document accessibility needs: no special needs
  - Requested deliverable: local webpage article
- Dossier changes:
  - Updated transport, accessibility, and requested output
  - Removed accessibility from open unknowns
  - Kept approval state as pending_generation_approval

### Interaction: interaction-20260711T163244Z-generation-approved-and-built

- Stage: generation
- Human said: "approved"
- Agent did: generated the local webpage article, validated it, started the local dev server, and prepared the final-checker prompt
- Decisions captured:
  - Approved selected plan for generation
  - Generated artifact ID: artifact-mallorca-local-webpage
  - Deliverable: local webpage article
  - Local server URL: http://127.0.0.1:5173/
- Dossier changes:
  - Updated current stage to final-checker
  - Marked generation validation as passed
  - Added artifact and local URL
  - Recorded design/content/code/validation handoff files

### Interaction: interaction-20260712T152058Z-final-approved

- Stage: final-checker
- Human said: "approved"
- Agent did: recorded final approval and closed the active Mallorca webpage flow
- Decisions captured:
  - Final artifact approved
  - Mallorca local webpage article is complete
  - Menorca remains saved as backup context for later work
- Dossier changes:
  - Marked current stage complete
  - Marked current status complete
  - Updated final checker status to approved

### Interaction: interaction-20260721T192534Z-place-detail-pages

- Stage: generation
- Human said: "Implement the following improvement. In key places, everytime you click a card with a place, open a new page with more information and pictures about that place."
- Agent did: added clickable place cards and dedicated place detail routes with richer guide content and image galleries.
- Decisions captured:
  - Key place cards now open `/places/{place_slug}` routes.
  - Each detail page includes what to do, what to see, surprising history, where to eat, what to eat, tips, useful data, and pictures.
  - Restaurant suggestions are treated as planning leads that require current opening/reservation checks.
- Dossier changes:
  - Updated Mallorca content, design, and validation documents.
  - Added detail-page content and gallery payloads to `src/data/tripData.ts`.
  - Added `src/components/PlaceDetailPage.tsx`.
  - Confirmed build and local route HTTP checks passed.

### Interaction: interaction-20260721T203959Z-day-detail-maps

- Stage: generation
- Human said: "Implement the plan."
- Agent did: added day detail routes opened from `See day detail`, with app-provided map panels and marker validation.
- Decisions captured:
  - Day maps are provided by the app and do not require traveler import instructions.
  - Day maps use real OpenStreetMap raster tiles instead of a schematic background.
  - Strict sequence maps use numbered markers and route lines only for days with a meaningful order.
  - Flexible days show grouped markers without forced sequencing.
  - Each day map keeps the main trip places visible as smaller context markers, while the active day markers are larger.
  - Vague, unresolved, wrong-day, or unrelated places are excluded from the map and explained.
- Dossier changes:
  - Added day map data to `src/data/tripData.ts`.
  - Added `src/components/DayDetailPage.tsx` and `src/components/DayMap.tsx`.
  - Updated content, design, validation, and orchestrator contracts with day-map behavior.

### Interaction: interaction-20260722T131125Z-interactive-day-map-correction

- Stage: generation
- Human said: the map was too zoomed out, was not interactive, and Day 1 had the wrong pins; the map should orient the traveler for the day and allow adding personal pins.
- Agent did: replaced the static raster-tile composition with an interactive in-page map, focused the initial viewport on the active day, added `Fit day` and `Fit trip` controls, and added browser-local custom traveler pins.
- Decisions captured:
  - Day 1 now pins Palma Airport, Pollenca old town, Alcudia old town, and Arta.
  - The active day controls the default map viewport; wider trip context is still available through `Fit trip`.
  - Traveler-added pins are saved locally and remain visually distinct from validated itinerary markers.
- Dossier changes:
  - Updated `src/components/DayMap.tsx` with Leaflet/OpenStreetMap interactive behavior.
  - Updated `src/components/DayDetailPage.tsx` to pass the day slug for per-day saved pins.
  - Updated Day 1 map payload in `src/data/tripData.ts`.
  - Updated content, design, validation, and orchestrator contracts with interactive orientation-map behavior.

### Interaction: interaction-20260722T140000Z-day-map-pin-coverage

- Stage: generation repair
- Human said: the map looked good, but not all places were pinned to the corresponding day maps.
- Agent did: expanded the day map payload so every concrete itinerary place or documented day option is pinned on the relevant day map.
- Decisions captured:
  - Day 2 now includes Cala Sant Vicenc, Pollenca old town, El Calvari, and Pine Walk.
  - Day 3 now includes concrete short-hike/recovery options instead of an empty map: Llevant Natural Park, Ermita de Betlem, Mondrago Natural Park, and Cala Mesquida.
  - Day 4 now includes Valldemossa, Soller, Deia, Port de Soller, and Mirador de Sa Foradada.
  - Day 5 now includes Arta, Sant Salvador, Ses Paisses, Cala Torta, and Cala Mesquida.
  - Day 6 now includes Cala Mondrago, S'Amarador, Portopetro, and Santanyi.
- Dossier changes:
  - Updated `src/data/tripData.ts` map payloads.
  - Updated content and validation notes to preserve full concrete-place pin coverage.

### Interaction: interaction-20260722T144000Z-day-map-contract-lock

- Stage: generation framework update
- Human said: make sure this is covered for future iterations, specified in Markdown, and part of webpage creation.
- Agent did: added a dedicated day map generation contract and linked it into webpage generation, content generation, code writing, final validation, the canonical web design spec, and the live dossier template.
- Decisions captured:
  - Future webpage generation must run a day-by-day pin coverage audit before implementation.
  - Every concrete place tied to a day must be pinned on that day's map when reliable coordinates exist.
  - Flexible days still require concrete option pins; they only avoid forced sequencing.
  - Any concrete place not pinned must be listed with a specific reason.
- Dossier changes:
  - Added `skills/orchestrator/references/day-map-generation-contract.md`.
  - Updated generation, content-generator, code-writer, final-validator, summary templates, design spec, and live dossier template map contracts.

## Trip Brief

- Destination state: selected
- Destination or area: Mallorca
- Timing: around September 18-24, 2026; slightly flexible
- Duration: approximately 6-7 days; exact length unconfirmed
- Travelers: unknown
- Transport: from Madrid; domestic flights acceptable; rental car confirmed
- Budget: unknown
- Lodging state: unknown
- Requested output: local webpage article
- Accessibility: no special needs for traveler or document
- Fixed constraints:
  - Approximate date window: September 18-24, 2026
  - Destination within Spain
- Soft constraints:
  - Dates are slightly flexible around September 18-24, 2026
- Unknowns:
  - travelers
  - budget posture

## Human Profile

- Planning depth preference: inferred moderate
- Energy and pacing: slow / relaxed
- Structure preference: mixed, with easy beach days
- Strong interests: beach/coast, quiet coves, nature, relaxed beaches, short hiking, light exploration
- Secondary interests: easy resort beach, domestic flight access, scenic drives, snorkeling or boat outings if relaxed, charming villages and small towns
- Avoids or dislikes: nightlife, lively beach towns, overcrowds
- Already-done activities or places: none yet
- Travel references or past trips: none yet
- Experience goals: relaxed beach trip from Madrid in late September with quiet coves, nature, short hikes, and easy base logistics
- Profile confidence: medium

## Destination Discovery

- Discovery ID (`discovery_id`): discovery-september-beach-2026
- Discovery mode: discovery_human
- Selected travel types: beach/coast, relaxed, nature, quiet coves, easy resort beach, short hiking, light road exploration
- Travel-type tensions: none
- Priority split: unknown
- Destination candidates: destination-menorca-quiet-coves, destination-cabo-gata-nature-coast, destination-formentera-relaxed-island, destination-mallorca-northeast-coves
- Selected destination candidate: destination-mallorca-northeast-coves
- Destination decision notes:
  - Destination discovery is needed for a beach/coast trip from Madrid
  - Destination must be within Spain
  - Domestic flights are acceptable
  - Renting a car for short drives is acceptable
  - Avoid nightlife/lively beach towns
  - Avoid overcrowds
  - Best-fit candidate currently appears to be Menorca because it combines quiet coves, nature, short coastal walking, relaxed atmosphere, and resort comfort better than the alternatives
  - Cabo de Gata becomes the strongest nature/short-hike alternative, but it is less resort-easy than Menorca
  - Mallorca as a main destination is viable if the traveler wants more variety, stronger flight/lodging choice, bigger hikes, and culture/food options, but it has a higher crowd-management burden than Menorca.
  - If Mallorca is selected, likely base strategy should avoid lively resort zones and focus on quiet northeast/east/southeast bases with a rental car.
  - Mallorca is now selected as active destination; Menorca remains the saved backup to work on after Mallorca.

### Destination Candidate: Menorca quiet coves

- Destination candidate ID (`destination_candidate_id`): destination-menorca-quiet-coves
- Fit label: strong_match
- Fit reason: Balances quiet coves, nature, relaxing beach days, and easy resort bases better than the other researched options.
- Best base assumption: Cala Galdana, Santo Tomas, Son Bou, or a quieter south-coast base depending on lodging preference.
- Transport notes: Domestic flight from Madrid to Menorca, then local car/taxi/transfers for coves.
- Tradeoffs: A car helps avoid crowded bases and reach quieter coves; famous coves can still be busy, so planning should favor early/late beach windows and less famous beaches.
- Relative cost note: Likely more expensive overall than Cabo de Gata for comparable comfort, mainly because of island accommodation, seasonal demand, rental-car pressure, and paid boat/cove activities.
- Source confidence: medium-high

### Destination Candidate: Cabo de Gata nature coast

- Destination candidate ID (`destination_candidate_id`): destination-cabo-gata-nature-coast
- Fit label: strong_match
- Fit reason: Excellent for quiet nature, protected coast, volcanic scenery, coves, short hikes, and low-nightlife villages.
- Best base assumption: Agua Amarga, Las Negras, Rodalquilar, or San Jose depending on lodging and beach access.
- Transport notes: Flight to Almeria or train/road from Madrid; car strongly preferred.
- Tradeoffs: Less "easy resort beach" than Menorca; wild coves can require walking, driving, or boat access, and parking/protection controls may shape beach access.
- Relative cost note: Likely cheaper overall than Menorca, especially for accommodation and food; main cost risk is needing a car for the best quiet/nature fit.
- Source confidence: medium-high

### Destination Candidate: Formentera relaxed island

- Destination candidate ID (`destination_candidate_id`): destination-formentera-relaxed-island
- Fit label: maybe
- Fit reason: Very relaxed island beaches and clear water, but weaker for varied short hikes and easy logistics because access requires flying to Ibiza and taking a ferry.
- Best base assumption: Migjorn or quieter lodging away from Es Pujols.
- Transport notes: Domestic flight Madrid-Ibiza, then ferry to Formentera.
- Tradeoffs: Recent beach-service reductions may make some beach setups less predictable; can be pricier.
- Source confidence: medium

### Destination Candidate: Mallorca northeast coves

- Destination candidate ID (`destination_candidate_id`): destination-mallorca-northeast-coves
- Fit label: optional
- Fit reason: Strong domestic flight access, many beaches/coves, and good driving options, but requires choosing a quiet base carefully to avoid lively resort areas and crowds.
- Best base assumption: Cala Santanyi, Colonia de Sant Pere, Portocolom, or northeast/southeast quiet bases.
- Transport notes: Domestic flight Madrid-Palma, then car/taxi/transfers.
- Tradeoffs: More developed and lively overall than Menorca or Cabo de Gata.
- Relative fit note: Better than Menorca for variety, larger hikes, food/culture, and logistics; weaker than Menorca for quiet-cove simplicity and low-crowd confidence.
- Source confidence: medium

## Activity Discovery

- Activities requested by traveler: yes
- Selected activities: activity-mallorca-short-hike, activity-mallorca-quiet-cove-drive, activity-mallorca-snorkel-cove, activity-mallorca-boat-cove-day, activity-mallorca-quiet-village-dinner, activity-mallorca-mondrago-nature-visit, activity-mallorca-tramuntana-village-day, activity-mallorca-charming-villages
- Rejected activities: none
- Maybe activities: none
- Already-done activities: none
- System-suggested activities: activity-mallorca-short-hike, activity-mallorca-quiet-cove-drive, activity-mallorca-snorkel-cove, activity-mallorca-boat-cove-day, activity-mallorca-quiet-village-dinner, activity-mallorca-mondrago-nature-visit, activity-mallorca-tramuntana-village-day, activity-mallorca-charming-villages
- Research notes:
  - Destination discovery research checked current/recent travel reporting and destination background for Menorca, Cabo de Gata, Formentera, and Costa Brava/Mallorca-style alternatives.
  - Menorca: reporting consistently describes tranquil coves, nature, and a slower Balearic feel; recent tourism growth noted, so avoid overpopular bases.
  - Cabo de Gata: recent reporting emphasizes wild protected coastline, coves, snorkeling, and quiet villages; local 2026 reporting notes stricter parking/protection controls.
  - Formentera: good fit for relaxed beaches, but 2026 reporting notes reduced loungers/umbrellas and beach service constraints through 2029.
  - Costa Brava: attractive coves/nature but less aligned with domestic-flight beach-resort ease from Madrid than Menorca/Mallorca/Almeria.
  - Additional activity discovery research checked Menorca's Camí de Cavalls/coastal walking fit and Cabo de Gata hiking/cove options.
  - Menorca and Cabo de Gata both support short hiking plus beaches; Menorca remains easier for resort comfort, while Cabo de Gata is more nature-first.
  - Cost comparison: Menorca likely carries the higher total trip cost; Cabo de Gata/Costa de Almeria has stronger budget signals, though exact September 2026 fares and lodging availability need later verification.
  - Menorca selected; activity discovery should now focus on quiet coves, short Camí de Cavalls walks, nature, low-crowd timing, relaxed dinners, and optional boat/snorkel activities.
  - Mallorca day trip feasibility checked: ferry route exists between Ciutadella and Alcudia, but current schedules and the traveler profile make it a poor default fit for a relaxed, low-crowd Menorca itinerary.
  - Mallorca official tourism context checked for beaches/coves, hiking, and natural wealth; Mallorca offers many beaches/coves plus hiking routes, including GR-221/Tramuntana and natural-park options.
  - Mallorca active plan should focus on northeast/east/southeast bases such as Santanyi/Cala Santanyi/Portocolom or a quiet Alcudia/Pollenca strategy, avoiding lively resort strips and crowded peak-time beach visits.
  - Charming villages/small towns are now a selected layer; best fits are Santanyi/Portocolom/Arta/Pollenca depending on base, with Valldemossa/Deia/Soller only as a limited Tramuntana day to avoid crowd and drive overload.

### Activity: Short Mallorca hike

- Activity ID (`activity_id`): activity-mallorca-short-hike
- Category: nature / walking
- Location or area: Mallorca; likely Mondrago/Llevant/Tramuntana short route depending on base
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Matches the request for short hiking and non-beach activities while keeping the trip relaxed.
- Estimated time: 1.5-3 hours
- Intensity: low to medium
- Cost posture: free / low
- Booking or timing notes: Prefer early morning or late afternoon and avoid exposed midday routes.
- Source confidence: medium-high
- Traveler sentiment summary: Official Mallorca tourism frames the island as strong for hiking with routes for multiple levels; select short segments, not full-day treks.

### Activity: Quiet Mallorca cove drive

- Activity ID (`activity_id`): activity-mallorca-quiet-cove-drive
- Category: nature / beach access
- Location or area: Mallorca east/southeast or northeast, depending on base
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Uses the accepted rental car to reach quieter coves and avoid crowded resort strips.
- Estimated time: half day
- Intensity: low
- Cost posture: moderate, due to car rental and parking/fuel
- Booking or timing notes: Use early/late beach windows and keep backup coves; avoid the most famous spots at peak midday.
- Source confidence: medium
- Traveler sentiment summary: Mallorca has many beach/cove options, but crowd management is essential for this travel style.

### Activity: Relaxed Mallorca snorkeling cove

- Activity ID (`activity_id`): activity-mallorca-snorkel-cove
- Category: beach / light activity
- Location or area: Mallorca coves; exact spot depends on base, wind, and sea state
- Fit label: optional
- Traveler decision: selected
- Relevance reason: Adds a light activity beyond beach lounging without making the day busy.
- Estimated time: 1-2 hours
- Intensity: low
- Cost posture: free / low
- Booking or timing notes: Conditions depend on wind/sea state; pair with a quiet cove day.
- Source confidence: medium
- Traveler sentiment summary: Best kept flexible and tied to whichever cove has the calmest conditions.

### Activity: Quiet Mallorca boat or cove day

- Activity ID (`activity_id`): activity-mallorca-boat-cove-day
- Category: boat / beaches
- Location or area: Mallorca east/southeast or north coast, depending on base
- Fit label: optional
- Traveler decision: selected
- Relevance reason: Can reach coves without overloading the trip with driving or hiking.
- Estimated time: half day
- Intensity: low
- Cost posture: moderate / premium
- Booking or timing notes: Choose a quieter small-group/private-style outing if budget allows; avoid party boats.
- Source confidence: medium
- Traveler sentiment summary: Good fit only if kept calm and nature-focused, not a lively excursion.

### Activity: Quiet Mallorca village dinner

- Activity ID (`activity_id`): activity-mallorca-quiet-village-dinner
- Category: food / evening
- Location or area: Santanyi, Portocolom, Pollenca, Arta, or quiet inland/coastal villages depending on base
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Provides evening activity without nightlife or lively beach-town energy.
- Estimated time: 1.5-2.5 hours
- Intensity: low
- Cost posture: moderate
- Booking or timing notes: Choose village restaurants rather than nightlife resort areas.
- Source confidence: medium
- Traveler sentiment summary: Fits the relaxed, low-nightlife profile and gives the trip variety.

### Activity: Mondrago nature and beach visit

- Activity ID (`activity_id`): activity-mallorca-mondrago-nature-visit
- Category: natural park / beach / light walking
- Location or area: southeast Mallorca, near Santanyi/Portopetro
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Combines beach, coves, nature, and light walking in one low-effort day.
- Estimated time: half day
- Intensity: low to medium
- Cost posture: free / low
- Booking or timing notes: Can be crowded; go early or late and avoid treating it as the only beach option.
- Source confidence: medium-high
- Traveler sentiment summary: Official and destination material identify Mallorca's natural parks/beaches as key nature assets; this is a good fit if timed carefully.

### Activity: Tramuntana village and viewpoint day

- Activity ID (`activity_id`): activity-mallorca-tramuntana-village-day
- Category: scenic drive / villages / short walk
- Location or area: Serra de Tramuntana, exact route depends on base and crowd strategy
- Fit label: optional
- Traveler decision: selected
- Relevance reason: Adds Mallorca variety beyond beaches, but it can become a long, crowded drive if overpacked.
- Estimated time: full day or light half-day from a northern base
- Intensity: low to medium
- Cost posture: moderate, due to car/parking/meals
- Booking or timing notes: Best as a carefully limited village/viewpoint day, not a full checklist.
- Source confidence: medium-high
- Traveler sentiment summary: Strong for scenery and variety, but should be kept calm to preserve the relaxed trip.

### Activity: Charming villages and small towns

- Activity ID (`activity_id`): activity-mallorca-charming-villages
- Category: villages / small towns / light culture
- Location or area: Santanyi, Portocolom, Arta, Pollenca, Valldemossa, Deia, Soller depending on selected base and crowd strategy
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Adds variety and charm without changing the trip into a city-heavy itinerary.
- Estimated time: 2-5 hours per village cluster
- Intensity: low
- Cost posture: free / low, excluding meals/parking
- Booking or timing notes: Use village visits for lunches/dinners or short morning/evening walks; avoid stacking too many in one day.
- Source confidence: medium
- Traveler sentiment summary: Mallorca has many historic villages and small towns, but the most famous Tramuntana villages can be crowded, so timing and restraint matter.

### Activity: Short Camí de Cavalls coastal walk

- Activity ID (`activity_id`): activity-menorca-short-cami-de-cavalls
- Category: nature / walking
- Location or area: Menorca coastal segments; exact segment to select by base
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Matches the request for non-beach activity, short hiking, nature, and crowd avoidance.
- Estimated time: 1-3 hours
- Intensity: low to medium
- Cost posture: free / low
- Booking or timing notes: Prefer early morning or late afternoon to reduce heat and crowds; choose short segments near the base rather than full-day stages.
- Source confidence: medium-high
- Traveler sentiment summary: Menorca travel coverage consistently treats Camí de Cavalls as a core nature/walking experience; best for travelers who want scenery without a packed beach-only trip.

### Activity: Scenic quiet cove drive

- Activity ID (`activity_id`): activity-menorca-scenic-cove-drive
- Category: nature / beach access
- Location or area: Menorca south or north coast, depending on wind and base
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Traveler is willing to rent a car and drive a little to avoid overconcentrated beach areas.
- Estimated time: half day
- Intensity: low
- Cost posture: moderate, due to car rental and parking/fuel
- Booking or timing notes: Avoid the most famous coves at peak midday; use early/late beach windows and keep backup coves.
- Source confidence: medium
- Traveler sentiment summary: Not yet checked by destination-specific review source.

### Activity: Relaxed snorkeling cove

- Activity ID (`activity_id`): activity-menorca-snorkel-cove
- Category: beach / light activity
- Location or area: Menorca coves; exact spot depends on base and sea conditions
- Fit label: optional
- Traveler decision: selected
- Relevance reason: Adds a low-effort activity beyond lying on the beach while keeping the trip relaxed.
- Estimated time: 1-2 hours
- Intensity: low
- Cost posture: free / low
- Booking or timing notes: Conditions depend on wind/sea state.
- Source confidence: medium
- Traveler sentiment summary: Not yet checked by destination-specific review source.

### Activity: Quiet boat or cove day

- Activity ID (`activity_id`): activity-menorca-boat-cove-day
- Category: boat / beaches
- Location or area: Menorca south or north coast, depending on sea conditions and crowd strategy
- Fit label: optional
- Traveler decision: selected
- Relevance reason: Can reach less accessible coves without making the trip hiking-heavy.
- Estimated time: half day
- Intensity: low
- Cost posture: moderate / premium
- Booking or timing notes: Better as an optional add-on if budget allows and sea conditions are good.
- Source confidence: medium
- Traveler sentiment summary: Not yet checked by destination-specific review source.

### Activity: Quiet village dinner

- Activity ID (`activity_id`): activity-menorca-quiet-village-dinner
- Category: food / evening
- Location or area: Menorca; likely Ciutadella/Mahon old-town edge, Es Mercadal, Ferreries, or quiet coastal villages depending on base
- Fit label: strong_match
- Traveler decision: selected
- Relevance reason: Provides evening activity without nightlife or lively beach-town energy.
- Estimated time: 1.5-2.5 hours
- Intensity: low
- Cost posture: moderate
- Booking or timing notes: Choose quieter villages or hotel-area restaurants, avoiding party strips.
- Source confidence: medium
- Traveler sentiment summary: Not yet checked by destination-specific review source.

### Activity: S'Albufera des Grau nature visit

- Activity ID (`activity_id`): activity-menorca-albufera-des-grau
- Category: nature / wetlands / light walking
- Location or area: northeast Menorca
- Fit label: optional
- Traveler decision: selected
- Relevance reason: Adds a non-beach nature activity that fits relaxed pacing and crowd avoidance.
- Estimated time: 2-4 hours
- Intensity: low to medium
- Cost posture: free / low
- Booking or timing notes: Best kept flexible around weather, heat, and driving plan.
- Source confidence: medium-high
- Traveler sentiment summary: Current reporting emphasizes the park's ecological value and protected status; best suited for a calm nature break rather than a beach day.

### Activity: Menorca to Mallorca day trip

- Activity ID (`activity_id`): activity-menorca-to-mallorca-day-trip
- Category: inter-island day trip / sightseeing
- Location or area: Ciutadella to Alcudia, then north Mallorca if attempted
- Fit label: likely_mismatch
- Traveler decision: maybe
- Relevance reason: The traveler asked to include Mallorca only if recommended; it is possible but conflicts with relaxed pacing, low-crowd goals, and Menorca-focused beach/nature time.
- Estimated time: full day
- Intensity: medium to high
- Cost posture: premium, due to ferry plus local transport/car plus meals/activities
- Booking or timing notes: Only consider if ferry schedules align well and the traveler accepts a long logistics-heavy day; check September 2026 schedules before committing.
- Source confidence: medium
- Traveler sentiment summary: Inter-island ferry operators support the route, but a one-day "best of Mallorca" visit is more checklist-like than restful.

## Saved Backup: Menorca

- Backup destination candidate ID: destination-menorca-quiet-coves
- Backup status: save for after the Mallorca plan is finished
- Backup selected activities: activity-menorca-short-cami-de-cavalls, activity-menorca-scenic-cove-drive, activity-menorca-snorkel-cove, activity-menorca-boat-cove-day, activity-menorca-quiet-village-dinner, activity-menorca-albufera-des-grau
- Backup note: Menorca still fits the quiet cove/nature brief more cleanly; revisit after Mallorca if the traveler wants a second option.

## Planning State

- Discovery status: ready_for_plan
- Plan set ID (`plan_set_id`): plans-mallorca-september-2026
- Selected plan ID (`plan_id`): plan-mallorca-north-east-balanced
- Approval state: approved_for_generation
- Itinerary assumptions:
  - Mallorca is now the active primary destination
  - Menorca remains saved as a backup option to work on after Mallorca
  - Mallorca routing should avoid lively resort zones, crowded peak-time beach visits, and overpacked sightseeing
  - Mallorca routing should include relaxed beaches/coves, short hikes, a quiet cove drive, low-key dinners, a boat/snorkel option, and possibly one limited Tramuntana village/viewpoint day
  - Rental car is confirmed
  - No special accessibility needs
- Broad base-area notes if lodging unknown: none

### Plan Option: Southeast quiet coves base

- Plan ID (`plan_id`): plan-mallorca-southeast-quiet-coves
- Fit: Best default for a relaxed beach-first Mallorca trip with quiet coves, Mondrago, short nature walks, and low-key dinners.
- Core idea: Base around Santanyi, Cala Santanyi, Portopetro, or Portocolom and keep most days within the east/southeast so driving stays light and beach days stay calm.
- Trip shape: slow / beach-first / low-crowd strategy
- Base-area notes: Santanyi/Cala Santanyi/Portopetro/Portocolom area; exact lodging to verify later.
- Selected activities included: activity-mallorca-short-hike, activity-mallorca-quiet-cove-drive, activity-mallorca-snorkel-cove, activity-mallorca-boat-cove-day, activity-mallorca-quiet-village-dinner, activity-mallorca-mondrago-nature-visit, activity-mallorca-tramuntana-village-day, activity-mallorca-charming-villages
- Village/small-town handling: Use Santanyi and Portocolom naturally from the southeast base; add Arta if it fits a cove-drive day; keep Valldemossa/Deia/Soller as one limited Tramuntana layer, not a packed checklist.
- Segment IDs: segment-mallorca-se-01-arrival, segment-mallorca-se-02-mondrago, segment-mallorca-se-03-quiet-coves, segment-mallorca-se-04-boat-snorkel, segment-mallorca-se-05-short-hike, segment-mallorca-se-06-tramuntana-light, segment-mallorca-se-07-departure
- Main tradeoff: Less access to the north/Tramuntana without a longer scenic drive day.
- Adjustment resilience: high; beach/cove days can swap based on weather, crowds, and sea state.
- Recommended next step: select if relaxation and crowd avoidance matter most.

### Plan Option: North/east balanced variety base

- Plan ID (`plan_id`): plan-mallorca-north-east-balanced
- Fit: Better if the traveler wants more island variety while still avoiding nightlife and crowded resort routing.
- Core idea: Base near Pollenca/Port de Pollenca edge, Alcudia countryside, Arta, or a quiet northeast/east base, then combine coves, Llevant/short walks, one Tramuntana viewpoint/village day, and relaxed beach time.
- Trip shape: balanced / scenic / more driving
- Base-area notes: quiet Pollenca/Arta/northeast base strategy; avoid Alcudia strip and lively resort zones.
- Selected activities included: activity-mallorca-short-hike, activity-mallorca-quiet-cove-drive, activity-mallorca-snorkel-cove, activity-mallorca-boat-cove-day, activity-mallorca-quiet-village-dinner, activity-mallorca-mondrago-nature-visit, activity-mallorca-tramuntana-village-day, activity-mallorca-charming-villages
- Village/small-town handling: Use Pollenca and Arta as core charming-town stops; add one restrained Tramuntana route such as Valldemossa/Deia/Soller only if the traveler accepts more driving/crowd exposure.
- Segment IDs: segment-mallorca-ne-01-arrival, segment-mallorca-ne-02-north-cove, segment-mallorca-ne-03-short-hike, segment-mallorca-ne-04-tramuntana-light, segment-mallorca-ne-05-east-cove-drive, segment-mallorca-ne-06-boat-snorkel, segment-mallorca-ne-07-departure
- Main tradeoff: More driving and more crowd-management work than the southeast plan.
- Adjustment resilience: medium-high; strong variety, but longer drives make poor-weather or crowd pivots more important.
- Recommended next step: select if variety matters more than the calmest possible rhythm.

## Selected Plan Preview

- Selected plan ID (`plan_id`): plan-mallorca-north-east-balanced
- Status: pending_generation_approval
- Base strategy: quiet Pollenca/Arta/northeast base; avoid Alcudia strip and lively resort zones.
- Default deliverable if approved: webpage article

### Segment: Arrival and settle into quiet north/east base

- Segment ID (`segment_id`): segment-mallorca-ne-01-arrival
- Stop IDs (`stop_id`): stop-mallorca-arrival-palma, stop-mallorca-quiet-base-checkin
- Purpose: arrive from Madrid, collect rental car if using one, settle into a quieter base, and keep the first evening easy.

### Segment: North cove and village rhythm

- Segment ID (`segment_id`): segment-mallorca-ne-02-north-cove
- Stop IDs (`stop_id`): stop-mallorca-quiet-north-cove, stop-mallorca-pollenca-village
- Purpose: quiet beach/cove time, light swimming/snorkeling if conditions fit, and a charming Pollenca-style town stop.

### Segment: Short nature hike

- Segment ID (`segment_id`): segment-mallorca-ne-03-short-hike
- Stop IDs (`stop_id`): stop-mallorca-short-hike, stop-mallorca-relaxed-dinner
- Purpose: short morning or late-day hike, with the rest of the day left relaxed.

### Segment: Limited Tramuntana village/viewpoint day

- Segment ID (`segment_id`): segment-mallorca-ne-04-tramuntana-light
- Stop IDs (`stop_id`): stop-mallorca-tramuntana-viewpoint, stop-mallorca-valldemossa-or-soller
- Purpose: one restrained scenic/village day, avoiding a packed Tramuntana checklist.

### Segment: East cove drive and Arta

- Segment ID (`segment_id`): segment-mallorca-ne-05-east-cove-drive
- Stop IDs (`stop_id`): stop-mallorca-arta, stop-mallorca-east-cove
- Purpose: charming small town plus quiet cove drive, using early/late timing to reduce crowd exposure.

### Segment: Boat/snorkel or flexible beach day

- Segment ID (`segment_id`): segment-mallorca-ne-06-boat-snorkel
- Stop IDs (`stop_id`): stop-mallorca-boat-cove-day, stop-mallorca-snorkel-cove
- Purpose: optional calm boat/cove outing or backup beach day depending on sea state, weather, and budget.

### Segment: Departure buffer

- Segment ID (`segment_id`): segment-mallorca-ne-07-departure
- Stop IDs (`stop_id`): stop-mallorca-final-breakfast, stop-mallorca-departure-palma
- Purpose: keep departure day simple, with no fragile timing.

## Generation State

- Requested deliverable: local webpage article
- Artifact IDs: artifact-mallorca-local-webpage, artifact-mallorca-webpage-design, artifact-mallorca-webpage-content
- Local server URL: http://127.0.0.1:5173/
- Validation status: passed
- Final checker status: approved
- Revision IDs: none
- Place detail routes: `/places/pollenca`, `/places/arta`, `/places/quiet-north-east-coves`, `/places/serra-de-tramuntana`, `/places/mondrago-nature-beach`, `/places/boat-or-snorkeling-cove-day`
- Day detail map routes: `/days/day-1-arrival`, `/days/day-2-north-cove-pollenca`, `/days/day-3-short-hike-recovery`, `/days/day-4-tramuntana-light`, `/days/day-5-arta-east-cove`, `/days/day-6-boat-snorkel`, `/days/day-7-departure`

### Artifact: Mallorca local webpage article

- Artifact ID (`artifact_id`): artifact-mallorca-local-webpage
- Source files:
  - `src/data/tripData.ts`
  - `src/components/Hero.tsx`
  - `src/components/HeaderNav.tsx`
  - `src/components/Overview.tsx`
  - `src/components/ItineraryTimeline.tsx`
  - `src/components/DayCard.tsx`
  - `src/components/DayDetailPage.tsx`
  - `src/components/DayMap.tsx`
  - `src/components/PlacesSection.tsx`
  - `src/components/PlaceCard.tsx`
  - `src/components/PlaceDetailPage.tsx`
  - `src/components/DrivingNotes.tsx`
  - `src/components/LocalTips.tsx`
  - `src/components/Footer.tsx`
- Design document: `saved-plans/brief-september-18-24-trip-design.md`
- Content document: `saved-plans/brief-september-18-24-trip-content.md`
- Validation checks:
  - `npm run build`: passed
  - local server HTTP check: passed
  - detail route HTTP check at `/places/pollenca`: passed
  - day detail map route HTTP check at `/days/day-2-north-cove-pollenca`: passed
  - map marker accuracy review: passed for approved itinerary stops and documented day options only
  - clickable/keyboard-openable place cards: passed by code review and TypeScript build
  - stale Cuenca text scan in generated source: passed
  - old category label scan in generated source: passed
- Repair mode ran: no

## Destination Editorial Research

- Research required for webpage: yes
- Research status: complete
- Travel blog or guide pages inspected: source-lonely-planet-mallorca-week, source-gap-decaders-mallorca-road-trip, source-mallorca-plus-road-trip, source-the-mallorcan-pollenca, source-the-unlisted-tramuntana, source-mallorca-com-arta-beaches
- Traveler relevance criteria: relaxed pace, quiet coves, short hikes, village layer, rental car, crowd avoidance, September timing, no nightlife/lively resort strips
- Insights used in output:
  - Use the rental car for quiet coves, flexible exits, and villages that are calmer outside peak day-trip windows.
  - Keep the Tramuntana as one restrained scenic layer, with one or two village/viewpoint stops.
  - Use Pollenca for old-town charm, Pine Walk, and nearby Cala Sant Vicenc rather than a full sightseeing day.
  - Treat Arta as the inland anchor for east-cove drives and quieter beach days.
  - Pack water, shade, footwear, and backup coves for less-developed beaches.
  - September remains a good month for driving and beach/nature balance, but exact 2026 bookings still need verification.
- Insights excluded:
  - Palma-heavy sightseeing details: conflicts with quiet north/east route.
  - Beach-club/nightlife recommendations: conflicts with avoids.
  - Luxury hotel recommendations: lodging and budget are not verified.
  - Full-island checklist routes: too packed for the approved relaxed plan.

### Research Source: Lonely Planet Mallorca 7-day itinerary

- Source ID (`source_id`): source-lonely-planet-mallorca-week
- URL: https://www.lonelyplanet.com/articles/ultimate-seven-day-itinerary-mallorca
- Publisher or site: Lonely Planet
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Mallorca route and key towns
- Key points mentioned: Soller, Fornalutx, Sa Calobra, Pollenca, Valldemossa, Palma, Cala Pi, Santanyi
- Traveler-relevant insights used: Pollenca as an evening/town layer; Valldemossa or Soller selectively; mountain and cove drives should be taken slowly.
- Excluded points and reason: Palma-heavy and restaurant-specific items were not central to the approved route.

### Research Source: The Gap Decaders Mallorca road trip

- Source ID (`source_id`): source-gap-decaders-mallorca-road-trip
- URL: https://thegapdecaders.com/mallorca-road-trip/
- Publisher or site: The Gap Decaders
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Mallorca driving loop
- Key points mentioned: rental car value, half-hidden calas, quiet villages after day-trippers leave, compact loop, September/October timing
- Traveler-relevant insights used: car-based flexibility supports this traveler's quiet-cove and low-crowd profile.
- Excluded points and reason: full 7-10 day loop was not copied because the selected plan uses one north/east base strategy.

### Research Source: Mallorca Plus 7-day road trip

- Source ID (`source_id`): source-mallorca-plus-road-trip
- URL: https://www.mallorca-plus.de/en/blog/mallorca-island-road-trip-7-days
- Publisher or site: Mallorca Plus
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Mallorca road trip, Tramuntana, east coast coves, villages
- Key points mentioned: September/October road-trip fit, rental car need, Tramuntana, quiet east coves, sleepy villages
- Traveler-relevant insights used: September timing, rental car logic, and restrained Tramuntana pacing.
- Excluded points and reason: Palma-first structure was minimized to preserve a soft arrival.

### Research Source: The Mallorcan Pollenca guide

- Source ID (`source_id`): source-the-mallorcan-pollenca
- URL: https://www.themallorcan.com/blog/pollenca
- Publisher or site: The Mallorcan
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Pollenca, nearby beaches, Pine Walk, Cala Sant Vicenc
- Key points mentioned: Pollenca old town, Tramuntana access, Cala Formentor, Cala Sant Vicenc, Pine Walk
- Traveler-relevant insights used: Pollenca combines village charm and nearby relaxed beach access.
- Excluded points and reason: beach clubs and lodging picks were excluded due to low-nightlife preference and unverified budget.

### Research Source: The Unlisted Tramuntana guide

- Source ID (`source_id`): source-the-unlisted-tramuntana
- URL: https://www.theunlisted.es/en/blog/serra-de-tramuntana-guide
- Publisher or site: The Unlisted
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Serra de Tramuntana villages, drives, walks, coves
- Key points mentioned: UNESCO mountain range, Deia, Soller, Valldemossa, Fornalutx, Pollenca, Ma-10, coves and viewpoints
- Traveler-relevant insights used: slow scenic village/viewpoint day with limited stops.
- Excluded points and reason: hotel recommendations were excluded because lodging is unknown.

### Research Source: Mallorca.com beaches near Arta

- Source ID (`source_id`): source-mallorca-com-arta-beaches
- URL: https://www.mallorca.com/en/guide/places/arta/beaches
- Publisher or site: mallorca.com
- Retrieved at: 2026-07-19T00:00:00Z
- Destination coverage: Arta-side beaches and practical beach access
- Key points mentioned: Cala Torta, Sa Canova, Cala Mitjana, limited facilities, early/late timing, water, shade, snorkeling, coastal paths
- Traveler-relevant insights used: Arta works as a quiet east-cove pairing, but less-developed coves need supplies and backup choices.
- Excluded points and reason: rougher/longer hiking ideas were softened for the relaxed brief.

## Place Image Provenance

- Image provenance required for webpage: yes
- Image provenance status: complete
- Major place image IDs: image-mallorca-pollenca-pinewalk, image-mallorca-arta-steps, image-mallorca-cala-sant-vicenc, image-mallorca-serra-tramuntana, image-mallorca-mondrago-park, image-mallorca-cala-mondrago-water

### Place Image: Pollenca / Pine Walk

- Image ID (`image_id`): image-mallorca-pollenca-pinewalk
- Associated stop ID (`stop_id`): stop-mallorca-pollenca-village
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

### Place Image: Arta

- Image ID (`image_id`): image-mallorca-arta-steps
- Associated stop ID (`stop_id`): stop-mallorca-arta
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

### Place Image: Quiet north and east coves

- Image ID (`image_id`): image-mallorca-cala-sant-vicenc
- Associated stop ID (`stop_id`): stop-mallorca-quiet-north-cove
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

### Place Image: Serra de Tramuntana

- Image ID (`image_id`): image-mallorca-serra-tramuntana
- Associated stop ID (`stop_id`): stop-mallorca-tramuntana-viewpoint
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

### Place Image: Mondrago-style nature beach

- Image ID (`image_id`): image-mallorca-mondrago-park
- Associated stop ID (`stop_id`): stop-mallorca-east-cove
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

### Place Image: Boat or snorkeling cove day

- Image ID (`image_id`): image-mallorca-cala-mondrago-water
- Associated stop ID (`stop_id`): stop-mallorca-snorkel-cove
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

## Day Detail Map Provenance

- Day detail maps required for webpage: yes
- Day detail map status: complete
- Map provider: app-provided interactive in-page map using OpenStreetMap tiles
- Default viewport behavior: active day fit, with a `Fit day` control and a `Fit trip` control
- Traveler-added pins: supported as browser-local notes, visually distinct from validated itinerary markers
- Day map route pattern: `/days/{day_slug}`
- Day map IDs: day-map-mallorca-01-arrival, day-map-mallorca-02-north-cove-pollenca, day-map-mallorca-03-short-hike, day-map-mallorca-04-tramuntana, day-map-mallorca-05-arta-east-cove, day-map-mallorca-06-boat-snorkel, day-map-mallorca-07-departure
- Day map generation contract applied: yes; see `skills/orchestrator/references/day-map-generation-contract.md`
- Day-by-day pin coverage audit status: passed
- Concrete place pin rule: every concrete place connected to a day must be pinned on that day's map or explicitly listed as not pinned with a reason.

### Day Map Marker Accuracy Summary

- Included markers visible for trip orientation: Palma Airport, Pollenca, Alcudia old town, Arta, Cala Sant Vicenc, El Calvari, Pine Walk, Llevant Natural Park, Ermita de Betlem, Mondrago Natural Park, Cala Mesquida, Valldemossa, Soller, Deia, Port de Soller, Mirador de Sa Foradada, Sant Salvador Arta, Ses Paisses, Cala Torta, S'Amarador, Cala Mondrago, Portopetro, Santanyi
- Active day marker behavior: larger forest markers
- Trip context marker behavior: smaller blue markers
- Traveler-added marker behavior: terracotta plus markers stored locally by day
- Strict sequence days: Day 2 and Day 5
- Flexible day layers: Day 1, Day 3, Day 4, Day 6, Day 7
- Excluded candidates and reasons:
  - Easy village dinner: dinner village depends on the final base
  - Short nature hike: generic label is excluded while concrete options are pinned
  - Boat route: exact provider and route are not selected
  - Easy breakfast: breakfast depends on final lodging
- Marker accuracy validation: passed; every included marker maps to an approved itinerary stop or documented day option and includes a relevance reason.

## Internal Provenance Notes

- Official or primary sources checked:
  - Search attempted for official/local tourism sources for Menorca, Formentera, Cabo de Gata, and Costa Brava
  - Six current Mallorca travel blog or travel guide pages were inspected before regenerating the webpage
- Review/comment sources summarized:
  - Recent travel reporting and destination summaries for Menorca, Cabo de Gata, Formentera, Costa Brava/Mallorca-style alternatives
  - Mallorca guide/blog insights were paraphrased into place cards and practical tips
- Current-fact uncertainty:
  - Exact 2026 domestic flight schedules and lodging availability were not checked
  - Beach service availability in Formentera may change
  - Exact September 18-24, 2026 prices are not stable enough to treat as final quotes
  - September 2026 Menorca-Mallorca ferry times must be checked before any optional Mallorca day trip is booked
  - Exact Mallorca 2026 lodging and activity availability must be checked before final booking
- Visible citations requested: no
