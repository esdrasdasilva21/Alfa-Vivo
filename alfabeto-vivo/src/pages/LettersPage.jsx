
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "motion/react";
import LetterPlay from "../components/play/LetterPlay";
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

const featureVariants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.98,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },

  exit: {
    opacity: 0,
    y: -12,
    scale: 0.98,
    transition: {
      duration: 0.18,
      ease: "easeIn",
    },
  },
};

/* Celebração ao selecionar uma letra */

function LetterCelebration({ letter }) {
  const particles = [
    {
      symbol: "✦",
      className: "particle-one",
    },
    {
      symbol: "✧",
      className: "particle-two",
    },
    {
      symbol: "✦",
      className: "particle-three",
    },
    {
      symbol: "✧",
      className: "particle-four",
    },
  ];

  return (
    <span
      className="letter-celebration"
      aria-hidden="true"
    >
      {particles.map((particle, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className={`letter-particle ${particle.className}`}
          initial={{
            opacity: 0,
            scale: 0,
            x: 0,
            y: 0,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0.5],
            x: [
              0,
              index % 2 === 0 ? -18 : 18,
            ],
            y: [
              0,
              index < 2 ? -20 : 20,
            ],
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          {particle.symbol}
        </motion.span>
      ))}
    </span>
  );
}

export default function LettersPage() {
  const [activeLetter, setActiveLetter] = useState("A");
  const [celebrationKey, setCelebrationKey] = useState(0);

  const celebrationTimer = useRef(null);

  const example = examples[activeLetter];

  /* Limpar o temporizador ao sair da página */
  useEffect(() => {
    return () => {
      if (celebrationTimer.current) {
        clearTimeout(celebrationTimer.current);
      }
    };
  }, []);

  /* Selecionar uma letra e iniciar a celebração */
  function handleLetterClick(letter) {
    setActiveLetter(letter);

    setCelebrationKey((current) => current + 1);

    if (celebrationTimer.current) {
      clearTimeout(celebrationTimer.current);
    }

    celebrationTimer.current = setTimeout(() => {
      setCelebrationKey(0);
      celebrationTimer.current = null;
    }, 650);
  }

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
                  y: -5,
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                }}
                onClick={() => handleLetterClick(letter)}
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

                {/* Celebração da letra selecionada */}
                {activeLetter === letter &&
                  celebrationKey > 0 && (
                    <LetterCelebration
                      key={celebrationKey}
                      letter={letter}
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
            {/* Conteúdo sincronizado do banner */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLetter}
                className="letter-feature-main"
                variants={featureVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {/* Letra ilustrativa */}
                <div
                  className="letter-feature-art"
                  aria-hidden="true"
                >
                  <motion.span
                    className="letter-feature-character"
                    initial={{
                      scale: 0.7,
                      rotate: -10,
                    }}
                    animate={{
                      scale: 1,
                      rotate: 0,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  >
                    {activeLetter}
                  </motion.span>

                  <span className="letter-feature-decoration">
                
                  </span>
                </div>

                {/* Texto da letra */}
                <div className="letter-feature-content">
                  <h2>
                    Começamos pela letra {activeLetter}?
                  </h2>

                  <p>
                    {activeLetter} de {example}. Vamos
                    conhecê-la juntos!
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Botão para descobrir a letra */}
            <Link
              to={`/letras/${activeLetter.toLowerCase()}`}
              className="letter-feature-button"
            >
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
                    duration: 0.18,
                  }}
                >
                  Descobrir o {activeLetter}
                </motion.span>
              </AnimatePresence>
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
