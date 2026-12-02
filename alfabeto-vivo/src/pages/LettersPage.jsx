
import { useState } from "react";
import { Link } from "react-router";
import "./letters-page.css";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "motion/react";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const examples = {
  A: "ananás",
  B: "bola",
  C: "casa",
  D: "dado",
  E: "elefante",
  F: "flor",
  G: "gato",
  H: "hipopótamo",
  I: "ilha",
  J: "janela",
  K: "kiwi",
  L: "lua",
  M: "macaco",
  N: "navio",
  O: "ovelha",
  P: "pato",
  Q: "queijo",
  R: "rato",
  S: "sol",
  T: "tartaruga",
  U: "uva",
  V: "vaca",
  W: "waffle",
  X: "xadrez",
  Y: "yoga",
  Z: "zebra",
};

export default function LettersPage() {
    const gridVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.94,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 22,
    },
  },
};
  const [activeLetter, setActiveLetter] = useState("A");

  const example = examples[activeLetter];

  return (
    <main className="letters-page">
      <div className="letters-container">
        <section className="letters-intro">
          <div>
            <h1>Olá, explorador!</h1>

            <p>
              Escolhe uma letra. A aventura começa contigo.
            </p>
          </div>

          <div className="letters-counter">
            26 letras para descobrir
          </div>
        </section>

        <section
          className="letters-grid"
          aria-label="Escolhe uma letra do alfabeto"
        >
          {alphabet.map((letter) => (
            <button
              key={letter}
              type="button"
              className={`letter-card ${
                activeLetter === letter ? "is-active" : ""
              }`}
              onClick={() => setActiveLetter(letter)}
              aria-pressed={activeLetter === letter}
            >
              <span className="letter-card-character">
                {letter}
              </span>

              <span className="letter-card-action">
                {activeLetter === letter ? "Vamos lá!" : "Explorar"}
              </span>
            </button>
          ))}
        </section>

        <section className="letter-feature">
          <div className="letter-feature-art" aria-hidden="true">
            <span className="letter-feature-character">
              {activeLetter}
            </span>
            <span className="letter-feature-decoration">✦</span>
          </div>

          <div className="letter-feature-content">
            <h2>
              Começamos pela letra {activeLetter}?
            </h2>

            <p>
              De {example}. Vamos conhecê-la juntos!
            </p>
          </div>

          <Link
            to={`/letras/${activeLetter.toLowerCase()}`}
            className="letter-feature-button"
          >
            Descobrir o {activeLetter}
          </Link>
        </section>

        <footer className="letters-footer">
          <p>
             Todas as letras estão disponíveis. Não há pressa para aprender.
          </p>

          <span>3–5 anos · Português</span>
        </footer>
      </div>
    </main>
  );
}
