
import { useState } from "react";
import { Link } from "react-router";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "motion/react";

import "./letters-page.css";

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

export default function LettersPage() {
  const [activeLetter, setActiveLetter] = useState("A");

  const example = examples[activeLetter];

  return (
    <MotionConfig reducedMotion="user">
      <main className="letters-page">
        <div className="letters-container">
          {/* Introdução da página */}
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

          {/* Grelha animada do alfabeto */}
          <motion.section
            className="letters-grid"
            aria-label="Escolhe uma letra do alfabeto"
            variants={gridVariants}
            initial="hidden"
            animate="visible"
          >
            {alphabet.map((letter) => (
              <motion.button
                key={letter}
                type="button"
                className={`letter-card ${
                  activeLetter === letter ? "is-active" : ""
                }`}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.94,
                }}
                onClick={() => setActiveLetter(letter)}
                aria-pressed={activeLetter === letter}
              >
                {/* Destaque amarelo deslizante */}
                {activeLetter === letter && (
                  <motion.span
                    layoutId="active-letter-highlight"
                    className="letter-card-highlight"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                {/* Letra do cartão */}
                <span className="letter-card-character">
                  {letter}
                </span>

                {/* Texto do cartão */}
                <span className="letter-card-action">
                  {activeLetter === letter
                    ? "Vamos lá!"
                    : "Explorar"}
                </span>
              </motion.button>
            ))}
          </motion.section>

          {/* Banner da letra selecionada */}
          <motion.section
            className="letter-feature"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              ease: "easeOut",
            }}
          >
            {/* Letra ilustrativa */}
            <div
              className="letter-feature-art"
              aria-hidden="true"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeLetter}
                  className="letter-feature-character"
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                    rotate: -10,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.7,
                    rotate: 10,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {activeLetter}
                </motion.span>
              </AnimatePresence>

              <span className="letter-feature-decoration">
                ✦
              </span>
            </div>

            {/* Texto animado */}
            <div className="letter-feature-content">
              <h2>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeLetter}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >
                    Começamos pela letra {activeLetter}?
                  </motion.span>
                </AnimatePresence>
              </h2>

              <p>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeLetter}
                    initial={{
                      opacity: 0,
                      y: 6,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -6,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >
                    {activeLetter} de {example}. Vamos
                    conhecê-la juntos!
                  </motion.span>
                </AnimatePresence>
              </p>
            </div>

            {/* Botão para descobrir a letra */}
            <Link
              to={`/letras/${activeLetter.toLowerCase()}`}
              className="letter-feature-button"
            >
              Descobrir o {activeLetter}
            </Link>
          </motion.section>

          {/* Rodapé informativo */}
          <motion.footer
            className="letters-footer"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.4,
              delay: 0.4,
            }}
          >
            <p>
               Todas as letras estão disponíveis.
              Não há pressa para aprender.
            </p>

            <span>3–5 anos · Português</span>
          </motion.footer>
        </div>
      </main>
    </MotionConfig>
  );
}
