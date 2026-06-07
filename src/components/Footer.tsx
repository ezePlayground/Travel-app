import type { FC } from 'react'

const Footer: FC = () => {
  return (
    <footer className="border-t border-forest/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-ink/65 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>Articulo de viaje preparado para uso local en desktop, tablet y movil.</p>
        <p>Disenado alrededor de Cuenca, trabajo remoto hasta las 15 h y escapadas de agua todos los dias.</p>
      </div>
    </footer>
  )
}

export default Footer
