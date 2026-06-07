import type { FC } from 'react'
import { drivingNotes } from '../data/tripData'

const DrivingNotes: FC = () => {
  return (
    <section id="driving-notes" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Conduccion</p>
        <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">Logica practica y ritmo realista</h2>
        <p className="mt-4 text-lg leading-8 text-ink/78">
          El viaje funciona porque respeta el horario laboral. Entre semana conviene elegir escapadas cercanas; el
          fin de semana permite alejarse mas para remar, caminar y pasar mas tiempo junto al agua.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {drivingNotes.map((note) => (
          <article key={note.title} className="rounded-[1.5rem] border border-forest/10 bg-white p-5 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slateblue">{note.title}</p>
            <p className="mt-4 text-sm leading-7 text-ink/78">{note.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DrivingNotes
