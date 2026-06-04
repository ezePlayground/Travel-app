import type { FC } from 'react'
import { drivingNotes } from '../data/tripData'

const DrivingNotes: FC = () => {
  return (
    <section id="driving-notes" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Driving Notes</p>
        <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">Practical route logic and realistic pacing</h2>
        <p className="mt-4 text-lg leading-8 text-ink/78">
          This trip works because it respects geography. The aim is not to “cover” everything, but to connect the
          strongest northern-Spain contrasts without turning the whole route into a driving exercise.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {drivingNotes.map((note) => (
          <article key={note.title} className="rounded-[1.75rem] border border-forest/10 bg-white p-6 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">{note.title}</p>
            <p className="mt-4 text-sm leading-7 text-ink/78">{note.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DrivingNotes
