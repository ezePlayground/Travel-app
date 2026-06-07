import type { FC } from 'react'
import type { Place } from '../data/tripData'

interface PlaceCardProps {
  place: Place
}

const badgeStyles = {
  Imprescindible: 'bg-terracotta text-white',
  'Opcional / si hay tiempo': 'bg-slateblue/10 text-slateblue'
}

const categoryGradients: Record<string, string> = {
  City: 'from-slateblue/90 via-slateblue/70 to-mist',
  Water: 'from-slateblue via-mist to-white',
  Nature: 'from-forest via-forest/80 to-slateblue/65',
  Heritage: 'from-terracotta via-stonepaper to-white',
  SUP: 'from-forest via-slateblue to-terracotta'
}

const categoryLabels: Record<string, string> = {
  City: 'Ciudad',
  Water: 'Agua',
  Nature: 'Naturaleza',
  Heritage: 'Cultura',
  SUP: 'SUP'
}

const PlaceCard: FC<PlaceCardProps> = ({ place }) => {
  const heroCategory = place.categories[0]

  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className={`h-32 bg-gradient-to-br ${categoryGradients[heroCategory]} p-5`}>
        <div className="flex h-full flex-col justify-between">
          <div className="flex flex-wrap gap-2">
            {place.categories.map((category) => (
              <span key={category} className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-forest backdrop-blur">
                {categoryLabels[category]}
              </span>
            ))}
          </div>
          {place.badgeType ? (
            <span className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${badgeStyles[place.badgeType]}`}>
              {place.badgeType}
            </span>
          ) : null}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="font-display text-2xl text-forest">{place.name}</h3>
          <p className="mt-2 text-sm font-medium text-slateblue">Tiempo recomendado: {place.recommendedTime}</p>
        </div>

        <p className="text-sm leading-7 text-ink/78">{place.whyImportant}</p>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">Mejores paradas</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {place.bestAttractions.map((attraction) => (
              <span key={attraction} className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1.5 text-sm text-ink">
                {attraction}
              </span>
            ))}
          </div>
        </div>

        <blockquote className="rounded-2xl border-l-4 border-terracotta bg-stonepaper/70 px-4 py-3 text-sm leading-6 text-ink/75">
          {place.importantFact}
        </blockquote>
      </div>
    </article>
  )
}

export default PlaceCard
