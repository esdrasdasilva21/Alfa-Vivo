
import { Link } from "react-router";
import HeroIllustration from "./HeroIllustration";
import "../home-motion.css";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-layout">
        <div className="hero-content">
          <div className="hero-label">
            UM MUNDO INTEIRO DE A A Z
          </div>

          <h1 className="hero-title">
            Vamos descobrir
            <br />
            o mundo das letras!
          </h1>

          <p className="hero-description">
            O Piu vai contigo! Ouve, desenha e brinca
            <br />
            com uma letra de cada vez.
          </p>

          <div className="hero-actions">
            <Link
              to="/letras"
              className="hero-button-primary"
            >
              Começar a aprender
            </Link>

            <a
              href="#jardim"
              className="hero-button-secondary"
            >
              O meu jardim
            </a>
          </div>
        </div>

        <HeroIllustration />
      </div>
    </section>
  );
}
