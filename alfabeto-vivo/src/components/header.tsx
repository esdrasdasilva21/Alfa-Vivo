
export default function Header() {
  return (
    <header className="bg-alfabeto-cream">
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between border-b border-alfabeto-dark/10 px-7">

        {/* Brand */}
        <a href="/" className="flex items-center gap-2">
          {/* Logo temporário */}
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-xl bg-alfabeto-yellow">
            <span className="text-sm font-extrabold text-alfabeto-dark">
              Aa
            </span>
          </div>

          {/* Brand identity */}
          <div className="flex flex-col">
            <span className="text-base font-extrabold leading-tight text-alfabeto-dark">
              O Alfabeto Vivo
            </span>

            <span className="text-[7px] leading-tight text-alfabeto-dark/60">
              Pequenas letras. Grandes descobertas.
            </span>
          </div>
        </a>

        {/* Navigation */}
        <nav className="flex items-center gap-9">
          <a
            href="#letras"
            className="text-[10px] font-extrabold text-alfabeto-dark"
          >
            As letras
          </a>

          <a
            href="#jardim"
            className="text-[10px] font-extrabold text-alfabeto-dark"
          >
            O meu jardim
          </a>

          <a
            href="#familia"
            className="flex h-[30px] items-center rounded-full bg-white px-5 text-[10px] font-extrabold text-alfabeto-dark"
          >
            Para a família
          </a>
        </nav>

      </div>
    </header>
  )
}
