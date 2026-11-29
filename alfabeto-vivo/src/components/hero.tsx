
export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        {/* Etiqueta */}
        <div className="hero-label">
          UM MUNDO INTEIRO DE A A Z
        </div>

        {/* Título principal */}
        <h1 className="hero-title">
          Vamos descobrir
          <br />
          o mundo das letras!
        </h1>

        {/* Texto de apresentação */}
        <p className="hero-description">
          O Piu vai contigo! Ouve, desenha e brinca
          <br />
          com uma letra de cada vez.
        </p>

        {/* Botões */}
        <div className="hero-actions">
          <a href="#letras" className="hero-button-primary">
            Começar a aprender
          </a>

          <a href="#jardim" className="hero-button-secondary">
            O meu jardim
          </a>
        </div>
      </div>
    </section>
  );
}
