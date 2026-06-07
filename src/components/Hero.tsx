import type { FC } from 'react'
import { routeStats } from '../data/tripData'

const Hero: FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-forest/10 bg-gradient-to-br from-stonepaper via-white to-mist/70"
    >
      <div className="absolute inset-0 bg-grain opacity-90" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-16">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-forest/10 bg-white/80 px-4 py-2 text-sm font-medium text-slateblue shadow-sm">
            Madrid / Cuenca / Jucar / Bolarque / Serrania / Buendia / Madrid
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Articulo de viaje</p>
            <h1 className="max-w-4xl font-display text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl">
              Cuenca en clave de agua
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-ink/78 sm:text-xl">
              Una semana desde Madrid con base en Cuenca: trabajo remoto por la manana, escapadas de tarde al agua,
              SUP en Bolarque y rutas suaves por la Serrania.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-forest/10 bg-white px-4 py-2 font-medium text-forest">
                17 al 23 de junio de 2026
              </span>
              <span className="rounded-full border border-forest/10 bg-white px-4 py-2 font-medium text-forest">
                Trabajo hasta las 15 h
              </span>
              <span className="rounded-full border border-forest/10 bg-white px-4 py-2 font-medium text-forest">
                Base fija: Cuenca capital
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:pt-6">
          <div className="rounded-[2rem] border border-white/70 bg-gradient-to-br from-forest via-slateblue to-terracotta p-8 text-white shadow-soft">
            <p className="text-sm uppercase tracking-[0.28em] text-white/70">Resumen de ruta</p>
            <div className="mt-6 space-y-4">
              {routeStats.map((stat) => (
                <div key={stat.label} className="border-b border-white/15 pb-4 last:border-b-0 last:pb-0">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/65">{stat.label}</p>
                  <p className="mt-1 text-lg font-medium">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
