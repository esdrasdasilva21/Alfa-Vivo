
import CharacterPiu from "./character_piu";
import "./hero-illustration.css";

export default function HeroIllustration() {
  return (
    <div className="hero-illustration">
      <div className="hero-illustration-stage">

        {/* Forma orgânica verde */}
        <div
          className="hero-illustration-shape"
          aria-hidden="true"
        />

        {/* Letra A personalizada em SVG */}
        <svg
          className="hero-letter-a"
          viewBox="0 0 220 220"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Letra A"
        >
          <path
            fill="var(--color-alfabeto-coral)"
            fillRule="evenodd"
            d="
              M 13 202
              L 75 25
              Q 80 10 94 10
              L 119 10
              Q 132 10 137 25
              L 199 202
              Q 202 211 193 211
              L 166 211
              Q 158 211 155 202
              L 143 164
              L 74 164
              L 61 202
              Q 58 211 49 211
              L 20 211
              Q 10 211 13 202
              Z

              M 87 126
              L 130 126
              L 108 61
              Z
            "
          />
        </svg>

        {/* Personagem Piu */}
        <div className="hero-illustration-character">
          <CharacterPiu />
        </div>

      </div>
    </div>
  );
}
