import type { FC } from 'react'
import { navItems } from '../data/tripData'
import PrintButton from './PrintButton'

const HeaderNav: FC = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-stonepaper/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg text-forest transition hover:text-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
        >
          Northern Spain Road Trip
        </a>
        <nav aria-label="Section navigation" className="flex min-w-0 flex-1 justify-end gap-3">
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 overflow-x-auto whitespace-nowrap pr-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-ink/80 transition hover:bg-white hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
              >
                {item.label}
              </a>
            ))}
          </div>
          <PrintButton />
        </nav>
      </div>
    </header>
  )
}

export default HeaderNav
