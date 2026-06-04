import { useState, type FC } from 'react'
import type { PlaceCategory } from '../data/tripData'
import { places } from '../data/tripData'
import PlaceCard from './PlaceCard'

const filters: Array<'All' | PlaceCategory> = ['All', 'City', 'Mountain', 'Coast', 'Heritage', 'Goal Stop']

const PlacesSection: FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | PlaceCategory>('All')

  const filteredPlaces =
    activeFilter === 'All' ? places : places.filter((place) => place.categories.includes(activeFilter))

  return (
    <section id="places" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Places Worth Visiting</p>
          <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">The stops that justify the route</h2>
          <p className="mt-4 text-lg leading-8 text-ink/78">
            The strongest pattern here is contrast: Gothic León, refined Oviedo, symbolic Covadonga, quieter Somiedo,
            Roman Lugo, and finally the slower territory around A Pobra do Brollón.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="toolbar" aria-label="Filter places by type">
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
                {filter}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredPlaces.map((place) => (
          <PlaceCard key={place.name} place={place} />
        ))}
      </div>

      <div className="mt-12 overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-card">
        <div className="border-b border-forest/10 px-6 py-5">
          <h3 className="font-display text-2xl text-forest">Comparison table</h3>
          <p className="mt-2 text-sm leading-6 text-ink/72">A quick planning view for pace, category, and reason to stop.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left">
            <thead className="bg-stonepaper text-sm uppercase tracking-[0.18em] text-ink/65">
              <tr>
                <th className="px-6 py-4 font-medium">Place</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Recommended time</th>
                <th className="px-6 py-4 font-medium">Why it matters</th>
              </tr>
            </thead>
            <tbody>
              {places.map((place, index) => (
                <tr key={place.name} className={index % 2 === 0 ? 'bg-white' : 'bg-stonepaper/40'}>
                  <td className="px-6 py-5 align-top">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-forest">{place.name}</span>
                      {place.badgeType ? (
                        <span className="rounded-full bg-terracotta/10 px-2.5 py-1 text-xs font-medium text-terracotta">
                          {place.badgeType}
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-6 py-5 align-top text-sm text-ink/75">{place.categories.join(' · ')}</td>
                  <td className="px-6 py-5 align-top text-sm text-ink/75">{place.recommendedTime}</td>
                  <td className="px-6 py-5 align-top text-sm leading-7 text-ink/75">{place.whyImportant}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default PlacesSection
