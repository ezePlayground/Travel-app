import type { FC } from 'react'
import { itinerary } from '../data/tripData'
import DayCard from './DayCard'

const badgeStyles = {
  'Must not miss': 'bg-terracotta text-white',
  'Optional / only if time': 'bg-slateblue/10 text-slateblue'
}

const ItineraryTimeline: FC = () => {
  return (
    <section id="itinerary" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Itinerary</p>
        <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">Day-by-day pacing without wasted mileage</h2>
        <p className="mt-4 text-lg leading-8 text-ink/78">
          Desktop keeps the route scannable as a structured table. On mobile, the same plan collapses into an
          accordion so each day can be opened without forcing a long scroll.
        </p>
      </div>

      <div className="mt-10 hidden overflow-hidden rounded-[2rem] border border-forest/10 bg-white shadow-card lg:block">
        <table className="min-w-full border-collapse">
          <thead className="bg-forest text-left text-sm uppercase tracking-[0.18em] text-white/80">
            <tr>
              <th className="px-6 py-5 font-medium">Day</th>
              <th className="px-6 py-5 font-medium">Base</th>
              <th className="px-6 py-5 font-medium">Theme</th>
              <th className="px-6 py-5 font-medium">Driving</th>
              <th className="px-6 py-5 font-medium">Schedule</th>
              <th className="px-6 py-5 font-medium">Why</th>
            </tr>
          </thead>
          <tbody>
            {itinerary.map((day, index) => (
              <tr key={day.day} className={index % 2 === 0 ? 'bg-white' : 'bg-stonepaper/60'}>
                <td className="px-6 py-6 align-top">
                  <div className="sticky top-24">
                    <p className="text-sm uppercase tracking-[0.2em] text-slateblue">Day {index + 1}</p>
                    <h3 className="mt-2 font-display text-2xl text-forest">{day.day}</h3>
                  </div>
                </td>
                <td className="px-6 py-6 align-top">
                  <span className="rounded-full bg-forest px-3 py-1.5 text-sm text-white">{day.base}</span>
                </td>
                <td className="px-6 py-6 align-top">
                  <p className="max-w-xs text-base font-medium text-ink">{day.theme}</p>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full bg-mist px-3 py-1.5 text-sm text-ink">{day.drivingLevel}</span>
                    <p className="max-w-[10rem] text-sm leading-6 text-ink/68">Approx. driving: {day.approxDriveTime}</p>
                  </div>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="space-y-4">
                    {day.scheduleItems.map((item) => (
                      <article key={`${day.day}-${item.time}`} className="border-l-2 border-terracotta/35 pl-4">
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
                      </article>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="rounded-3xl bg-gradient-to-br from-slateblue to-forest p-5 text-sm leading-7 text-white">
                    <p>{day.why}</p>
                    {day.notes ? <p className="mt-3 text-white/80">{day.notes}</p> : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 space-y-5 lg:hidden">
        {itinerary.map((day, index) => (
          <DayCard key={day.day} day={day} index={index} />
        ))}
      </div>
    </section>
  )
}

export default ItineraryTimeline
