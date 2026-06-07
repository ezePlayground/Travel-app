import type { FC } from 'react'
import { overviewText } from '../data/tripData'

const Overview: FC = () => {
  return (
    <section id="overview" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-forest/10 bg-white p-7 shadow-card sm:p-8">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Resumen</p>
          <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">Una base fija y agua todos los dias</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/78">{overviewText}</p>
        </div>
      </div>
    </section>
  )
}

export default Overview
