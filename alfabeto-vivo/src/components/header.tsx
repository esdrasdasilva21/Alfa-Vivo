
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="relative h-[130px] border-b border-alfabeto-dark/10 bg-alfabeto-cream">

      {/* Brand */}
      <a
        href="/"
        onClick={closeMenu}
        className="
          absolute
          left-[64px]
          top-[38px]
          h-[60px]
          w-[474px]
          max-md:left-6
          max-md:top-4
          max-md:h-10
          max-md:w-auto
        "
      >
        {/* Logo */}
        <div
          className="
            absolute
            left-0
            top-0
            flex
            h-[60px]
            w-[60px]
            items-center
            justify-center
            rounded-2xl
            bg-alfabeto-yellow
            max-md:h-10
            max-md:w-10
          "
        >
          <span className="text-[22px] font-extrabold text-alfabeto-dark max-md:text-base">
            Aa
          </span>
        </div>

        {/* Nome */}
        <span
          className="
            absolute
            left-[74px]
            top-[5px]
            h-[38px]
            w-[400px]
            whitespace-nowrap
            text-[24px]
            font-extrabold
            leading-[38px]
            text-alfabeto-dark
            max-md:left-[50px]
            max-md:top-0
            max-md:h-6
            max-md:w-auto
            max-md:text-base
            max-md:leading-6
          "
        >
          O Alfabeto Vivo
        </span>

        {/* Subtítulo */}
        <span
          className="
            absolute
            left-[76px]
            top-[43px]
            h-[18px]
            w-[400px]
            whitespace-nowrap
            text-[12px]
            font-medium
            leading-[18px]
            text-alfabeto-dark/60
            max-md:hidden
          "
        >
          Pequenas letras. Grandes descobertas.
        </span>
      </a>

      {/* Desktop navigation */}
      <nav
        className="
          absolute
          right-[64px]
          top-[53px]
          hidden
          items-center
          gap-9
          md:flex
        "
      >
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
        className="
          absolute
          right-6
          top-4
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          text-alfabeto-dark
          transition-colors
          hover:bg-alfabeto-yellow
          md:hidden
        "
        onClick={() => setIsMenuOpen((previous) => !previous)}
        aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
      >
        {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="
            absolute
            left-0
            right-0
            top-full
            z-50
            border-b
            border-alfabeto-dark/10
            bg-alfabeto-cream
            px-6
            py-5
            shadow-sm
            md:hidden
          "
        >
          <div className="flex flex-col gap-4">
            <a
              href="#letras"
              onClick={closeMenu}
              className="rounded-xl px-3 py-2 text-sm font-extrabold text-alfabeto-dark hover:bg-alfabeto-yellow"
            >
              As letras
            </a>

            <a
              href="#jardim"
              onClick={closeMenu}
              className="rounded-xl px-3 py-2 text-sm font-extrabold text-alfabeto-dark hover:bg-alfabeto-yellow"
            >
              O meu jardim
            </a>

            <a
              href="#familia"
              onClick={closeMenu}
              className="rounded-xl bg-white px-3 py-3 text-sm font-extrabold text-alfabeto-dark hover:bg-alfabeto-yellow"
            >
              Para a família
            </a>
          </div>
        </nav>
      )}

    </header>
  )
}
