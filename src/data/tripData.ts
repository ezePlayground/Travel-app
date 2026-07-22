export type PlaceCategory = 'Coast' | 'Nature' | 'Village' | 'Heritage' | 'Activity'
export type BadgeType = 'Imprescindible' | 'Opcional / si hay tiempo' | null
export type ImageConfidence = 'exact_place' | 'nearby_area' | 'representative_area'
export type DayMapMode = 'strict_sequence' | 'flexible_day_layer'
export type CoordinateConfidence = 'exact' | 'approximate' | 'blocked'

export interface ScheduleItem {
  time: string
  title: string
  duration: string
  description: string
  badgeType?: BadgeType
}

export interface ItineraryDay {
  slug: string
  day: string
  base: string
  theme: string
  drivingLevel: string
  approxDriveTime: string
  mapMode: DayMapMode
  mapSummary: string
  mapStops: DayMapStop[]
  excludedMapCandidates: Array<{ name: string; reason: string }>
  scheduleItems: ScheduleItem[]
  highlights: string[]
  why: string
  notes?: string
}

export interface DayMapStop {
  stopId: string
  segmentId: string
  sequenceIndex: number
  name: string
  time: string
  lat: number
  lng: number
  description: string
  coordinateConfidence: CoordinateConfidence
  coordinateSourceUrl: string
  relevanceReason: string
}

export interface Place {
  slug: string
  name: string
  categories: PlaceCategory[]
  bestAttractions: string[]
  whyImportant: string
  importantFact: string
  researchNote: string
  recommendedTime: string
  badgeType: BadgeType
  image: {
    src: string
    alt: string
    sourceName: string
    sourceUrl: string
    author: string
    license: string
    attributionRequired: boolean
    confidence: ImageConfidence
    representationCheck: string
    rejectedCandidateNotes: string
  }
  detail: PlaceDetail
}

export interface PlaceDetailImage {
  src: string
  alt: string
  caption: string
  sourceUrl: string
  author: string
  license: string
  confidence: ImageConfidence
}

export interface PlaceDetail {
  kicker: string
  title: string
  intro: string
  visitStyle: string
  quickFacts: Array<{ label: string; value: string }>
  whatToDo: string[]
  whatToSee: string[]
  surprisingHistory: string[]
  whereToEat: string[]
  whatToEat: string[]
  tips: string[]
  usefulData: Array<{ label: string; value: string }>
  gallery: PlaceDetailImage[]
}

export interface LocalTip {
  title: string
  text: string
  sourceLabel: string
}

export const heroChips = [
  '7 days',
  'Mallorca north/east',
  'Rental car confirmed',
  'Quiet coves',
  'Short hikes',
  'Village stops'
]

export const routeStats = [
  { label: 'Base strategy', value: 'Pollenca, Arta, or a quiet northeast base away from lively resort strips' },
  { label: 'Calmest beach rhythm', value: 'Early or late cove visits, with backup beaches by wind and crowd level' },
  { label: 'Village layer', value: 'Pollenca and Arta as core stops, with Tramuntana villages kept restrained' },
  { label: 'Flexible day', value: 'Boat or snorkel day can become a quiet beach or village day if the sea changes' }
]

export const itinerary: ItineraryDay[] = [
  {
    slug: 'day-1-arrival',
    day: 'Friday 18 September',
    base: 'North/east base',
    theme: 'Arrival from Madrid and a soft first evening',
    drivingLevel: 'Light',
    approxDriveTime: 'Palma airport to base: verify by lodging',
    mapMode: 'flexible_day_layer',
    mapSummary:
      'The map focuses on the real arrival orientation: Palma airport, then the quiet north/east base options around Pollenca, Alcudia, and Arta.',
    mapStops: [
      {
        stopId: 'stop-mallorca-arrival-palma',
        segmentId: 'segment-mallorca-ne-01-arrival',
        sequenceIndex: 1,
        name: 'Palma de Mallorca Airport',
        time: 'Arrival window',
        lat: 39.5517,
        lng: 2.7388,
        description: 'Landing point and rental-car pickup before driving to the quiet north/east base.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Palma+de+Mallorca+Airport',
        relevanceReason: 'The itinerary explicitly starts with flying Madrid to Palma and collecting the rental car.'
      },
      {
        stopId: 'stop-mallorca-arrival-pollenca-base',
        segmentId: 'segment-mallorca-ne-01-arrival',
        sequenceIndex: 2,
        name: 'Pollenca old town',
        time: 'Base option',
        lat: 39.8772,
        lng: 3.0163,
        description: 'Quiet north-base option with village dinner potential and easy access to north coves.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Pollenca+Mallorca',
        relevanceReason: 'Pollenca is explicitly named as one of the recommended calm north/east base choices for arrival night.'
      },
      {
        stopId: 'stop-mallorca-arrival-alcudia-village',
        segmentId: 'segment-mallorca-ne-01-arrival',
        sequenceIndex: 3,
        name: 'Alcudia old town',
        time: 'Nearby village option',
        lat: 39.8532,
        lng: 3.1214,
        description: 'Nearby walled-town option that helps the traveler understand the north-base area around Pollenca.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Alcudia+old+town+Mallorca',
        relevanceReason: 'Alcudia is a relevant nearby village for orienting the north-base arrival area without adding a busy resort strip marker.'
      },
      {
        stopId: 'stop-mallorca-arrival-arta-base',
        segmentId: 'segment-mallorca-ne-01-arrival',
        sequenceIndex: 4,
        name: 'Arta',
        time: 'Base option',
        lat: 39.6935,
        lng: 3.3491,
        description: 'Quiet east/northeast base option for a village dinner and later east-cove access.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Arta+Mallorca',
        relevanceReason: 'Arta is explicitly named as one of the calm north/east base choices and makes the arrival map useful for orientation.'
      }
    ],
    excludedMapCandidates: [
      {
        name: 'Easy village dinner',
        reason: 'Excluded because the dinner village depends on the final lodging base.'
      }
    ],
    scheduleItems: [
      {
        time: 'Arrival window',
        title: 'Fly Madrid to Palma and pick up the rental car',
        duration: 'Flexible',
        description:
          'Keep the first day simple: land, collect the car, avoid adding a major stop, and drive straight to the quiet north/east base.'
      },
      {
        time: 'Late afternoon',
        title: 'Check in around Pollenca, Arta, or a quiet northeast base',
        duration: '1-2 h',
        description:
          'The lodging choice should avoid lively resort strips. A calm base makes the rest of the itinerary easier to keep relaxed.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Evening',
        title: 'Easy village dinner',
        duration: '1.5-2 h',
        description:
          'Use the first evening for a slow dinner rather than sightseeing. Pollenca, Arta, or a quiet inland/coastal village works best.'
      }
    ],
    highlights: ['Madrid to Palma', 'rental car', 'quiet base', 'village dinner'],
    why:
      'The trip starts better if the first day protects energy. The car matters, but the real decision is choosing a base that avoids nightlife and crowd pressure.',
    notes: 'Exact flight and lodging times should be checked when September 2026 booking details are stable.'
  },
  {
    slug: 'day-2-north-cove-pollenca',
    day: 'Saturday 19 September',
    base: 'North/east base',
    theme: 'Quiet cove morning and Pollenca village time',
    drivingLevel: 'Light to medium',
    approxDriveTime: 'Short local drives, depending on base',
    mapMode: 'strict_sequence',
    mapSummary:
      'This day has a clear suggested flow: beach first, then Pollenca later, so the map uses numbered markers across the cove, old town, Calvari, and Pine Walk options.',
    mapStops: [
      {
        stopId: 'stop-mallorca-quiet-north-cove',
        segmentId: 'segment-mallorca-ne-02-north-cove',
        sequenceIndex: 1,
        name: 'Cala Sant Vicenc',
        time: 'Morning',
        lat: 39.9189,
        lng: 3.0556,
        description: 'Quiet north-cove swim or snorkel option before the beach gets busy.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Cala+Sant+Vicenc+Mallorca',
        relevanceReason: 'Cala Sant Vicenc is named in the approved place card and fits the morning quiet-cove plan.'
      },
      {
        stopId: 'stop-mallorca-pollenca-village',
        segmentId: 'segment-mallorca-ne-02-north-cove',
        sequenceIndex: 2,
        name: 'Pollenca old town',
        time: 'Late afternoon',
        lat: 39.8772,
        lng: 3.0163,
        description: 'Old-town walk, cafe, and relaxed dinner layer after the cove.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Pollenca+Mallorca',
        relevanceReason: 'Pollenca is the named village stop for the late-afternoon part of this day.'
      },
      {
        stopId: 'stop-mallorca-pollenca-calvari',
        segmentId: 'segment-mallorca-ne-02-north-cove',
        sequenceIndex: 3,
        name: 'El Calvari, Pollenca',
        time: 'Late afternoon option',
        lat: 39.8813,
        lng: 3.0149,
        description: 'Short viewpoint climb above Pollenca, best only if the heat is kind.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=El+Calvari+Pollenca+Mallorca',
        relevanceReason: 'El Calvari is a named Pollenca detail-page sight and a practical optional layer for the town stop.'
      },
      {
        stopId: 'stop-mallorca-pine-walk',
        segmentId: 'segment-mallorca-ne-02-north-cove',
        sequenceIndex: 4,
        name: 'Pine Walk, Port de Pollenca',
        time: 'Early evening option',
        lat: 39.9096,
        lng: 3.0869,
        description: 'Easy bay-side promenade if the day wants a soft coastal finish.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Pine+Walk+Port+de+Pollenca+Mallorca',
        relevanceReason: 'Pine Walk is named in the Pollenca place card and detail page as a relaxed nearby coastal option.'
      }
    ],
    excludedMapCandidates: [],
    scheduleItems: [
      {
        time: 'Morning',
        title: 'Quiet north or east cove',
        duration: '3-4 h',
        description:
          'Start early and choose the cove based on wind, parking, and crowd conditions. The goal is relaxed beach time, not chasing the most famous beach.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Midday',
        title: 'Simple beach lunch or shaded break',
        duration: '1-1.5 h',
        description:
          'Keep lunch easy so the day stays beach-first. If the beach gets crowded, move inland for a quieter pause.'
      },
      {
        time: 'Late afternoon',
        title: 'Pollenca old-town walk',
        duration: '1.5-2.5 h',
        description:
          'Add charm without making it a city day: a short walk, a cafe, and dinner or an early evening drink in town.',
        badgeType: 'Imprescindible'
      }
    ],
    highlights: ['quiet cove', 'snorkeling option', 'Pollenca', 'low-crowd timing'],
    why:
      'This day sets the Mallorca rhythm: beaches early or late, villages as soft cultural layers, and no packed sightseeing checklist.',
    notes: 'If the chosen cove is busy, switch to a backup rather than waiting out the crowd.'
  },
  {
    slug: 'day-3-short-hike-recovery',
    day: 'Sunday 20 September',
    base: 'North/east base',
    theme: 'Short hike and relaxed recovery',
    drivingLevel: 'Medium',
    approxDriveTime: 'Depends on selected trail',
    mapMode: 'flexible_day_layer',
    mapSummary:
      'The map shows concrete short-hike and recovery options, without forcing a route: Llevant/Betlem for the northeast, Mondrago for an easier nature-beach walk, and Cala Mesquida as a beach fallback.',
    mapStops: [
      {
        stopId: 'stop-mallorca-llevant-trailhead',
        segmentId: 'segment-mallorca-ne-03-short-hike',
        sequenceIndex: 1,
        name: 'Parc Natural de la Peninsula de Llevant',
        time: 'Morning option',
        lat: 39.7427,
        lng: 3.3731,
        description: 'Northeast nature-park trailhead area for a short, car-based hike option.',
        coordinateConfidence: 'approximate',
        coordinateSourceUrl:
          'https://www.google.com/maps/search/?api=1&query=Parc+Natural+de+la+Peninsula+de+Llevant+Mallorca',
        relevanceReason:
          'The itinerary names Llevant/northeast hiking as a flexible short-hike option, so this pins the real park area instead of leaving the day blank.'
      },
      {
        stopId: 'stop-mallorca-ermita-betlem',
        segmentId: 'segment-mallorca-ne-03-short-hike',
        sequenceIndex: 2,
        name: 'Ermita de Betlem',
        time: 'Morning option',
        lat: 39.7368,
        lng: 3.3055,
        description: 'Quiet northeast walking destination near Arta, useful when the day wants a short scenic hike.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Ermita+de+Betlem+Mallorca',
        relevanceReason:
          'Ermita de Betlem is a concrete northeast hiking option that fits the short-hike brief and avoids a vague mountain marker.'
      },
      {
        stopId: 'stop-mallorca-mondrago-nature-park',
        segmentId: 'segment-mallorca-ne-03-short-hike',
        sequenceIndex: 3,
        name: 'Mondrago Natural Park',
        time: 'Easy nature-beach option',
        lat: 39.3542,
        lng: 3.1887,
        description: 'Softer nature-walk option with beach recovery built in.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Mondrago+Natural+Park+Mallorca',
        relevanceReason:
          'Mondrago is named as one of the flexible hike/recovery areas and is also an approved key place for beach plus easy walking.'
      },
      {
        stopId: 'stop-mallorca-cala-mesquida-recovery',
        segmentId: 'segment-mallorca-ne-03-short-hike',
        sequenceIndex: 4,
        name: 'Cala Mesquida',
        time: 'Afternoon fallback',
        lat: 39.7446,
        lng: 3.4334,
        description: 'Spacious beach fallback after a short walk if the day needs more rest than hiking.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Cala+Mesquida+Mallorca',
        relevanceReason:
          'Cala Mesquida is named in the quiet-cove detail content as a practical east/northeast beach fallback.'
      }
    ],
    excludedMapCandidates: [
      {
        name: 'Short nature hike',
        reason:
          'The generic hike label is not pinned by itself; concrete options are pinned instead.'
      },
      {
        name: 'Village lunch or shaded coastal pause',
        reason: 'Excluded because the stop depends on the selected hike and base.'
      }
    ],
    scheduleItems: [
      {
        time: 'Morning',
        title: 'Short nature hike',
        duration: '1.5-3 h',
        description:
          'Pick a short route in the northeast, Llevant, Mondrago, or a manageable Tramuntana segment. Avoid exposed midday hiking.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Lunch',
        title: 'Village lunch or shaded coastal pause',
        duration: '1.5 h',
        description:
          'Use lunch as the recovery block. The route should feel like nature plus rest, not a full hiking day.'
      },
      {
        time: 'Afternoon',
        title: 'Optional beach or pool time',
        duration: '2-3 h',
        description:
          'Keep the afternoon flexible. If the morning hike was warm, make this the easiest water/rest block of the trip.'
      }
    ],
    highlights: ['short hike', 'nature', 'relaxed afternoon', 'no hard trek'],
    why:
      'The traveler wanted activities beyond lying on the beach, but still prefers a relaxed pace. A single short hike gives variety without overloading the day.',
    notes: 'Carry water and avoid midday sun on exposed routes.'
  },
  {
    slug: 'day-4-tramuntana-light',
    day: 'Monday 21 September',
    base: 'North/east base',
    theme: 'Limited Tramuntana village and viewpoint day',
    drivingLevel: 'Medium to high',
    approxDriveTime: 'Longer scenic day; keep it restrained',
    mapMode: 'flexible_day_layer',
    mapSummary:
      'The map shows the practical Tramuntana options without drawing a route, because the day should stay flexible and restrained.',
    mapStops: [
      {
        stopId: 'stop-mallorca-valldemossa-option',
        segmentId: 'segment-mallorca-ne-04-tramuntana-light',
        sequenceIndex: 1,
        name: 'Valldemossa',
        time: 'Late morning / lunch',
        lat: 39.7103,
        lng: 2.6222,
        description: 'Cultural mountain-village anchor if the day leans toward literary charm and stone lanes.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Valldemossa+Mallorca',
        relevanceReason: 'Valldemossa is explicitly named as one of the restrained village options for the Tramuntana day.'
      },
      {
        stopId: 'stop-mallorca-soller-option',
        segmentId: 'segment-mallorca-ne-04-tramuntana-light',
        sequenceIndex: 2,
        name: 'Soller',
        time: 'Late morning / lunch',
        lat: 39.7663,
        lng: 2.7152,
        description: 'Valley-and-tram village option if logistics favor the Soller side.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Soller+Mallorca',
        relevanceReason: 'Soller is explicitly named as the alternate village anchor for this flexible Tramuntana day.'
      },
      {
        stopId: 'stop-mallorca-deia-option',
        segmentId: 'segment-mallorca-ne-04-tramuntana-light',
        sequenceIndex: 3,
        name: 'Deia',
        time: 'Optional village layer',
        lat: 39.7484,
        lng: 2.6481,
        description: 'Optional stone-village layer only if the Tramuntana route stays calm.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Deia+Mallorca',
        relevanceReason: 'Deia is named in the itinerary as a possible Soller-side village pairing when logistics make sense.'
      },
      {
        stopId: 'stop-mallorca-port-de-soller-option',
        segmentId: 'segment-mallorca-ne-04-tramuntana-light',
        sequenceIndex: 4,
        name: 'Port de Soller',
        time: 'Optional tram / sea layer',
        lat: 39.7972,
        lng: 2.6965,
        description: 'Sea-side Soller extension if the day chooses the tram, port, and valley version.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Port+de+Soller+Mallorca',
        relevanceReason: 'Port de Soller is named in the Tramuntana detail content as part of the Soller tram-and-sea option.'
      },
      {
        stopId: 'stop-mallorca-sa-foradada-viewpoint',
        segmentId: 'segment-mallorca-ne-04-tramuntana-light',
        sequenceIndex: 5,
        name: 'Mirador de Sa Foradada',
        time: 'Viewpoint option',
        lat: 39.752,
        lng: 2.6272,
        description: 'Specific viewpoint option near Valldemossa/Deia when parking and crowds are reasonable.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Mirador+de+Sa+Foradada+Mallorca',
        relevanceReason:
          'The day allows one viewpoint if it is practical, so this pins a specific relevant viewpoint instead of a generic mountain point.'
      }
    ],
    excludedMapCandidates: [],
    scheduleItems: [
      {
        time: 'Morning',
        title: 'Drive toward the Serra de Tramuntana',
        duration: 'Flexible',
        description:
          'This is the one day that can include more driving. Start early and avoid trying to cover every famous village.'
      },
      {
        time: 'Late morning / lunch',
        title: 'One or two restrained village stops',
        duration: '3-4 h',
        description:
          'Choose a limited route such as Valldemossa plus a viewpoint, or Soller/Deia if logistics make sense. The goal is charm and scenery, not a checklist.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Late afternoon',
        title: 'Return before the day becomes tiring',
        duration: 'Flexible',
        description:
          'Leave margin for traffic, parking, and crowds. If the area feels too busy, cut the route short and return to the base.'
      }
    ],
    highlights: ['Tramuntana', 'Valldemossa or Soller', 'viewpoints', 'village charm'],
    why:
      'Mallorca earns its place over Menorca by adding variety. This day gives that variety while respecting the relaxed, low-crowd brief.',
    notes: 'Do not stack Valldemossa, Deia, Soller, Fornalutx, and multiple viewpoints into one day.'
  },
  {
    slug: 'day-5-arta-east-cove',
    day: 'Tuesday 22 September',
    base: 'North/east base',
    theme: 'Arta and east cove drive',
    drivingLevel: 'Medium',
    approxDriveTime: 'Short to moderate cove drives',
    mapMode: 'strict_sequence',
    mapSummary:
      'This day has the clearest town-to-cove order, so the map uses numbered markers across Arta, its main sights, and the east-cove options.',
    mapStops: [
      {
        stopId: 'stop-mallorca-arta',
        segmentId: 'segment-mallorca-ne-05-east-cove-drive',
        sequenceIndex: 1,
        name: 'Arta',
        time: 'Morning',
        lat: 39.6935,
        lng: 3.3491,
        description: 'Small-town stop for Sant Salvador, old streets, coffee, or market time.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Arta+Mallorca',
        relevanceReason: 'Arta is the named morning town stop in the approved itinerary.'
      },
      {
        stopId: 'stop-mallorca-sant-salvador-arta',
        segmentId: 'segment-mallorca-ne-05-east-cove-drive',
        sequenceIndex: 2,
        name: 'Santuari de Sant Salvador, Arta',
        time: 'Morning',
        lat: 39.6968,
        lng: 3.3512,
        description: 'Short climb and viewpoint above Arta, named as the main town sight.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl:
          'https://www.google.com/maps/search/?api=1&query=Santuari+de+Sant+Salvador+Arta+Mallorca',
        relevanceReason: 'Sant Salvador is the main Arta sight in the place card and detail page.'
      },
      {
        stopId: 'stop-mallorca-ses-paisses',
        segmentId: 'segment-mallorca-ne-05-east-cove-drive',
        sequenceIndex: 3,
        name: 'Ses Paisses',
        time: 'Optional ancient-history stop',
        lat: 39.6961,
        lng: 3.3407,
        description: 'Optional Talayotic site before beach time if the morning has enough margin.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Ses+Paisses+Arta+Mallorca',
        relevanceReason: 'Ses Paisses is named in the Arta detail content as the one ancient-history stop worth considering.'
      },
      {
        stopId: 'stop-mallorca-east-cove',
        segmentId: 'segment-mallorca-ne-05-east-cove-drive',
        sequenceIndex: 4,
        name: 'Cala Torta',
        time: 'Midday / afternoon',
        lat: 39.7509,
        lng: 3.4196,
        description: 'East-cove example that matches the quieter, wilder beach strategy after Arta.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Cala+Torta+Mallorca',
        relevanceReason: 'Cala Torta is named in the approved cove card and pairs directly with the Arta east-cove drive.'
      },
      {
        stopId: 'stop-mallorca-cala-mesquida',
        segmentId: 'segment-mallorca-ne-05-east-cove-drive',
        sequenceIndex: 5,
        name: 'Cala Mesquida',
        time: 'Backup east cove',
        lat: 39.7446,
        lng: 3.4334,
        description: 'Nearby spacious beach backup if Cala Torta parking, wind, or access is not right.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Cala+Mesquida+Mallorca',
        relevanceReason: 'Cala Mesquida is named in the quiet-cove detail content as a practical east-cove backup near Arta.'
      }
    ],
    excludedMapCandidates: [],
    scheduleItems: [
      {
        time: 'Morning',
        title: 'Arta small-town stop',
        duration: '1.5-2.5 h',
        description:
          'Use Arta for the charming-town layer: a slow walk, coffee, and a low-pressure cultural stop before the beach.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Midday / afternoon',
        title: 'East cove drive with backup beaches',
        duration: '3-4 h',
        description:
          'Use the car to reach quieter coves, but avoid peak-time pressure at famous spots. Keep two backups based on parking, wind, and crowds.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Evening',
        title: 'Quiet village dinner',
        duration: '1.5-2 h',
        description:
          'Stay away from nightlife resort areas and choose a calm dinner in Arta, Pollenca, or near the base.'
      }
    ],
    highlights: ['Arta', 'east coves', 'scenic drive', 'quiet dinner'],
    why:
      'This is the cleanest blend of the selected profile: small town, quiet cove, rental-car flexibility, and no nightlife.',
    notes: 'Crowd avoidance matters more than visiting the most famous beach.'
  },
  {
    slug: 'day-6-boat-snorkel',
    day: 'Wednesday 23 September',
    base: 'North/east base',
    theme: 'Boat, snorkeling, or flexible beach day',
    drivingLevel: 'Light',
    approxDriveTime: 'Minimal if departure point is near base',
    mapMode: 'flexible_day_layer',
    mapSummary:
      'The map shows realistic calm-water, beach, harbor, and food anchors, but does not draw a route because the boat/snorkel choice depends on sea state.',
    mapStops: [
      {
        stopId: 'stop-mallorca-snorkel-cove',
        segmentId: 'segment-mallorca-ne-06-boat-snorkel',
        sequenceIndex: 1,
        name: 'Cala Mondrago',
        time: 'Morning',
        lat: 39.3511,
        lng: 3.1877,
        description: 'Sheltered cove option for a calm swim or snorkel backup.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Cala+Mondrago+Mallorca',
        relevanceReason: 'Cala Mondrago appears in the approved snorkeling/cove-day detail content as the calm-water fallback.'
      },
      {
        stopId: 'stop-mallorca-samarador',
        segmentId: 'segment-mallorca-ne-06-boat-snorkel',
        sequenceIndex: 2,
        name: "S'Amarador",
        time: 'Beach option',
        lat: 39.3503,
        lng: 3.1841,
        description: 'Neighboring Mondrago beach option for a quieter swim or short coastal path.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=S%27Amarador+Mallorca',
        relevanceReason: "S'Amarador is named in the Mondrago detail content as one of the main linked beaches."
      },
      {
        stopId: 'stop-mallorca-boat-cove-day',
        segmentId: 'segment-mallorca-ne-06-boat-snorkel',
        sequenceIndex: 3,
        name: 'Portopetro',
        time: 'Morning / lunch',
        lat: 39.3629,
        lng: 3.2102,
        description: 'Low-key harbor base for a calm boat/cove outing or seafood lunch afterward.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Portopetro+Mallorca',
        relevanceReason: 'Portopetro is named in the approved day detail as the practical food-and-harbor base.'
      },
      {
        stopId: 'stop-mallorca-santanyi-meal',
        segmentId: 'segment-mallorca-ne-06-boat-snorkel',
        sequenceIndex: 4,
        name: 'Santanyi',
        time: 'Meal fallback',
        lat: 39.3546,
        lng: 3.1288,
        description: 'Nearby inland meal option if the water plan finishes around Mondrago.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Santanyi+Mallorca',
        relevanceReason: 'Santanyi is named in the Mondrago detail content as a practical food fallback after the beach.'
      }
    ],
    excludedMapCandidates: [
      {
        name: 'Boat route',
        reason: 'Excluded because the exact provider and sea route are not selected.'
      }
    ],
    scheduleItems: [
      {
        time: 'Morning',
        title: 'Calm boat or cove outing',
        duration: 'Half day',
        description:
          'Choose a quiet, nature-focused boat or cove outing if sea conditions and budget fit. Avoid party boats or crowded excursion formats.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Alternative',
        title: 'Snorkeling or backup beach',
        duration: '2-4 h',
        description:
          'If sea state, wind, or availability is not right, turn this into a relaxed snorkel or beach day instead of forcing the excursion.',
        badgeType: 'Opcional / si hay tiempo'
      },
      {
        time: 'Evening',
        title: 'Last slow village dinner',
        duration: '1.5-2 h',
        description:
          'Keep the last full evening easy and close to the base, with no fragile timing.'
      }
    ],
    highlights: ['boat option', 'snorkeling', 'backup beach', 'flexible pacing'],
    why:
      'A flexible water day protects the trip from weather and sea-state changes while keeping the beach focus intact.',
    notes: 'Book only after checking conditions and cancellation flexibility.'
  },
  {
    slug: 'day-7-departure',
    day: 'Thursday 24 September',
    base: 'Palma departure',
    theme: 'Simple departure buffer',
    drivingLevel: 'Medium',
    approxDriveTime: 'Base to Palma airport: verify by lodging',
    mapMode: 'flexible_day_layer',
    mapSummary:
      'The airport is the only confirmed day stop, while the rest of the trip pins stay visible for orientation before departure.',
    mapStops: [
      {
        stopId: 'stop-mallorca-departure-palma',
        segmentId: 'segment-mallorca-ne-07-departure',
        sequenceIndex: 1,
        name: 'Palma de Mallorca Airport',
        time: 'Before flight',
        lat: 39.5517,
        lng: 2.7388,
        description: 'Return the rental car and fly back to Madrid.',
        coordinateConfidence: 'exact',
        coordinateSourceUrl: 'https://www.google.com/maps/search/?api=1&query=Palma+de+Mallorca+Airport',
        relevanceReason: 'The itinerary explicitly ends with car return and departure from Palma Airport.'
      }
    ],
    excludedMapCandidates: [
      {
        name: 'Easy breakfast',
        reason: 'Excluded because breakfast depends on the final lodging location.'
      }
    ],
    scheduleItems: [
      {
        time: 'Morning',
        title: 'Easy breakfast and check-out',
        duration: '1-2 h',
        description:
          'Do not plan a fragile final morning. Pack, check traffic, and leave margin for fuel, car return, and airport timing.'
      },
      {
        time: 'Before flight',
        title: 'Return car and fly back to Madrid',
        duration: 'Flexible',
        description:
          'Use the final day as a buffer. If the flight is late, add a short nearby stop only after confirming timing.',
        badgeType: 'Imprescindible'
      }
    ],
    highlights: ['departure buffer', 'car return', 'Palma airport', 'Madrid'],
    why:
      'The itinerary is strongest if the last day protects the flight and avoids last-minute island driving stress.',
    notes: 'If lodging ends up far from Palma, keep this day even lighter.'
  }
]

export const places: Place[] = [
  {
    slug: 'pollenca',
    name: 'Pollenca',
    categories: ['Village', 'Heritage'],
    bestAttractions: ['old-town walk', 'Pine Walk', 'Cala Sant Vicenc', 'slow village dinner'],
    whyImportant:
      'It gives the route a charming small-town anchor without turning the trip into a city itinerary. The best use is a late-day wander, dinner, or a short coast pairing rather than a full sightseeing block.',
    importantFact: 'Use Pollenca as the gentle north base layer: town first, nearby coves second, no checklist pace.',
    researchNote:
      'Recent guide coverage points to Pollenca for its easy mix of old town, Tramuntana access, Pine Walk, and Cala Sant Vicenc, which fits the relaxed beach-plus-village profile.',
    recommendedTime: '1.5-3 h',
    badgeType: 'Imprescindible',
    image: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pinewalk.JPG?width=1000',
      alt: 'Pine Walk promenade beside the water in Port de Pollenca, Mallorca',
      sourceName: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pinewalk.JPG',
      author: 'Haydn Vernals',
      license: 'CC BY-SA / GFDL',
      attributionRequired: true,
      confidence: 'exact_place',
      representationCheck: 'Pass: the photo shows Pine Walk, one of the named Pollenca card stops.',
      rejectedCandidateNotes: 'Skipped generic beach and village images that did not clearly show a Pollenca stop.'
    },
    detail: {
      kicker: 'Village + easy coast layer',
      title: 'Pollenca without turning it into a busy city day',
      intro:
        'Use Pollenca as the soft cultural anchor of the north: a slow old-town walk, a Calvari climb if the heat is kind, and Pine Walk or Cala Sant Vicenc when you want the sea nearby.',
      visitStyle:
        'Best as a late afternoon and dinner stop, or as a morning town walk before a beach block. Keep the visit loose and avoid stacking every nearby sight.',
      quickFacts: [
        { label: 'Best window', value: 'Morning for Calvari, late afternoon for Pine Walk and dinner' },
        { label: 'Pace', value: 'Slow wander, cafe, one viewpoint, then food' },
        { label: 'Food mood', value: 'Old-town celler or quieter square-side dinner' }
      ],
      whatToDo: [
        'Walk the old town around Placa Major, then drift into the smaller lanes instead of staying only on the main square.',
        'Climb the Calvari steps early or late if the day is not too hot.',
        'Pair town time with Pine Walk in Port de Pollenca or a short Cala Sant Vicenc beach stop.'
      ],
      whatToSee: [
        'El Calvari for the staircase, cypress trees, crosses, and views over the town.',
        'Placa Major and the church area for the most classic village atmosphere.',
        'Pine Walk for an easy seaside promenade with calm water and bay views.'
      ],
      surprisingHistory: [
        'The Calvari hill was first held by the Knights Templar after King Jaume I conquered Mallorca in 1229.',
        'The old name of the hill translates roughly as Mount of Gallows, because the Templars administered justice there.',
        'Pollença is tied to ancient Pollentia and sits between the Tramuntana foothills and the bay, which explains why it feels both inland and coastal.'
      ],
      whereToEat: [
        'For the most local-feeling meal, eat in the inland old town rather than defaulting to the port.',
        'Celler El Moli works as the traditional lunch idea, while Celler La Parra is the fuller wood-grill dinner idea; both need current opening checks and booking.',
        'If you want sea views, move to Port de Pollenca and treat it as a separate, slightly more coastal dining scene.'
      ],
      whatToEat: [
        'Pa amb oli, grilled lamb or pork, and simple Mallorcan cellar dishes.',
        'Almond cake or another local dessert after a lighter village dinner.',
        'Seafood only if you decide to eat down by the port.'
      ],
      tips: [
        'Do Calvari before the sun is high; it is not a good midday climb in September warmth.',
        'Do not try to combine Calvari, Formentor, Cala Sant Vicenc, Pine Walk, and a long dinner in one block.',
        'Book the traditional restaurants ahead, especially around weekends or festival nights.'
      ],
      usefulData: [
        { label: 'Good pairing', value: 'Cala Sant Vicenc morning + Pollenca dinner' },
        { label: 'Avoid', value: 'Arriving hungry with no reservation in peak dining hours' },
        { label: 'Fallback', value: 'Skip the climb and keep only the old-town wander plus Pine Walk' }
      ],
      gallery: [
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pinewalk.JPG?width=1200',
          alt: 'Pine Walk promenade beside the bay in Port de Pollenca',
          caption: 'Pine Walk, the calm seaside version of Pollenca.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pinewalk.JPG',
          author: 'Haydn Vernals',
          license: 'CC BY-SA / GFDL',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Calle%20de%20calvari%20%28Pollen%C3%A7a%29.JPG?width=1200',
          alt: 'Stone steps climbing toward Calvari in Pollenca',
          caption: 'The Calvari climb is short, memorable, and best outside the heat.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Calle_de_calvari_(Pollen%C3%A7a).JPG',
          author: 'Vuxi',
          license: 'CC BY-SA 3.0',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pollenca.jpg?width=1200',
          alt: 'View over Pollenca town in northern Mallorca',
          caption: 'Pollenca sits between village streets, hills, and the northern coast.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pollenca.jpg',
          author: 'Ballerstaller',
          license: 'CC BY-SA 3.0 / GFDL',
          confidence: 'exact_place'
        }
      ]
    }
  },
  {
    slug: 'arta',
    name: 'Arta',
    categories: ['Village', 'Heritage'],
    bestAttractions: ['Sant Salvador steps', 'old streets', 'coffee stop', 'east-cove pairing'],
    whyImportant:
      'Arta fits the request for charming towns and pairs naturally with an east-coast cove drive. It keeps the day varied without pulling the route into Palma or nightlife zones.',
    importantFact: 'Pair Arta with a wild-cove morning or a late beach window, not with a long town-hopping day.',
    researchNote:
      'East-coast guides frame Arta as the inland anchor for less-developed coves, which matches the car-based quiet-cove strategy.',
    recommendedTime: '1.5-2.5 h',
    badgeType: 'Imprescindible',
    image: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Treppe%20Arta.jpg?width=1000',
      alt: 'Stone steps at the Sanctuary of Sant Salvador in Arta, Mallorca',
      sourceName: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Treppe_Arta.jpg',
      author: 'Olaf Meister',
      license: 'CC BY-SA 4.0',
      attributionRequired: true,
      confidence: 'exact_place',
      representationCheck: 'Pass: the photo shows the Sant Salvador steps in Arta, a named attraction on the card.',
      rejectedCandidateNotes: 'Skipped generic old-street images without a clear Arta landmark.'
    },
    detail: {
      kicker: 'Heritage town + east-cove launchpad',
      title: 'Arta as the quiet east-side culture stop',
      intro:
        'Arta is the right kind of village stop for this trip: old streets, a short climb to Sant Salvador, and easy access to wilder northeast coves without pushing you toward resort areas.',
      visitStyle:
        'Use it as a morning town stop before a cove, or as a late-day wander after beach time. The town is worth seeing, but it should not become a long museum day.',
      quickFacts: [
        { label: 'Best window', value: 'Morning for market or Sant Salvador, late afternoon for softer light' },
        { label: 'Pace', value: '1.5 to 2.5 hours plus food if needed' },
        { label: 'Food mood', value: 'Main square cafes, traditional Mallorcan dishes, simple local lunch' }
      ],
      whatToDo: [
        'Climb to Sant Salvador for the view across town and toward the coast.',
        'Wander Carrer de Ciutat and the old lanes before choosing a cafe or lunch stop.',
        'If it is Tuesday morning, keep space for the market instead of adding another village.'
      ],
      whatToSee: [
        'Sant Salvador Sanctuary and the walled hilltop complex.',
        'The parish church and historic center route through sandstone streets.',
        'Ses Paisses if you want one ancient-history stop before beach time.'
      ],
      surprisingHistory: [
        'Ses Paisses is a Talayotic site dating back to around 850 BC, which makes Arta feel much older than its hilltop medieval profile.',
        'Sant Salvador was built in the 14th century, and the sanctuary sits above the town with 180 steps leading up.',
        'The town preserves a strong craft identity, including pottery and basketry tied to local markets.'
      ],
      whereToEat: [
        'Eat around Placa del Conqueridor if you want the easiest village lunch.',
        'Use Arta for coffee, a light lunch, or early dinner before/after the east-cove drive.',
        'If you want a named option, Restaurant Sant Salvador and Ca n Balaguer are common local-guide references, but check current hours before relying on either.'
      ],
      whatToEat: [
        'Sobrassada, local cheese, olives, and simple market-style snacks.',
        'Porcella rostida or grilled meats if you want a heavier traditional meal.',
        'Bunyols or another local sweet if the timing lines up with a bakery or festival stall.'
      ],
      tips: [
        'Do Sant Salvador first if it is warm; the steps are short but exposed.',
        'Market day is useful, but it changes parking pressure. Arrive early or park once and walk.',
        'After Arta, pick one cove. Trying to visit several wild beaches in one afternoon makes the day feel fussy.'
      ],
      usefulData: [
        { label: 'Good pairing', value: 'Arta morning + Cala Torta or Cala Mesquida later' },
        { label: 'Parking logic', value: 'Use the edge of town and walk in when the center is busy' },
        { label: 'Fallback', value: 'Coffee + Sant Salvador only, then beach' }
      ],
      gallery: [
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Treppe%20Arta.jpg?width=1200',
          alt: 'Stone steps at Sant Salvador in Arta',
          caption: 'The Sant Salvador steps give Arta its best quick-view moment.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Treppe_Arta.jpg',
          author: 'Olaf Meister',
          license: 'CC BY-SA 4.0',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Art%C3%A0%20Sant%20Salvador%2001.jpg?width=1200',
          alt: 'Sant Salvador sanctuary above Arta in Mallorca',
          caption: 'Sant Salvador is the town landmark to prioritize.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Art%C3%A0_Sant_Salvador_01.jpg',
          author: 'Olaf Tausch',
          license: 'CC BY-SA 3.0 / GFDL',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carrer%20del%20Sol%20Arta%20Mallorca.jpg?width=1200',
          alt: 'Narrow stone street in the old town of Arta',
          caption: 'Arta is strongest when you let the old streets be the plan.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Carrer_del_Sol_Arta_Mallorca.jpg',
          author: 'Steffen Mokosch',
          license: 'CC BY-SA 4.0',
          confidence: 'exact_place'
        }
      ]
    }
  },
  {
    slug: 'quiet-north-east-coves',
    name: 'Quiet north and east coves',
    categories: ['Coast', 'Nature'],
    bestAttractions: ['Cala Sant Vicenc', 'Cala Torta', 'backup coves', 'morning swims'],
    whyImportant:
      'The trip is still beach-first. The best days depend on choosing coves by wind, parking, facilities, and crowd level instead of chasing whichever beach is most famous.',
    importantFact: 'For wilder coves, pack water, shade, and a backup. Some of the prettiest spots have limited facilities.',
    researchNote:
      'Several east and north coast guides recommend early or late timing, realistic parking expectations, and extra supplies for less-developed coves.',
    recommendedTime: 'Half day blocks',
    badgeType: 'Imprescindible',
    image: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20St.%20Vicenc%20-%20Mallorca.jpg?width=1000',
      alt: 'Turquoise water and rocky edges at Cala Sant Vicenc in northern Mallorca',
      sourceName: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_St._Vicenc_-_Mallorca.jpg',
      author: 'Barry Lewis',
      license: 'CC BY 2.0',
      attributionRequired: true,
      confidence: 'representative_area',
      representationCheck: 'Pass: the card is a broad north/east cove cluster and the photo shows Cala Sant Vicenc, one of its named cove examples.',
      rejectedCandidateNotes: 'Skipped generic turquoise-water images that did not identify a Mallorca cove.'
    },
    detail: {
      kicker: 'Beach-first, crowd-aware',
      title: 'Quiet coves without chasing the famous beach list',
      intro:
        'This is the beach layer of the trip. The trick is choosing coves by conditions, parking, shade, and mood, not by whatever beach is most viral that week.',
      visitStyle:
        'Pick one primary cove and one backup. Go early or late, bring supplies, and leave if parking or wind makes the beach feel wrong.',
      quickFacts: [
        { label: 'Best window', value: 'Early morning swims or late afternoon dips' },
        { label: 'Pace', value: 'Half-day beach blocks, not a cove marathon' },
        { label: 'Food mood', value: 'Picnic, beach kiosk, or village lunch after leaving the cove' }
      ],
      whatToDo: [
        'Swim and snorkel at Cala Sant Vicenc when you want a north-side cove that still has services nearby.',
        'Use Cala Torta or Cala Mesquida as the wilder east-side option if wind, road access, and walking conditions make sense.',
        'Keep a simple beach rhythm: arrive, swim, rest, leave before it becomes a parking problem.'
      ],
      whatToSee: [
        'Rocky edges and clear water at Cala Sant Vicenc.',
        'The dune and cliff setting around Cala Torta and Cala Mesquida.',
        'Morning light on the north/east coast before the beaches fill.'
      ],
      surprisingHistory: [
        'Cala Sant Vicenc has long attracted artists because of its dramatic landscape and natural setting.',
        'Cala Torta access has been restricted to protect its fragile dunes, so the harder approach is part of the conservation story.',
        'Some wild coves in the area feel remote even though they are not far from Arta or Pollenca.'
      ],
      whereToEat: [
        'Do not rely on wild coves for a proper meal. Pack water and snacks first.',
        'For Cala Torta, expect only a simple kiosk/chiringuito style option when operating, not a guaranteed restaurant plan.',
        'After a beach morning, eat in Arta, Pollenca, or Port de Pollenca depending on which coast you chose.'
      ],
      whatToEat: [
        'Beach picnic food: fruit, bocadillos, olives, and plenty of water.',
        'Fresh grilled fish only if a beach kiosk is clearly open and conditions feel easy.',
        'A proper Mallorcan lunch back in town if the cove has no facilities.'
      ],
      tips: [
        'Bring shade, water, and shoes you can walk in. Some of the better coves are not flip-flop friendly.',
        'Check wind before choosing the beach; north/east coves can change fast.',
        'If the first cove is crowded, leave quickly and use the backup instead of waiting around.'
      ],
      usefulData: [
        { label: 'Good pairing', value: 'Cala Sant Vicenc + Pollenca, or Cala Torta/Cala Mesquida + Arta' },
        { label: 'Avoid', value: 'Planning lunch around an unverified beach kiosk' },
        { label: 'Fallback', value: 'Switch to Pine Walk or a town lunch if sea state is poor' }
      ],
      gallery: [
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20St.%20Vicenc%20-%20Mallorca.jpg?width=1200',
          alt: 'Cala Sant Vicenc in northern Mallorca',
          caption: 'Cala Sant Vicenc is the easy north-cove example.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_St._Vicenc_-_Mallorca.jpg',
          author: 'Barry Lewis',
          license: 'CC BY 2.0',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20Torta.JPG?width=1200',
          alt: 'Cala Torta beach on the northeast coast of Mallorca',
          caption: 'Cala Torta is wilder and needs a practical backup plan.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_Torta.JPG',
          author: 'Olaf Tausch',
          license: 'CC BY-SA 3.0 / GFDL',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Strand%20Cala%20Mesquida.jpg?width=1200',
          alt: 'Wide sandy beach and dunes at Cala Mesquida in Mallorca',
          caption: 'Cala Mesquida gives more space but still needs wind awareness.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Strand_Cala_Mesquida.jpg',
          author: 'Rosa-Maria Rinkl',
          license: 'CC BY-SA 4.0',
          confidence: 'exact_place'
        }
      ]
    }
  },
  {
    slug: 'serra-de-tramuntana',
    name: 'Serra de Tramuntana',
    categories: ['Nature', 'Village', 'Heritage'],
    bestAttractions: ['Valldemossa or Soller', 'viewpoints', 'scenic drive', 'short walks'],
    whyImportant:
      'This is the variety day: mountains, villages, viewpoints, and a bigger sense of Mallorca beyond the coast. It should feel scenic and spacious, not like a greatest-hits race.',
    importantFact: 'Keep it restrained. Pick one or two villages/viewpoints and leave before the day turns into traffic management.',
    researchNote:
      'Multiple 2026 guides call the Tramuntana the island edge for dramatic drives, honey-stone villages, and walking, but they also reward slow stops over rushing.',
    recommendedTime: 'One limited day',
    badgeType: 'Imprescindible',
    image: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Serra_de_Tramuntana_Mallorca_msu_2018-4084.jpg?width=1000',
      alt: 'Mountain and sea landscape in the Serra de Tramuntana near Cala Tuent, Mallorca',
      sourceName: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Serra_de_Tramuntana_Mallorca_msu_2018-4084.jpg',
      author: 'Matthias Sussen',
      license: 'CC BY-SA 4.0',
      attributionRequired: true,
      confidence: 'representative_area',
      representationCheck: 'Pass: the card represents the Serra de Tramuntana as a broad scenic area and the photo shows that mountain-and-sea landscape near Cala Tuent.',
      rejectedCandidateNotes: 'Skipped village-only or mood-only mountain images that did not communicate the route landscape.'
    },
    detail: {
      kicker: 'One scenic mountain day',
      title: 'Serra de Tramuntana, but keep it restrained',
      intro:
        'The Tramuntana day gives Mallorca its mountain-and-village depth. The best version is one clear route, one or two stops, and enough restraint to avoid traffic fatigue.',
      visitStyle:
        'Choose Valldemossa or Soller as the anchor, not both plus Deia plus Fornalutx plus viewpoints. This day should feel scenic, not like a checklist.',
      quickFacts: [
        { label: 'Best window', value: 'Start early and leave before the late-afternoon traffic pinch' },
        { label: 'Pace', value: 'One limited mountain day' },
        { label: 'Food mood', value: 'Valldemossa sweets, Soller citrus, simple mountain lunch' }
      ],
      whatToDo: [
        'Walk Valldemossa around La Cartoixa and its stone lanes.',
        'Use Soller for the tram, Placa Constitucio, and a citrus-forward food stop.',
        'Stop at one viewpoint only if parking looks easy.'
      ],
      whatToSee: [
        'Dry-stone terraces and water-management landscapes across the UNESCO-listed Tramuntana.',
        'La Cartoixa in Valldemossa if you want the cultural layer.',
        'Soller town and the Port de Soller tram if you prefer the valley-and-sea version.'
      ],
      surprisingHistory: [
        'UNESCO highlights the Tramuntana as a cultural landscape shaped by terraces, water systems, dry-stone structures, and farms.',
        'Valldemossa links King Sanc, Carthusian monks, Chopin, George Sand, Rubén Darío, Unamuno, and Borges into one small mountain town story.',
        'Soller grew through citrus, olive, and textile trade; its train and tram are part of how the valley connected to the rest of the island.'
      ],
      whereToEat: [
        'In Valldemossa, keep it cafe-led: coca de patata and coffee or hot chocolate are enough if you want the day light.',
        'In Soller, look for places centered on local citrus, olive oil, fish, and the Gamba de Soller.',
        'For a special meal, book ahead; for this relaxed trip, a bakery/cafe stop may fit better than a long lunch.'
      ],
      whatToEat: [
        'Coca de patata in Valldemossa.',
        'Coca de trampo, frito mallorquin, Soller prawn, fresh fish, almond gato with orange ice cream.',
        'Local citrus marmalade, olive oil, or liqueur if you want something to take home.'
      ],
      tips: [
        'Decide the anchor before leaving: Valldemossa for literary/cultural charm, Soller for valley, tram, and food.',
        'Avoid trying to park in every famous village.',
        'If the road feels tiring, cut the day short. The page should protect the vacation, not prove a point.'
      ],
      usefulData: [
        { label: 'Good pairing', value: 'Valldemossa + one viewpoint, or Soller + Port de Soller tram' },
        { label: 'Avoid', value: 'Five-village itineraries in one day' },
        { label: 'Fallback', value: 'Skip the mountains and do a closer village/beach day if weather or traffic looks bad' }
      ],
      gallery: [
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Serra_de_Tramuntana_Mallorca_msu_2018-4084.jpg?width=1200',
          alt: 'Serra de Tramuntana mountains meeting the sea near Cala Tuent',
          caption: 'The mountain-and-sea drama that makes the Tramuntana worth one day.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Serra_de_Tramuntana_Mallorca_msu_2018-4084.jpg',
          author: 'Matthias Sussen',
          license: 'CC BY-SA 4.0',
          confidence: 'representative_area'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Valldemossa%20SerraTramontana.jpg?width=1200',
          alt: 'Valldemossa in the Serra de Tramuntana landscape',
          caption: 'Valldemossa is the cultural version of the mountain day.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Valldemossa_SerraTramontana.jpg',
          author: 'Rafael Ortega Díaz',
          license: 'CC BY-SA 4.0',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vall%20de%20Soller.jpg?width=1200',
          alt: 'View over the valley of Soller in Mallorca',
          caption: 'Soller is the valley, citrus, tram, and port version of the day.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vall_de_Soller.jpg',
          author: 'Top Cat 14',
          license: 'Public domain',
          confidence: 'exact_place'
        }
      ]
    }
  },
  {
    slug: 'mondrago-nature-beach',
    name: 'Mondrago-style nature beach',
    categories: ['Coast', 'Nature'],
    bestAttractions: ['S\'Amarador', 'easy coastal path', 'cove swim', 'pine shade'],
    whyImportant:
      'It blends beach and nature in one compact block, useful if the itinerary needs a softer hiking day. It is a good fit when you want beach time with a short walk built in.',
    importantFact: 'Go early or late and keep a backup nearby; the natural-park setting is beautiful, but it is not automatically empty.',
    researchNote:
      'Guides consistently describe Mondrago as a natural-park cove area with linked beaches, easy paths, clear water, and family-friendly calm.',
    recommendedTime: 'Half day',
    badgeType: null,
    image: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista%20del%20parque%20natural%20de%20Mondrag%C3%B3.jpg?width=1000',
      alt: 'View over the protected landscape of Mondrago Natural Park in Mallorca',
      sourceName: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vista_del_parque_natural_de_Mondrag%C3%B3.jpg',
      author: 'Jaume Meneses',
      license: 'CC0 1.0',
      attributionRequired: false,
      confidence: 'exact_place',
      representationCheck: 'Pass: the photo shows Mondrago Natural Park, the exact area represented by the card.',
      rejectedCandidateNotes: 'Skipped generic beach images that did not show Mondrago or its protected landscape.'
    },
    detail: {
      kicker: 'Nature park beach day',
      title: 'Mondrago when you want beach plus a real nature walk',
      intro:
        'Mondrago is the easiest way to make a beach day feel more complete: clear water, protected coves, short paths, birds, dunes, cliffs, and pine shade in one compact area.',
      visitStyle:
        'Treat it as a half-day nature beach block. Swim, walk one route, eat simply, and leave space for a calm evening.',
      quickFacts: [
        { label: 'Best window', value: 'Early morning or late afternoon' },
        { label: 'Pace', value: 'Half day, with one short walk' },
        { label: 'Food mood', value: 'Bring snacks, then eat in Santanyi or Portopetro if needed' }
      ],
      whatToDo: [
        'Swim at S Amarador or sa Font de n Alis depending on parking and crowd level.',
        'Walk one of the marked park routes instead of trying to cover every cove.',
        'Use the park as the softer hiking day if a mountain walk feels too much.'
      ],
      whatToSee: [
        'S Amarador, sa Font de n Alis, Calo des Burgit, and Calo de sa Barca Trencada.',
        'Dunes, cliffs, pine forest, wetland edges, and bird habitat.',
        'Clear cove water without needing a full boat excursion.'
      ],
      surprisingHistory: [
        'The park protects more than 700 hectares and combines sea, mountain, flora, fauna, and traditional rural landscape.',
        'Mondrago is also a Special Protection Area for Birds, with more than 70 bird species noted by the Balearic tourism guide.',
        'The marked walks highlight traditional Mallorcan architecture as well as beach scenery.'
      ],
      whereToEat: [
        'Do not make the park restaurant-dependent. Bring water and a snack first.',
        'For a proper meal, use Santanyi or Portopetro after the beach.',
        'Near Portopetro, seafood and Mediterranean restaurants are the natural fit; check current opening and book if you want dinner.'
      ],
      whatToEat: [
        'A simple picnic for the park: fruit, bocadillos, olives, nuts, and cold water.',
        'Seafood or rice later in Portopetro if the day becomes a dinner plan.',
        'Pa amb oli or tumbet if you want a Mallorcan but not too-heavy option.'
      ],
      tips: [
        'Pick one beach and one short trail. Trying to hop every cove adds heat and parking stress.',
        'Bring sun protection even though there is some pine shade.',
        'Leave before everyone else does if you need a smooth drive out.'
      ],
      usefulData: [
        { label: 'Good pairing', value: 'Mondrago morning + Santanyi or Portopetro meal' },
        { label: 'Avoid', value: 'Arriving midday with no shade or backup' },
        { label: 'Fallback', value: 'If parking is bad, move to a quieter nearby cove or village lunch' }
      ],
      gallery: [
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista%20del%20parque%20natural%20de%20Mondrag%C3%B3.jpg?width=1200',
          alt: 'Protected landscape of Mondrago Natural Park in Mallorca',
          caption: 'Mondrago works because the beach and landscape sit together.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vista_del_parque_natural_de_Mondrag%C3%B3.jpg',
          author: 'Jaume Meneses',
          license: 'CC0 1.0',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Samaradormondrago.jpg?width=1200',
          alt: 'S Amarador beach at Mondrago in Mallorca',
          caption: 'S Amarador is the easy beach anchor inside the park.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Samaradormondrago.jpg',
          author: 'Thomas Tolkien',
          license: 'CC BY 2.0',
          confidence: 'exact_place'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20mondrago.jpg?width=1200',
          alt: 'Clear water at Cala Mondrago in Mallorca',
          caption: 'The water is the reason to keep this day slow.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_mondrago.jpg',
          author: 'Ankievandeweerd',
          license: 'CC BY-SA 4.0',
          confidence: 'exact_place'
        }
      ]
    }
  },
  {
    slug: 'boat-or-snorkeling-cove-day',
    name: 'Boat or snorkeling cove day',
    categories: ['Coast', 'Activity'],
    bestAttractions: ['calm cove loop', 'snorkeling edges', 'sea-state flexibility', 'backup beach'],
    whyImportant:
      'This adds a low-effort activity beyond lying on the beach while keeping the trip relaxed. It should stay optional so poor sea state does not bend the whole itinerary.',
    importantFact: 'Choose calm, nature-focused formats and skip it if the sea, wind, or cancellation terms feel wrong.',
    researchNote:
      'Beach guides point to rocky cove edges and calm mornings for snorkeling; that supports a flexible cove day more than a fixed party-boat booking.',
    recommendedTime: 'Half day',
    badgeType: 'Opcional / si hay tiempo',
    image: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20mondrago.jpg?width=1000',
      alt: 'Clear turquoise water at Cala Mondrago in Mallorca',
      sourceName: 'Wikimedia Commons',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_mondrago.jpg',
      author: 'Ankievandeweerd',
      license: 'CC BY-SA 4.0',
      attributionRequired: true,
      confidence: 'representative_area',
      representationCheck: 'Pass: the card is an optional broad snorkeling/cove day and the photo shows clear Cala Mondrago water matching that real visit context.',
      rejectedCandidateNotes: 'Skipped boat, resort, and generic snorkeling images that did not represent the calm cove experience.'
    },
    detail: {
      kicker: 'Flexible water activity',
      title: 'Boat or snorkeling day that stays relaxed',
      intro:
        'This page is intentionally flexible. The right choice depends on wind, sea state, budget, and how much structure you want that morning.',
      visitStyle:
        'Use this as a calm half-day water plan, not a fixed party-boat booking. If conditions are poor, make it a cove swim and call that a good result.',
      quickFacts: [
        { label: 'Best window', value: 'Morning, before wind and crowds rise' },
        { label: 'Pace', value: 'Half day maximum' },
        { label: 'Food mood', value: 'Harbor seafood after the water, or simple beach snacks' }
      ],
      whatToDo: [
        'Choose a small, calm-format boat route if sea state and cancellation terms are good.',
        'Snorkel rocky edges at a protected cove instead of committing to a long excursion.',
        'Use Portopetro, Cala Mondrago, or a nearby cove as the base depending on conditions.'
      ],
      whatToSee: [
        'Clear water, rocky cove edges, and fish habitat in calm sea conditions.',
        'Portopetro harbor if you want a low-key meal after the water.',
        'Mondrago-area coves if you prefer staying close to land.'
      ],
      surprisingHistory: [
        'This part of southeast Mallorca is shaped by small coves and fishing harbors rather than big resort promenades.',
        'Mondrago sits inside a protected natural area, so the best water plan should respect buoys, swimming zones, and low-impact behavior.',
        'A simple cove swim can be the more local-feeling choice than a packaged excursion.'
      ],
      whereToEat: [
        'After a water morning, Portopetro is the most natural food base.',
        'Restaurant Norai and Es Bergant show up as seafood/Mediterranean options in current restaurant listings; verify hours and book if you care about a specific table.',
        'If you stay by the cove, keep food simple and do not depend on facilities being open.'
      ],
      whatToEat: [
        'Fresh fish, seafood rice, fideua, or a light Mediterranean lunch after swimming.',
        'Pa amb oli if you want something easier before driving.',
        'Cold water, fruit, and salty snacks if it stays a beach-only plan.'
      ],
      tips: [
        'Do not book a non-refundable boat trip until the sea forecast looks sensible.',
        'Avoid party-boat formats; they conflict with the relaxed brief.',
        'Bring your own snorkel gear if you want control over timing and hygiene.'
      ],
      usefulData: [
        { label: 'Good pairing', value: 'Morning cove/boat + Portopetro lunch' },
        { label: 'Avoid', value: 'Forcing the excursion in wind or swell' },
        { label: 'Fallback', value: 'Mondrago swim, short walk, and seafood lunch' }
      ],
      gallery: [
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20mondrago.jpg?width=1200',
          alt: 'Clear water at Cala Mondrago in Mallorca',
          caption: 'A simple cove swim can be enough.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_mondrago.jpg',
          author: 'Ankievandeweerd',
          license: 'CC BY-SA 4.0',
          confidence: 'representative_area'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cala%20Mondrago%20%2818550757754%29.jpg?width=1200',
          alt: 'Turquoise water and beach at Cala Mondrago',
          caption: 'Keep the activity close to sheltered coves when sea state is uncertain.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cala_Mondrago_(18550757754).jpg',
          author: 'Krisztina.Konczos',
          license: 'CC BY-SA 2.0',
          confidence: 'representative_area'
        },
        {
          src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Portopetro%20Harbour%2001.jpg?width=1200',
          alt: 'Boats in Portopetro harbor in southeast Mallorca',
          caption: 'Portopetro is the practical food-and-harbor base after a water morning.',
          sourceUrl: 'https://commons.wikimedia.org/wiki/File:Portopetro_Harbour_01.jpg',
          author: 'Xxlstier',
          license: 'CC BY-SA 4.0',
          confidence: 'nearby_area'
        }
      ]
    }
  }
]

export const overviewText =
  'This local webpage article turns the approved Mallorca plan into a relaxed north/east route from Madrid. The trip uses a rental car, avoids lively resort strips, and balances quiet coves, short hikes, charming villages, one restrained Tramuntana day, and flexible beach time around September 18-24, 2026.'

export const drivingNotes = [
  {
    title: 'Why a north/east base works',
    text: 'A quiet Pollenca, Arta, or northeast base gives access to villages, coves, short hikes, and scenic drives without making Palma or nightlife zones the center of the trip.'
  },
  {
    title: 'How to avoid crowds',
    text: 'Visit popular coves early or late, keep backup beaches, avoid peak midday at famous spots, and cut the Tramuntana day short if parking or crowds make it feel stressful.'
  },
  {
    title: 'Where the car matters',
    text: 'The rental car is useful for base choice, cove backups, Arta, Pollenca, and the restrained Tramuntana day. It should create flexibility, not pressure to overdrive.'
  },
  {
    title: 'What stays flexible',
    text: 'Boat, snorkeling, and some beach blocks should move around sea state, wind, and availability. September 2026 bookings should be verified before locking exact providers.'
  }
]

export const localTips: LocalTip[] = [
  {
    title: 'Let the car create calm',
    text:
      'Use the rental car for quiet bases, early beach starts, and easy exits. The best Mallorca moments for this trip are not always timed around buses.',
    sourceLabel: 'Road-trip guide pattern'
  },
  {
    title: 'Protect mornings',
    text:
      'Do coves, short walks, or viewpoints early. Save afternoons for shade, pool time, or low-pressure village wandering.',
    sourceLabel: 'September timing'
  },
  {
    title: 'Treat Tramuntana as one scene',
    text:
      'Pick Valldemossa, Soller, or one viewpoint route. Trying to stack every famous village works against the relaxed brief.',
    sourceLabel: 'Tramuntana guides'
  },
  {
    title: 'Pack for wilder coves',
    text:
      'For Arta-side coves and less-developed beaches, bring water, sun protection, sturdy sandals, and a backup stop.',
    sourceLabel: 'East-coast beach guides'
  },
  {
    title: 'Use Pollenca softly',
    text:
      'Pollenca works best as a dinner, market, Pine Walk, or Cala Sant Vicenc layer. It should add charm, not another packed sightseeing day.',
    sourceLabel: 'Pollenca guides'
  },
  {
    title: 'Keep sea days flexible',
    text:
      'Make boat or snorkeling plans only when sea state, wind, and cancellation terms fit. A simple beach swap is a good outcome, not a failure.',
    sourceLabel: 'Cove and beach guidance'
  }
]

export const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Itinerary', href: '#itinerary' },
  { label: 'Places', href: '#places' },
  { label: 'Driving', href: '#driving-notes' },
  { label: 'Tips', href: '#local-tips' }
]
