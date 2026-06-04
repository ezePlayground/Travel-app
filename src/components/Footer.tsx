import type { FC } from 'react'

const Footer: FC = () => {
  return (
    <footer className="border-t border-forest/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-ink/65 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>Travel page built for local use on desktop, tablet, and mobile.</p>
        <p>Designed around fixed hotels, realistic mountain pacing, and a meaningful stop in Puebla del Brollón.</p>
      </div>
    </footer>
  )
}

export default Footer
