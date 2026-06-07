import type { FC } from 'react'
import type { ItineraryDay } from '../data/tripData'

interface DayCardProps {
  day: ItineraryDay
  index: number
}

const badgeStyles = {
  Imprescindible: 'bg-terracotta text-white border-transparent',
  'Opcional / si hay tiempo': 'border border-slateblue/20 bg-slateblue/10 text-slateblue'
}

const DayCard: FC<DayCardProps> = ({ day, index }) => {
  const mainStop = day.scheduleItems.find((item) => item.badgeType === 'Imprescindible') ?? day.scheduleItems[0]

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white shadow-card">
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slateblue">Dia {index + 1}</p>
            <h3 className="mt-2 font-display text-2xl text-forest">{day.day}</h3>
          </div>
          <span className="shrink-0 rounded-full bg-forest px-3 py-1.5 text-sm text-white">{day.base}</span>
        </div>

        <div>
          <p className="text-sm font-medium text-ink/70">{day.theme}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1 text-xs font-medium text-forest">
              {day.drivingLevel}
            </span>
            <span className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1 text-xs font-medium text-forest">
              {day.approxDriveTime}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-forest/10 bg-stonepaper/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">Parada principal</p>
          <h4 className="mt-2 text-lg font-semibold text-forest">{mainStop.title}</h4>
          <p className="mt-1 text-sm font-medium text-slateblue">{mainStop.time} · {mainStop.duration}</p>
          <p className="mt-2 text-sm leading-6 text-ink/75">{mainStop.description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {day.highlights.map((highlight) => (
            <span key={highlight} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink/75">
              {highlight}
            </span>
          ))}
        </div>
      </div>

      <details className="group mt-auto border-t border-forest/10">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta">
          <span>Ver detalle del dia</span>
          <span className="text-slateblue transition group-open:rotate-45">+</span>
        </summary>

        <div className="space-y-5 px-5 pb-5">
          <div className="space-y-3">
            {day.scheduleItems.map((item) => (
              <section key={`${day.day}-${item.time}`} className="border-l-2 border-terracotta/35 pl-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slateblue">{item.time}</p>
                  {item.badgeType ? (
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeStyles[item.badgeType]}`}>
                      {item.badgeType}
                    </span>
                  ) : null}
                </div>
                <h4 className="mt-1 text-base font-semibold text-forest">{item.title}</h4>
                <p className="text-sm text-ink/65">{item.duration}</p>
                <p className="mt-2 text-sm leading-6 text-ink/78">{item.description}</p>
              </section>
            ))}
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-forest to-slateblue p-5 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">Por que funciona</p>
            <p className="mt-3 text-sm leading-7">{day.why}</p>
            {day.notes ? <p className="mt-3 text-sm text-white/80">{day.notes}</p> : null}
          </div>
        </div>
      </details>
    </article>
  )
}

export default DayCard
