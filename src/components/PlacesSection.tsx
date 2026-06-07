import { useState, type FC } from 'react'
import type { PlaceCategory } from '../data/tripData'
import { places } from '../data/tripData'
import PlaceCard from './PlaceCard'

const filters: Array<'All' | PlaceCategory> = ['All', 'City', 'Water', 'Nature', 'Heritage', 'SUP']

const filterLabels: Record<'All' | PlaceCategory, string> = {
  All: 'Todos',
  City: 'Ciudad',
  Water: 'Agua',
  Nature: 'Naturaleza',
  Heritage: 'Cultura',
  SUP: 'SUP'
}

const PlacesSection: FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | PlaceCategory>('All')

  const filteredPlaces =
    activeFilter === 'All' ? places : places.filter((place) => place.categories.includes(activeFilter))

  return (
    <section id="places" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Lugares clave</p>
          <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">Las paradas que sostienen el viaje</h2>
          <p className="mt-4 text-lg leading-8 text-ink/78">
            El hilo conductor es el agua: Jucar cerca de Cuenca, una tarde de bano en Villalba, lagunas, cascadas,
            Bolarque para remar y Buendia como cierre facil antes de volver a Madrid.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Filtrar lugares por tipo">
          {filters.map((filter) => {
            const isActive = activeFilter === filter

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 ${
                  isActive ? 'bg-forest text-white shadow-card' : 'border border-forest/10 bg-white text-ink hover:bg-stonepaper'
                }`}
              >
                {filterLabels[filter]}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredPlaces.map((place) => (
          <PlaceCard key={place.name} place={place} />
        ))}
      </div>
    </section>
  )
}

export default PlacesSection
