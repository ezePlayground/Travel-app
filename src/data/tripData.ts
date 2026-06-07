export type PlaceCategory = 'City' | 'Water' | 'Nature' | 'Heritage' | 'SUP'
export type BadgeType = 'Imprescindible' | 'Opcional / si hay tiempo' | null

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
  '7 dias',
  'Base en Cuenca',
  'Auto desde Madrid',
  'Trabajo hasta las 15 h',
  'Agua todos los dias',
  'SUP en Bolarque'
]

export const routeStats = [
  { label: 'Dia mas acuatico', value: 'Sabado en Bolarque para SUP/kayak' },
  { label: 'Mejor tarde corta', value: 'Villalba de la Sierra y El Tablazo' },
  { label: 'Plan B facil', value: 'Paseo por el Jucar en Cuenca si cambia el clima' },
  { label: 'Ritmo del viaje', value: 'Tardes cercanas entre semana, jornadas completas el fin de semana' }
]

export const itinerary: ItineraryDay[] = [
  {
    day: 'Miercoles 17 de junio',
    base: 'Cuenca',
    theme: 'Llegada desde Madrid y primer paseo junto al Jucar',
    drivingLevel: 'Media',
    approxDriveTime: 'Madrid-Cuenca: aprox. 2 h',
    scheduleItems: [
      {
        time: 'Despues del trabajo',
        title: 'Salida de Madrid hacia Cuenca',
        duration: 'Aprox. 2 h de coche',
        description:
          'Conviene salir sin intentar sumar paradas. El objetivo del dia es instalarse, confirmar parking y dejar listo el ritmo de trabajo remoto.'
      },
      {
        time: 'Tarde/noche',
        title: 'Ribera del Jucar y playa artificial de Cuenca',
        duration: '1-2 h',
        description:
          'Primer contacto con el agua del viaje: paseo suave por la ribera del Jucar, vistas hacia la ciudad antigua y cena sin alejarse demasiado del alojamiento.',
        badgeType: 'Imprescindible'
      }
    ],
    highlights: ['Rio Jucar', 'playa artificial de Cuenca', 'casco historico al atardecer'],
    why:
      'El primer dia debe ser simple. Llegar descansados y ubicarse bien vale mas que forzar una excursion larga despues del viaje desde Madrid.',
    notes: 'Si el alojamiento queda lejos del centro, prioricen aparcar una vez y moverse a pie para cenar.'
  },
  {
    day: 'Jueves 18 de junio',
    base: 'Cuenca',
    theme: 'Villalba de la Sierra y bano en El Tablazo',
    drivingLevel: 'Baja',
    approxDriveTime: 'Aprox. 35-45 min por tramo',
    scheduleItems: [
      {
        time: '15:30',
        title: 'Salida hacia Villalba de la Sierra',
        duration: '35-45 min',
        description:
          'Villalba es una de las escapadas mas eficientes desde Cuenca: poca conduccion, paisaje serrano y acceso rapido al Jucar.'
      },
      {
        time: '16:30-19:30',
        title: 'El Tablazo y entorno del rio Jucar',
        duration: '2-3 h',
        description:
          'Tarde de rio y posible bano en piscina natural si el estado del agua acompana. Lleven escarpines, toalla ligera y algo de merienda.',
        badgeType: 'Imprescindible'
      },
      {
        time: '20:00',
        title: 'Regreso a Cuenca',
        duration: '35-45 min',
        description: 'Vuelta sin apurar la noche para sostener bien el trabajo del dia siguiente.'
      }
    ],
    highlights: ['Villalba de la Sierra', 'El Tablazo', 'rio Jucar'],
    why:
      'Es la mejor tarde corta de agua real. Da sensacion de escapada sin exigir demasiada carretera despues de trabajar.',
    notes: 'Si no hay condiciones para banarse, mantiene valor como paseo de rio y descanso en naturaleza.'
  },
  {
    day: 'Viernes 19 de junio',
    base: 'Cuenca',
    theme: 'Ventano del Diablo y Laguna de Una',
    drivingLevel: 'Media',
    approxDriveTime: 'Aprox. 1 h 45 min-2 h 15 min total',
    scheduleItems: [
      {
        time: '15:30',
        title: 'Salida hacia el Ventano del Diablo',
        duration: '35-45 min',
        description:
          'Parada corta y muy visual sobre la hoz del Jucar. Es una tarde de agua escenica: roca, mirador y rio al fondo.'
      },
      {
        time: '16:30-17:15',
        title: 'Mirador del Ventano del Diablo',
        duration: '30-45 min',
        description:
          'No hace falta alargarlo. El valor esta en la vista del canon y en conectar con la geografia de la Serrania.'
      },
      {
        time: '17:30-19:30',
        title: 'Paseo por la Laguna de Una',
        duration: '1.5-2 h',
        description:
          'Paseo tranquilo junto a la laguna y el pueblo. No lo planteen como bano: es un espacio para caminar, observar aves y bajar el ritmo.',
        badgeType: 'Imprescindible'
      }
    ],
    highlights: ['Ventano del Diablo', 'canon del Jucar', 'Laguna de Una'],
    why:
      'El viernes funciona como transicion: mas naturaleza que ciudad, pero sin gastar la energia que conviene reservar para Bolarque.',
    notes: 'Ciudad Encantada puede entrar este dia solo si aceptan una tarde mas cargada.'
  },
  {
    day: 'Sabado 20 de junio',
    base: 'Cuenca',
    theme: 'Bolarque, SUP y kayak',
    drivingLevel: 'Alta',
    approxDriveTime: 'Aprox. 4 h-4 h 30 min total desde Cuenca',
    scheduleItems: [
      {
        time: '08:00',
        title: 'Salida temprano hacia Bolarque',
        duration: 'Aprox. 2 h por tramo',
        description:
          'Este es el dia que conviene proteger. Salir temprano ayuda con accesos, calor, viento y disponibilidad de alquileres.'
      },
      {
        time: '10:30-15:30',
        title: 'SUP, kayak y bano en el embalse',
        duration: '4-5 h',
        description:
          'Dia fuerte de agua: tabla de SUP, kayak, calas interiores y descanso junto al embalse. Revisen antes normas locales, acceso y reservas.',
        badgeType: 'Imprescindible'
      },
      {
        time: '16:00-18:30',
        title: 'Regreso tranquilo a Cuenca',
        duration: 'Aprox. 2 h',
        description:
          'Despues de remar y estar al sol, no conviene sumar mas paradas. Cena facil en Cuenca y descanso.'
      }
    ],
    highlights: ['Embalse de Bolarque', 'SUP', 'kayak', 'zona de bano'],
    why:
      'Bolarque es el mejor encaje del viaje para usar la tabla y pasar un dia completo en agua. Es largo desde Cuenca, por eso merece el sabado.',
    notes: 'Confirmar acceso a la Playa de Bolarque, reservas de material y viento antes de salir.'
  },
  {
    day: 'Domingo 21 de junio',
    base: 'Cuenca',
    theme: 'Nacimiento del Rio Cuervo y Serrania fresca',
    drivingLevel: 'Media-alta',
    approxDriveTime: 'Aprox. 3 h 30 min-4 h total',
    scheduleItems: [
      {
        time: '08:30',
        title: 'Salida hacia el Nacimiento del Rio Cuervo',
        duration: 'Aprox. 1 h 45 min-2 h',
        description:
          'Dia de cascadas, sendero corto y aire de montana. Conviene ir por la manana para caminar con menos calor.'
      },
      {
        time: '10:30-13:00',
        title: 'Sendero del nacimiento y cascadas',
        duration: '2-2.5 h',
        description:
          'El recorrido principal es breve y permite ver cascadas, vegetacion y formaciones de toba. No hace falta convertirlo en una ruta dura.',
        badgeType: 'Imprescindible'
      },
      {
        time: '13:30-16:00',
        title: 'Comida sencilla en ruta y regreso flexible',
        duration: '2-3 h',
        description:
          'Si hay energia, pueden sumar un mirador serrano. Si no, vuelvan a Cuenca y dejen la tarde para descanso.'
      }
    ],
    highlights: ['Nacimiento del Rio Cuervo', 'cascadas', 'Serrania de Cuenca'],
    why:
      'Despues del sabado de SUP, este dia mantiene el agua como protagonista pero con un esfuerzo mas controlado.',
    notes: 'Respeten pasarelas, senalizacion y zonas protegidas; es un espacio natural fragil.'
  },
  {
    day: 'Lunes 22 de junio',
    base: 'Cuenca',
    theme: 'Lagunas de Canada del Hoyo',
    drivingLevel: 'Baja-media',
    approxDriveTime: 'Aprox. 1 h 20 min-1 h 40 min total',
    scheduleItems: [
      {
        time: '15:30',
        title: 'Salida hacia Canada del Hoyo',
        duration: '35-45 min',
        description:
          'Escapada de tarde perfecta: cerca de Cuenca, visualmente distinta y con agua como paisaje principal.'
      },
      {
        time: '16:30-19:00',
        title: 'Paseo por las lagunas visitables',
        duration: '2-2.5 h',
        description:
          'Lagunas de origen karstico con colores cambiantes entre pinares. Tres lagunas son de acceso libre; otras requieren autorizacion previa.',
        badgeType: 'Imprescindible'
      },
      {
        time: '19:30',
        title: 'Regreso a Cuenca',
        duration: '35-45 min',
        description:
          'Ultima noche completa en Cuenca: buena ocasion para cenar con calma en el casco antiguo o la parte baja.'
      }
    ],
    highlights: ['Lagunas de Canada del Hoyo', 'pinares', 'paisaje karstico'],
    why:
      'Es una tarde de agua tranquila, sin bano ni SUP, que suma variedad natural sin romper el ritmo laboral.',
    notes: 'No improvisar accesos privados. Usar solo zonas permitidas o gestionar autorizacion si quieren ver mas lagunas.'
  },
  {
    day: 'Martes 23 de junio',
    base: 'Regreso a Madrid',
    theme: 'Buendia, Ruta de las Caras y embalse',
    drivingLevel: 'Media',
    approxDriveTime: 'Cuenca-Buendia-Madrid: aprox. 3 h 30 min-4 h total',
    scheduleItems: [
      {
        time: 'Manana',
        title: 'Check-out y salida hacia Buendia',
        duration: 'Aprox. 1 h 15 min-1 h 30 min',
        description:
          'Buen cierre porque queda orientado hacia Madrid y mantiene el hilo del viaje: agua, paisaje y una ruta corta.'
      },
      {
        time: 'Media manana',
        title: 'Ruta de las Caras junto al embalse',
        duration: '1-1.5 h',
        description:
          'Paseo facil de unos 2.5 km entre pinar, esculturas y vistas al pantano de Buendia. Ideal para no terminar agotados.',
        badgeType: 'Imprescindible'
      },
      {
        time: 'Tarde',
        title: 'Comida y regreso a Madrid',
        duration: 'Aprox. 2 h hasta Madrid desde la zona',
        description:
          'Dejen margen para volver sin prisa. Si hace mucho calor, adelanten la ruta y coman despues.'
      }
    ],
    highlights: ['Embalse de Buendia', 'Ruta de las Caras', 'pinares'],
    why:
      'Cierra el viaje con agua y una caminata facil, sin anadir una jornada demasiado exigente antes de volver a Madrid.',
    notes: 'Si prefieren menos coche el ultimo dia, pueden quedarse en Cuenca y hacer solo paseo por el Jucar.'
  }
]

export const places: Place[] = [
  {
    name: 'Cuenca capital',
    categories: ['City', 'Water', 'Heritage'],
    bestAttractions: ['Ribera del Jucar', 'playa artificial', 'Casas Colgadas', 'puente de San Pablo', 'casco historico'],
    whyImportant:
      'Es la base logica del viaje: combina ciudad, cenas, servicios, alojamiento con wifi y salidas rapidas hacia la Serrania.',
    importantFact: 'La ciudad antigua se levanta entre las hoces del Jucar y del Huecar.',
    recommendedTime: 'Base de 6 noches + paseos de tarde',
    badgeType: 'Imprescindible'
  },
  {
    name: 'Villalba de la Sierra y El Tablazo',
    categories: ['Water', 'Nature'],
    bestAttractions: ['rio Jucar', 'El Tablazo', 'Ventano del Diablo cercano', 'rutas serranas'],
    whyImportant:
      'La mejor escapada corta para una tarde de agua real despues de trabajar, con poca carretera desde Cuenca.',
    importantFact: 'El Tablazo se presenta como piscina natural de verano en el entorno del Jucar.',
    recommendedTime: '2-3 h por la tarde',
    badgeType: 'Imprescindible'
  },
  {
    name: 'Ventano del Diablo',
    categories: ['Water', 'Nature'],
    bestAttractions: ['mirador sobre el Jucar', 'canon fluvial', 'paisaje karstico'],
    whyImportant:
      'Da una lectura inmediata de la Serrania: el rio abajo, la roca alrededor y una parada corta con mucha fuerza visual.',
    importantFact: 'El mirador se asoma a la hoz del Jucar en Villalba de la Sierra.',
    recommendedTime: '30-45 min',
    badgeType: null
  },
  {
    name: 'Laguna de Una',
    categories: ['Water', 'Nature'],
    bestAttractions: ['laguna', 'paseo junto al agua', 'observacion de aves', 'pueblo de Una'],
    whyImportant:
      'Aporta una tarde tranquila de agua escenica y naturaleza sin necesidad de convertir el plan en una ruta larga.',
    importantFact: 'La visita debe plantearse como paseo y observacion; no como zona de bano.',
    recommendedTime: '1.5-2 h',
    badgeType: 'Imprescindible'
  },
  {
    name: 'Embalse de Bolarque',
    categories: ['Water', 'Nature', 'SUP'],
    bestAttractions: ['SUP', 'kayak', 'bano', 'calas interiores', 'rutas por el embalse'],
    whyImportant:
      'Es el dia fuerte para tabla de SUP y actividades acuaticas. Merece reservarse el sabado completo.',
    importantFact: 'En temporada alta puede haber control de entrada en la Playa de Bolarque.',
    recommendedTime: 'Dia completo',
    badgeType: 'Imprescindible'
  },
  {
    name: 'Nacimiento del Rio Cuervo',
    categories: ['Water', 'Nature'],
    bestAttractions: ['cascadas', 'sendero del nacimiento', 'pasarelas', 'bosque serrano'],
    whyImportant:
      'Cambia el registro del viaje: de embalse y rio a cascadas y montana fresca.',
    importantFact: 'El acceso principal parte del aparcamiento del Monumento Natural y el sendero principal es corto.',
    recommendedTime: '2-3 h en destino',
    badgeType: 'Imprescindible'
  },
  {
    name: 'Lagunas de Canada del Hoyo',
    categories: ['Water', 'Nature'],
    bestAttractions: ['lagunas de colores', 'pinares', 'paisaje karstico', 'senderos cortos'],
    whyImportant:
      'Una escapada muy visual para tarde laboral, con agua como paisaje y poca exigencia fisica.',
    importantFact: 'Tres lagunas son de acceso libre; otras requieren autorizacion previa.',
    recommendedTime: '2-2.5 h',
    badgeType: null
  },
  {
    name: 'Buendia y Ruta de las Caras',
    categories: ['Water', 'Nature', 'Heritage'],
    bestAttractions: ['embalse de Buendia', 'Ruta de las Caras', 'pinar', 'esculturas en roca'],
    whyImportant:
      'Cierra el viaje con un paseo facil junto al embalse y queda bien orientado para volver a Madrid.',
    importantFact: 'La Ruta de las Caras es un recorrido circular sencillo de unos 2.5 km.',
    recommendedTime: '1-2 h + comida',
    badgeType: 'Imprescindible'
  }
]

export const overviewText =
  'Este articulo convierte Cuenca en una base de trabajo remoto y escapadas de agua. La pareja trabaja hasta las 15 h entre semana, asi que las tardes se reservan para rios, lagunas y miradores cercanos. El fin de semana concentra los planes mas largos: Bolarque para SUP/kayak y el Nacimiento del Rio Cuervo para cascadas y Serrania.'

export const drivingNotes = [
  {
    title: 'Por que Cuenca capital funciona como base',
    text: 'Da servicios, cenas, parking y mejor probabilidad de wifi que una base rural. Tambien permite salir rapido hacia Villalba, Una, Canada del Hoyo y la Serrania despues de trabajar.'
  },
  {
    title: 'Donde proteger energia',
    text: 'El sabado de Bolarque es el dia mas largo y mas expuesto a sol, viento y accesos. Conviene reservarlo, salir temprano y no sumar otra parada al regreso.'
  },
  {
    title: 'Agua no siempre significa bano',
    text: 'El Tablazo y Bolarque son los dias mas claros para bano o SUP. Una y Canada del Hoyo deben tratarse como agua paisajistica y espacios naturales a respetar.'
  },
  {
    title: 'Plan B por calor o tormenta',
    text: 'Si una tarde se complica, bajen intensidad: paseo por el Jucar en Cuenca, cena temprana y mover la escapada al dia siguiente. La ruta esta pensada para admitir cambios.'
  }
]

export const localTips = [
  'Lleven siempre en el auto banador, toalla ligera, escarpines, gorra, protector solar y una bolsa seca para movil y llaves.',
  'Para Bolarque, revisen acceso, reservas de material, viento y normas locales antes de salir desde Cuenca.',
  'En Laguna de Una y Canada del Hoyo, prioricen senderos permitidos y observacion tranquila. No fuercen bano ni accesos privados.',
  'Si quieren meter Ciudad Encantada, el hueco mas razonable es el viernes, junto con Ventano del Diablo, aceptando una tarde mas cargada.',
  'Las comidas de fin de semana deberian ser sencillas. El objetivo es sostener energia para conducir y disfrutar el agua, no encadenar sobremesas largas.',
  'Cuenca de noche merece paseos cortos: puente de San Pablo, casco historico y ribera funcionan mejor que intentar otra excursion despues de cenar.'
]

export const navItems = [
  { label: 'Resumen', href: '#overview' },
  { label: 'Itinerario', href: '#itinerary' },
  { label: 'Lugares', href: '#places' },
  { label: 'Conduccion', href: '#driving-notes' },
  { label: 'Tips', href: '#local-tips' }
]
