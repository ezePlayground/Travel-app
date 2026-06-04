import type { FC } from 'react'
import type { ItineraryDay } from '../data/tripData'

interface DayCardProps {
  day: ItineraryDay
  index: number
}

const badgeStyles = {
  'Must not miss': 'bg-terracotta text-white border-transparent',
  'Optional / only if time': 'border border-slateblue/20 bg-slateblue/10 text-slateblue'
}

const DayCard: FC<DayCardProps> = ({ day, index }) => {
  return (
    <details className="group overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white shadow-card">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slateblue">Day {index + 1}</p>
          <h3 className="mt-2 font-display text-2xl text-forest">{day.day}</h3>
          <p className="mt-2 text-sm text-ink/70">{day.theme}</p>
        </div>
        <div className="flex flex-col gap-2 text-right text-sm">
          <span className="rounded-full bg-forest px-3 py-1.5 text-white">{day.base}</span>
          <span className="rounded-full bg-mist px-3 py-1.5 text-ink">{day.drivingLevel}</span>
        </div>
      </summary>

      <div className="space-y-5 border-t border-forest/10 px-5 py-5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1 text-xs font-medium text-forest">
            Base city: {day.base}
          </span>
          <span className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1 text-xs font-medium text-forest">
            Driving intensity: {day.drivingLevel}
          </span>
          <span className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1 text-xs font-medium text-forest">
            Approx. driving time: {day.approxDriveTime}
          </span>
          <span className="rounded-full border border-forest/10 bg-stonepaper px-3 py-1 text-xs font-medium text-forest">
            Main theme: {day.theme}
          </span>
        </div>

        <div className="space-y-4">
          {day.scheduleItems.map((item) => (
            <article key={`${day.day}-${item.time}`} className="rounded-2xl border border-forest/10 bg-stonepaper/60 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-slateblue">{item.time}</p>
                {item.badgeType ? (
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeStyles[item.badgeType]}`}>
                    {item.badgeType}
                  </span>
                ) : null}
              </div>
              <h4 className="mt-2 text-lg font-semibold text-forest">{item.title}</h4>
              <p className="mt-1 text-sm font-medium text-ink/70">{item.duration}</p>
              <p className="mt-2 text-sm leading-6 text-ink/78">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-forest to-slateblue p-5 text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-white/70">Why this day works</p>
          <p className="mt-3 text-sm leading-7">{day.why}</p>
          {day.notes ? <p className="mt-3 text-sm text-white/80">{day.notes}</p> : null}
        </div>
      </div>
    </details>
  )
}

export default DayCard
