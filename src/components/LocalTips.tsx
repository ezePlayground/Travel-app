import type { FC } from 'react'
import { localTips } from '../data/tripData'

const LocalTips: FC = () => {
  return (
    <section id="local-tips" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-forest/10 bg-gradient-to-br from-white via-stonepaper to-mist/70 p-8 shadow-card sm:p-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-terracotta">Local Tips</p>
          <h2 className="mt-4 font-display text-3xl text-forest sm:text-4xl">How to make the trip feel local, not rushed</h2>
          <p className="mt-4 text-lg leading-8 text-ink/78">
            Northern Spain rewards restraint. The strongest days here are the ones that leave room for weather, meals,
            and the texture of each place instead of forcing one more stop.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {localTips.map((tip) => (
            <article key={tip} className="rounded-2xl border border-white/70 bg-white/90 p-5">
              <p className="text-sm leading-7 text-ink/78">{tip}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LocalTips
