import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="relative bg-alfabeto-cream">
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between border-b border-alfabeto-dark/10 px-7">

        {/* Brand */}
        <a
          href="/"
          className="flex items-center gap-2"
          onClick={closeMenu}
        >
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-xl bg-alfabeto-yellow">
            <span className="text-sm font-extrabold text-alfabeto-dark">
              Aa
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-base font-extrabold leading-tight text-alfabeto-dark">
              O Alfabeto Vivo
            </span>

            <span className="text-[7px] leading-tight text-alfabeto-dark/60">
              Pequenas letras. Grandes descobertas.
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          <a
            href="#letras"
            className="text-[10px] font-extrabold text-alfabeto-dark transition-colors hover:text-alfabeto-coral"
          >
            As letras
          </a>

          <a
            href="#jardim"
            className="text-[10px] font-extrabold text-alfabeto-dark transition-colors hover:text-alfabeto-coral"
          >
            O meu jardim
          </a>

          <a
            href="#familia"
            className="flex h-[30px] items-center rounded-full bg-white px-5 text-[10px] font-extrabold text-alfabeto-dark transition-colors hover:bg-alfabeto-yellow"
          >
            Para a família
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-alfabeto-dark transition-colors hover:bg-alfabeto-yellow md:hidden"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full z-50 border-b border-alfabeto-dark/10 bg-alfabeto-cream px-7 py-5 shadow-sm md:hidden"
        >
          <div className="flex flex-col gap-4">
            <a
              href="#letras"
              onClick={closeMenu}
              className="rounded-xl px-3 py-2 text-sm font-extrabold text-alfabeto-dark transition-colors hover:bg-alfabeto-yellow"
            >
              As letras
            </a>

            <a
              href="#jardim"
              onClick={closeMenu}
              className="rounded-xl px-3 py-2 text-sm font-extrabold text-alfabeto-dark transition-colors hover:bg-alfabeto-yellow"
            >
              O meu jardim
            </a>

            <a
              href="#familia"
              onClick={closeMenu}
              className="rounded-xl bg-white px-3 py-3 text-sm font-extrabold text-alfabeto-dark transition-colors hover:bg-alfabeto-yellow"
            >
              Para a família
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
