import type { FC } from 'react'
import { overviewText, routeStats } from '../data/tripData'

const Overview: FC = () => {
  return (
    <section id="overview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] border border-forest/10 bg-white p-8 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Overview</p>
          <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">A route built around fixed bases</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/78">{overviewText}</p>
        </div>

        <div className="rounded-[2rem] border border-forest/10 bg-gradient-to-br from-white to-mist/70 p-8 shadow-card">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slateblue">Quick read</p>
          <div className="mt-5 grid gap-3">
            {routeStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/80 bg-white/90 p-4">
                <p className="text-sm font-medium text-forest">{item.label}</p>
                <p className="mt-1 text-sm leading-6 text-ink/75">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Overview
