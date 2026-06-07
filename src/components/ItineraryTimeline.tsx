import type { FC } from 'react'
import { itinerary } from '../data/tripData'
import DayCard from './DayCard'

const ItineraryTimeline: FC = () => {
  return (
    <section id="itinerary" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Itinerario</p>
        <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">
          Dia por dia, con agua como hilo conductor
        </h2>
        <p className="mt-4 text-lg leading-8 text-ink/78">
          Cada tarjeta muestra la parada principal primero. El detalle completo queda desplegable para mantener la
          pagina escaneable.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {itinerary.map((day, index) => (
          <DayCard key={day.day} day={day} index={index} />
        ))}
      </div>
    </section>
  )
}

export default ItineraryTimeline
