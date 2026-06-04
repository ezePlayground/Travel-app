import type { FC } from 'react'
import { heroChips, routeStats } from '../data/tripData'

const Hero: FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-forest/10 bg-gradient-to-br from-stonepaper via-white to-mist/70"
    >
      <div className="absolute inset-0 bg-grain opacity-90" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-forest/10 bg-white/80 px-4 py-2 text-sm font-medium text-slateblue shadow-sm">
            Madrid → León → Oviedo → Covadonga → Gijón → Somiedo → Lugo → Puebla del Brollón → Madrid
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Road trip article</p>
            <h1 className="max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl">
              Five Days Across León, Asturias and Lugo
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-ink/78 sm:text-xl">
              A practical northern Spain road trip from Madrid: Gothic León, wild Asturian mountains, coastal towns,
              Roman Lugo, and a meaningful final stop in Puebla del Brollón.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-forest/10 bg-white px-4 py-2 font-medium text-forest">
                Wednesday 17:00 departure
              </span>
              <span className="rounded-full border border-forest/10 bg-white px-4 py-2 font-medium text-forest">
                Return Monday
              </span>
              <span className="rounded-full border border-forest/10 bg-white px-4 py-2 font-medium text-forest">
                Fixed bases: León, Oviedo, Lugo
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {heroChips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-forest/10 bg-white/80 px-3 py-1.5 text-sm text-ink shadow-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:pt-10">
          <div className="rounded-[2rem] border border-white/70 bg-gradient-to-br from-forest via-slateblue to-terracotta p-8 text-white shadow-soft">
            <p className="text-sm uppercase tracking-[0.28em] text-white/70">Route summary</p>
            <div className="mt-8 space-y-5">
              {routeStats.map((stat) => (
                <div key={stat.label} className="border-b border-white/15 pb-4 last:border-b-0 last:pb-0">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/65">{stat.label}</p>
                  <p className="mt-1 text-lg font-medium">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-forest/10 bg-white/85 p-6 shadow-card">
            <p className="text-sm uppercase tracking-[0.24em] text-slateblue">Travel logic</p>
            <p className="mt-3 text-base leading-7 text-ink/80">
              The page is built like a travel article rather than a checklist: clear pacing, realistic driving
              assumptions, and enough room for the places that matter most.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
