export type PlaceCategory = 'City' | 'Mountain' | 'Coast' | 'Heritage' | 'Goal Stop'
export type BadgeType = 'Must not miss' | 'Optional / only if time' | null

export interface ScheduleItem {
  time: string
  title: string
  duration: string
  description: string
  badgeType?: BadgeType
}

export interface ItineraryDay {
  day: string
  base: string
  theme: string
  drivingLevel: string
  approxDriveTime: string
  scheduleItems: ScheduleItem[]
  highlights: string[]
  why: string
  notes?: string
}

export interface Place {
  name: string
  categories: PlaceCategory[]
  bestAttractions: string[]
  whyImportant: string
  importantFact: string
  recommendedTime: string
  badgeType: BadgeType
}

export const heroChips = [
  '5 days',
  'By car',
  'Nature + cities',
  'Fixed hotels',
  'Northern Spain',
  'Puebla del Brollón goal stop'
]

export const routeStats = [
  { label: 'Longest drive', value: 'Monday return to Madrid' },
  { label: 'Most scenic day', value: 'Saturday' },
  { label: 'Wildest nature', value: 'Somiedo' },
  { label: 'Main goal', value: 'Puebla del Brollón' },
  { label: 'Best city evening', value: 'León or Oviedo' }
]

export const itinerary: ItineraryDay[] = [
  {
    day: 'Wednesday',
    base: 'León',
    theme: 'Arrival and first contact with León',
    drivingLevel: 'Medium-high',
    approxDriveTime: '3.5–4 hours',
    scheduleItems: [
      {
        time: '17:00–21:00',
        title: 'Drive Madrid to León',
        duration: 'Approx. 3.5–4 hours',
        description: 'Leave Madrid after work and use the evening mainly to cover distance cleanly.'
      },
      {
        time: '21:00–23:00',
        title: 'Walk León old town and Barrio Húmedo',
        duration: 'About 2 hours',
        description: 'Ease into the trip with a short walk, a simple tapas round, and the cathedral exterior at night.'
      }
    ],
    highlights: ['Barrio Húmedo', 'Plaza Mayor', 'León Cathedral exterior at night'],
    why: 'Do not overplan this evening. The goal is to arrive, park, check in, and enjoy a simple first walk and tapas.'
  },
  {
    day: 'Thursday',
    base: 'León',
    theme: 'Historic León, with optional nearby excursion',
    drivingLevel: 'Low to medium',
    approxDriveTime: '0–3 hours depending on excursion',
    scheduleItems: [
      {
        time: '09:30–11:00',
        title: 'León Cathedral',
        duration: 'Spend 1–1.5 hours',
        description: 'Prioritize the nave and stained glass while the day is still fresh.',
        badgeType: 'Must not miss'
      },
      {
        time: '11:15–12:30',
        title: 'Basilica of San Isidoro and Royal Pantheon',
        duration: 'Spend 1–1.25 hours',
        description: 'A compact but very serious heritage stop that balances the cathedral well.'
      },
      {
        time: '12:30–14:00',
        title: 'Old town walk',
        duration: 'Spend 1–1.5 hours',
        description: 'Plaza Mayor, Casa Botines exterior, and Palacio de los Guzmanes work well in one easy loop.'
      },
      {
        time: '14:00–16:00',
        title: 'Lunch in León',
        duration: 'Spend 1.5–2 hours',
        description: 'Keep lunch unhurried. León is one of the strongest food pauses of the trip.'
      },
      {
        time: '16:15–19:30',
        title: 'Optional excursion: Astorga or Las Médulas',
        duration: 'Afternoon only',
        description: 'Astorga is easier; Las Médulas is more dramatic but longer. Choose one according to energy.',
        badgeType: 'Optional / only if time'
      },
      {
        time: '20:30–23:00',
        title: 'Dinner in León',
        duration: 'Evening',
        description: 'Return to the centre and keep the evening urban and relaxed.'
      }
    ],
    highlights: ['León Cathedral', 'San Isidoro', 'Casa Botines', 'Plaza Mayor'],
    why: 'León deserves a full day. It is compact, rich in architecture, and one of the best food stops on the route.'
  },
  {
    day: 'Friday',
    base: 'Oviedo',
    theme: 'Transfer to Asturias and Oviedo city',
    drivingLevel: 'Low',
    approxDriveTime: '1.5–1.75 hours',
    scheduleItems: [
      {
        time: '09:00–10:45',
        title: 'Drive León to Oviedo',
        duration: 'Approx. 1.5–1.75 hours',
        description: 'Short enough to avoid wasting the day, which is why the transfer works well here.'
      },
      {
        time: '11:00–13:00',
        title: 'Oviedo old town',
        duration: 'Spend 2 hours',
        description: 'Cathedral square, the Fontán area, and the historic streets give Oviedo its tone quickly.'
      },
      {
        time: '13:00–14:30',
        title: 'Lunch in Oviedo',
        duration: 'Spend 1.5 hours',
        description: 'A calm lunch keeps the day measured after changing hotel bases.'
      },
      {
        time: '15:00–17:00',
        title: 'Santa María del Naranco and San Miguel de Lillo',
        duration: 'Spend 1.5–2 hours',
        description: 'This is the key cultural contrast to León: intimate, hillside, and distinctly Asturian.'
      },
      {
        time: '17:15–18:30',
        title: 'Monte Naranco viewpoint',
        duration: 'Spend 45–60 minutes',
        description: 'Use the late afternoon light for a broad city view rather than adding more indoor visits.'
      },
      {
        time: '20:30–23:00',
        title: 'Cider dinner around Gascona',
        duration: 'Evening',
        description: 'Oviedo is at its best here: practical, elegant, and not overcomplicated.'
      }
    ],
    highlights: ['Oviedo Cathedral', 'Plaza del Fontán', 'Naranco monuments', 'Gascona'],
    why: 'Friday is kept efficient. Oviedo works well as a calm arrival day after the transfer from León.'
  },
  {
    day: 'Saturday',
    base: 'Oviedo',
    theme: 'Picos de Europa, Covadonga, coast, and Asturian towns',
    drivingLevel: 'Medium',
    approxDriveTime: '4.5–5.5 hours',
    scheduleItems: [
      {
        time: '08:00–09:30',
        title: 'Drive Oviedo to Covadonga / Cangas de Onís area',
        duration: 'Approx. 1.5 hours',
        description: 'An early start matters because the mountain segment is the heart of the day.'
      },
      {
        time: '09:30–12:30',
        title: 'Lakes of Covadonga',
        duration: 'Spend 2.5–3 hours',
        description: 'Give the lakes walking time instead of treating them as a viewpoint stop.',
        badgeType: 'Must not miss'
      },
      {
        time: '12:45–13:30',
        title: 'Sanctuary of Covadonga',
        duration: 'Spend 45 minutes',
        description: 'A shorter visit is enough after the lakes unless you want a longer heritage pause.'
      },
      {
        time: '14:00–15:30',
        title: 'Cangas de Onís',
        duration: 'Spend 1–1.5 hours',
        description: 'Best used for lunch and a short walk rather than extended sightseeing.'
      },
      {
        time: '16:15–17:15',
        title: 'Ribadesella short stop',
        duration: 'Spend 45–60 minutes',
        description: 'A clean seaside contrast if energy remains after the mountain section.',
        badgeType: 'Optional / only if time'
      },
      {
        time: '17:45–18:45',
        title: 'Llanes short stop or coastal viewpoint',
        duration: 'Spend 45–60 minutes',
        description: 'Keep this flexible. It is the first item to drop if the day starts running late.',
        badgeType: 'Optional / only if time'
      },
      {
        time: '19:45–20:30',
        title: 'Return to Oviedo',
        duration: 'Evening drive',
        description: 'If tired, skip Llanes and preserve the day rather than forcing the coast.'
      }
    ],
    highlights: ['Lakes of Covadonga', 'Sanctuary of Covadonga', 'Cangas de Onís', 'Ribadesella', 'Llanes'],
    why: 'This is the strongest scenic day. It combines mountain lakes, Asturian identity, and a controlled taste of the coast.',
    notes: 'If the day feels too full, choose either Ribadesella or Llanes, not both.'
  },
  {
    day: 'Sunday',
    base: 'Lugo',
    theme: 'Somiedo and Roman Lugo',
    drivingLevel: 'High',
    approxDriveTime: '5–5.25 hours',
    scheduleItems: [
      {
        time: '08:30–10:30',
        title: 'Drive Oviedo to Somiedo Natural Park',
        duration: 'Approx. 2 hours',
        description: 'This is the longest Asturias detour, but it earns its place with stronger wild scenery.'
      },
      {
        time: '10:30–13:00',
        title: 'Lagos de Saliencia or Lago de la Cueva area',
        duration: 'Spend 2–2.5 hours',
        description: 'Choose one coherent mountain area and walk it properly.',
        badgeType: 'Must not miss'
      },
      {
        time: '13:00–14:15',
        title: 'Simple mountain lunch near Pola de Somiedo',
        duration: 'Spend 1–1.25 hours',
        description: 'Keep it straightforward so the transfer to Galicia does not become rushed.'
      },
      {
        time: '14:15–17:30',
        title: 'Drive Somiedo to Lugo',
        duration: 'Approx. 3–3.25 hours',
        description: 'This is a transit-heavy afternoon, so leave enough buffer.'
      },
      {
        time: '18:00–20:00',
        title: 'Lugo Roman Wall and old town',
        duration: 'Spend 1.5–2 hours',
        description: 'An evening lap on the walls gives the city immediate shape.',
        badgeType: 'Must not miss'
      },
      {
        time: '20:30–22:30',
        title: 'Dinner in Lugo',
        duration: 'Evening',
        description: 'Stay central and use Lugo as an atmospheric final urban base.'
      }
    ],
    highlights: ['Somiedo', 'Pola de Somiedo', 'Lugo Roman Wall', 'Lugo old town'],
    why: 'Somiedo adds the wildest mountain landscape of the trip before the route enters Galicia.'
  },
  {
    day: 'Monday',
    base: 'Return to Madrid',
    theme: 'Puebla del Brollón goal stop and return',
    drivingLevel: 'High',
    approxDriveTime: '6.25–6.75 hours plus optional viewpoint',
    scheduleItems: [
      {
        time: '08:30–09:45',
        title: 'Drive Lugo to Puebla del Brollón / A Pobra do Brollón',
        duration: 'Approx. 1–1.25 hours',
        description: 'Go directly in the morning so the main purpose of the trip gets your best time.'
      },
      {
        time: '09:45–12:00',
        title: 'Puebla del Brollón town visit',
        duration: 'Spend 2–2.25 hours',
        description: 'Walk slowly, keep expectations local, and treat the town as the emotional centre of the route.',
        badgeType: 'Must not miss'
      },
      {
        time: '12:00–13:00',
        title: 'Río Lor / Barxa de Lor area',
        duration: 'Spend 45–60 minutes',
        description: 'This is where the rural setting becomes legible: valley, river, and small-scale landscape.'
      },
      {
        time: '13:00–14:15',
        title: 'Lunch in Monforte de Lemos or nearby',
        duration: 'Spend 1–1.25 hours',
        description: 'Use Monforte as a practical lunch anchor before the long return.'
      },
      {
        time: '14:15–15:15',
        title: 'Optional Ribeira Sacra viewpoint',
        duration: 'Only if time and energy allow',
        description: 'Worth it for a final valley view, but not if it turns the Madrid drive into a grind.',
        badgeType: 'Optional / only if time'
      },
      {
        time: '15:15–20:30/21:00',
        title: 'Return to Madrid',
        duration: 'Approx. 5–5.5 hours',
        description: 'This is the longest haul of the trip, so protect your departure time.'
      }
    ],
    highlights: ['A Pobra do Brollón', 'Río Lor', 'Barxa de Lor', 'Monforte de Lemos'],
    why: 'Puebla del Brollón is the goal of the trip. It should be visited slowly, not treated as a roadside stop.'
  }
]

export const places: Place[] = [
  {
    name: 'León',
    categories: ['City', 'Heritage'],
    bestAttractions: [
      'León Cathedral',
      'Basilica of San Isidoro',
      'Royal Pantheon',
      'Casa Botines',
      'Barrio Húmedo',
      'Plaza Mayor'
    ],
    whyImportant:
      'One of the strongest historic-city stops in northern Spain, combining Gothic architecture, Romanesque heritage, tapas culture, and a walkable old town.',
    importantFact:
      'León Cathedral is often called the “House of Light” because of its exceptional stained-glass windows.',
    recommendedTime: 'Full day or 1 long evening + 1 morning',
    badgeType: null
  },
  {
    name: 'Somiedo',
    categories: ['Mountain'],
    bestAttractions: [
      'Lagos de Saliencia',
      'Lago del Valle',
      'Pola de Somiedo',
      'Brañas with teitos',
      'Mountain viewpoints'
    ],
    whyImportant:
      'The best wild mountain nature stop in the itinerary. Quieter than Covadonga, with glacial lakes, high pastures, and traditional Asturian mountain landscapes.',
    importantFact:
      'Somiedo is one of the most important brown bear territories in Spain, although sightings are rare.',
    recommendedTime: 'Half day to long half day',
    badgeType: 'Must not miss'
  },
  {
    name: 'Oviedo',
    categories: ['City', 'Heritage'],
    bestAttractions: [
      'Oviedo Cathedral',
      'Old town',
      'Plaza del Fontán',
      'Gascona cider street',
      'Santa María del Naranco',
      'San Miguel de Lillo',
      'Monte Naranco'
    ],
    whyImportant:
      'Elegant capital of Asturias, good for architecture, food, cider culture, and pre-Romanesque heritage.',
    importantFact:
      'The pre-Romanesque monuments around Oviedo are among Asturias’ most distinctive cultural landmarks.',
    recommendedTime: '1 day or 1 afternoon + evening',
    badgeType: null
  },
  {
    name: 'Covadonga',
    categories: ['Mountain', 'Heritage'],
    bestAttractions: ['Sanctuary of Covadonga', 'Holy Cave', 'Basilica', 'Lakes of Covadonga: Enol and Ercina'],
    whyImportant:
      'One of Asturias’ symbolic places, combining religious history, mountain scenery, and access to the Picos de Europa landscape.',
    importantFact:
      'Covadonga is closely tied to the origin story of the Kingdom of Asturias.',
    recommendedTime: 'Half day',
    badgeType: 'Must not miss'
  },
  {
    name: 'Gijón',
    categories: ['City', 'Coast'],
    bestAttractions: [
      'Cimavilla',
      'Playa de San Lorenzo',
      'Cerro de Santa Catalina',
      'Elogio del Horizonte',
      'Marina',
      'Cider houses'
    ],
    whyImportant:
      'The best urban-coastal contrast to Oviedo, with beach, old fishing-quarter atmosphere, and a relaxed seaside identity.',
    importantFact:
      'Elogio del Horizonte by Eduardo Chillida is one of Gijón’s modern symbols.',
    recommendedTime: 'Half day',
    badgeType: null
  },
  {
    name: 'Ribadesella',
    categories: ['Coast', 'Heritage'],
    bestAttractions: [
      'Santa Marina beach',
      'Old town',
      'Tito Bustillo Cave',
      'Sella River estuary',
      'Ermita de Guía viewpoint'
    ],
    whyImportant:
      'Excellent coastal stop with beach scenery, river views, and prehistoric heritage.',
    importantFact: 'Tito Bustillo Cave contains major Paleolithic cave art.',
    recommendedTime: '45–90 minutes',
    badgeType: 'Optional / only if time'
  },
  {
    name: 'Llanes',
    categories: ['Coast', 'City'],
    bestAttractions: [
      'Old town',
      'Port',
      'Cubes of Memory',
      'Paseo de San Pedro',
      'Playa de Toró',
      'Nearby Gulpiyuri beach',
      'Nearby Bufones de Pría'
    ],
    whyImportant:
      'One of Asturias’ prettiest coastal towns, with medieval streets, beaches, cliffs, and fishing-port character.',
    importantFact:
      'Playa de Gulpiyuri, near Llanes, is an inland beach connected to the sea by underground channels.',
    recommendedTime: '45–90 minutes',
    badgeType: 'Optional / only if time'
  },
  {
    name: 'Cangas de Onís',
    categories: ['Mountain', 'City'],
    bestAttractions: ['Roman Bridge', 'Chapel of Santa Cruz', 'Sella River', 'Market area', 'Access to Covadonga and Picos de Europa'],
    whyImportant:
      'Strategic town for visiting Covadonga and the eastern Asturian mountains. Good for lunch and a short walk.',
    importantFact: 'The famous “Roman Bridge” is actually medieval.',
    recommendedTime: '1–1.5 hours',
    badgeType: null
  },
  {
    name: 'Lugo',
    categories: ['City', 'Heritage'],
    bestAttractions: ['Roman Wall', 'Lugo Cathedral', 'Old town', 'Plaza Mayor', 'Roman baths', 'Miño River walk'],
    whyImportant:
      'Essential Galicia stop for Roman heritage. Compact, atmospheric, and good for evening tapas.',
    importantFact:
      'Lugo’s Roman Wall is the only complete Roman city wall still preserved around an urban centre.',
    recommendedTime: 'Evening + overnight',
    badgeType: 'Must not miss'
  },
  {
    name: 'Puebla del Brollón / A Pobra do Brollón',
    categories: ['Goal Stop', 'Heritage', 'Mountain'],
    bestAttractions: [
      'Town centre',
      'Local church area',
      'Río Lor',
      'Barxa de Lor',
      'Vilachá wine-cellar area',
      'Rural roads toward Ribeira Sacra'
    ],
    whyImportant:
      'The purpose of the trip. Its value is rural Galicia, local identity, quiet landscapes, river valleys, and personal connection rather than mass-tourism monuments.',
    importantFact:
      'A Pobra do Brollón sits in southern Lugo near Ribeira Sacra, where river valleys and small-scale wine culture define the territory.',
    recommendedTime: 'Meaningful half day',
    badgeType: 'Must not miss'
  }
]

export const overviewText =
  'This itinerary is designed around fixed hotel bases: two nights in León, two nights in Oviedo, and the final night in Lugo. The route avoids unnecessary backtracking by grouping León sightseeing first, Asturias from Oviedo, and Galicia from Lugo. Puebla del Brollón is placed on Monday morning so it receives proper time before the return to Madrid.'

export const drivingNotes = [
  {
    title: 'Why the hotel pattern works',
    text: 'The route is efficient because each base city covers a different cluster: León for architecture and food, Oviedo for Asturias, and Lugo for the final Galicia segment. That keeps unpacking limited and daily driving more intentional.'
  },
  {
    title: 'Where not to force extra stops',
    text: 'Saturday is the easiest day to overload. If the mountain part runs long, keep Covadonga and Cangas de Onís, then choose Ribadesella or Llanes rather than trying to complete the whole coast loop.'
  },
  {
    title: 'The hardest logistics window',
    text: 'Sunday afternoon and Monday evening are the true long-transfer periods. Protect those segments with simple lunches, fewer extras, and realistic departure times.'
  },
  {
    title: 'Puebla del Brollón logic',
    text: 'Putting A Pobra do Brollón on Monday morning is the right tradeoff. It prevents the stop from becoming a rushed detour and gives the final destination proper attention before the long return to Madrid.'
  }
]

export const localTips = [
  'León and Oviedo both reward evening walking more than aggressive museum scheduling. Leave room for tapas and street-level atmosphere.',
  'Covadonga and Somiedo are stronger when treated as walking landscapes, not windshield viewpoints. Wear proper shoes and keep weather flexibility.',
  'If Asturias turns wet or visibility is poor, Gijón is the cleanest coast-focused fallback from Oviedo. It is easier and less fatiguing than forcing both Ribadesella and Llanes.',
  'In Asturias, lunch can easily run long. Build around that reality instead of assuming every stop will be quick.',
  'For mountain days, start with a full tank and keep water in the car. Remote sections are the least forgiving part of the route.',
  'Lugo is compact enough for a low-effort arrival evening, which matters after the Somiedo transfer.',
  'In Puebla del Brollón, the appeal is quiet territory, river valleys, and local texture. It should feel slower than the rest of the route.'
]

export const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Itinerary', href: '#itinerary' },
  { label: 'Places', href: '#places' },
  { label: 'Driving Notes', href: '#driving-notes' },
  { label: 'Local Tips', href: '#local-tips' }
]
