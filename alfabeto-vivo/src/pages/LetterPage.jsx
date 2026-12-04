
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { ArrowLeft, Volume2, Check } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import LetterPlay from "../pages/LetterPlay";
import LetterDrawing from "../components/letter/LetterDrawing";
import "./letter-page.css";

const letterData = {
  a: {
    uppercase: "A",
    lowercase: "a",
    word: "ananás",
    image: "/images/letters/letter-a-pineapple.png",
  },
  b: {
    uppercase: "B",
    lowercase: "b",
    word: "bola",
    image: "/images/letters/Mascote de Futebol Alegre.png",
  },
  c: {
    uppercase: "C",
    lowercase: "c",
    word: "casa",
    image: "/images/letters/letter-c-house.png",
  },
  d: {
    uppercase: "D",
    lowercase: "d",
    word: "dado",
    image: "/images/letters/letter-d-die.png",
  },
  e: { uppercase: "E", lowercase: "e", word: "elefante", image: "🐘" },
  f: { uppercase: "F", lowercase: "f", word: "flor", image: "🌼" },
  g: { uppercase: "G", lowercase: "g", word: "gato", image: "🐱" },
  h: { uppercase: "H", lowercase: "h", word: "hipopótamo", image: "🦛" },
  i: { uppercase: "I", lowercase: "i", word: "ilha", image: "🏝️" },
  j: { uppercase: "J", lowercase: "j", word: "janela", image: "🪟" },
  k: { uppercase: "K", lowercase: "k", word: "kiwi", image: "🥝" },
  l: { uppercase: "L", lowercase: "l", word: "lua", image: "🌙" },
  m: { uppercase: "M", lowercase: "m", word: "macaco", image: "🐒" },
  n: { uppercase: "N", lowercase: "n", word: "navio", image: "🚢" },
  o: { uppercase: "O", lowercase: "o", word: "ovelha", image: "🐑" },
  p: { uppercase: "P", lowercase: "p", word: "pato", image: "🦆" },
  q: { uppercase: "Q", lowercase: "q", word: "queijo", image: "🧀" },
  r: { uppercase: "R", lowercase: "r", word: "rato", image: "🐭" },
  s: { uppercase: "S", lowercase: "s", word: "sol", image: "☀️" },
  t: { uppercase: "T", lowercase: "t", word: "tartaruga", image: "🐢" },
  u: { uppercase: "U", lowercase: "u", word: "uva", image: "🍇" },
  v: { uppercase: "V", lowercase: "v", word: "vaca", image: "🐄" },
  w: { uppercase: "W", lowercase: "w", word: "waffle", image: "🧇" },
  x: { uppercase: "X", lowercase: "x", word: "xadrez", image: "♟️" },
  y: { uppercase: "Y", lowercase: "y", word: "yoga", image: "🧘" },
  z: { uppercase: "Z", lowercase: "z", word: "zebra", image: "🦓" },
};

const alphabet = "abcdefghijklmnopqrstuvwxyz";

export default function LetterPage() {
  const { letter } = useParams();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const currentLetter = (letter || "a").toLowerCase();
  const data = letterData[currentLetter];

  const currentLetterIndex = alphabet.indexOf(currentLetter);
  const isLastLetter = currentLetter === "z";

  const [currentPhase, setCurrentPhase] = useState("discover");
  const [drawingCompleted, setDrawingCompleted] = useState(false);

  const canDraw = currentLetter === "a";

  // Configuração das transições entre etapas
  const phaseTransition = {
    duration: shouldReduceMotion ? 0 : 0.35,
    ease: "easeInOut",
  };

  const phaseInitial = shouldReduceMotion
    ? false
    : { opacity: 0, y: 16 };

  const phaseAnimate = {
    opacity: 1,
    y: 0,
  };

  const phaseExit = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: -12 };

  // Recomeçar a aventura da letra atual
  function handleRepeatAdventure() {
    setDrawingCompleted(false);
    setCurrentPhase("discover");
  }

  // Avançar para a próxima letra
  function handleNextLetter() {
    if (currentLetterIndex < 0 || isLastLetter) return;

    const nextLetter = alphabet[currentLetterIndex + 1];

    navigate(`/letras/${nextLetter}`);
  }

  // Terminar o percurso do alfabeto
  function handleCompleteAlphabet() {
    navigate("/letras");
  }

  function handleListen() {
    if (!data) return;

    if (!("speechSynthesis" in window)) {
      alert("Este navegador não suporta áudio de voz.");
      return;
    }

    window.speechSynthesis.cancel();

    const pronunciation = new SpeechSynthesisUtterance(
      `${data.uppercase}. ${data.word}.`
    );

    pronunciation.lang = "pt-PT";
    pronunciation.rate = 0.8;
    pronunciation.pitch = 1;

    window.speechSynthesis.speak(pronunciation);
  }

  if (!data) {
    return (
      <main className="letter-page">
        <div className="letter-page-container">
          <h1>Esta letra não foi encontrada.</h1>

          <Link to="/letras" className="letter-back-link">
            <ArrowLeft size={18} />
            Todas as letras
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="letter-page">
      <div className="letter-page-container">
        <Link to="/letras" className="letter-back-link">
          <ArrowLeft size={18} />
          Todas as letras
        </Link>

        {/* Navegação entre etapas */}
        <nav className="letter-steps" aria-label="Etapas de aprendizagem">
          <motion.button
            type="button"
            className={`letter-step ${
              currentPhase === "discover" ? "is-current" : ""
            }`}
            onClick={() => setCurrentPhase("discover")}
            aria-current={currentPhase === "discover" ? "step" : undefined}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          >
            <span className="letter-step-number">1</span>
            <span>Descobrir</span>
          </motion.button>

          <motion.button
            type="button"
            className={`letter-step ${
              currentPhase === "draw" ? "is-current" : ""
            } ${!canDraw ? "is-disabled" : ""}`}
            onClick={() => canDraw && setCurrentPhase("draw")}
            disabled={!canDraw}
            aria-current={currentPhase === "draw" ? "step" : undefined}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          >
            <span className="letter-step-number">
              {drawingCompleted ? <Check size={15} /> : "2"}
            </span>
            <span>Desenhar</span>
          </motion.button>

          <motion.button
            type="button"
            className={`letter-step ${
              currentPhase === "play" ? "is-current" : ""
            }`}
            onClick={() => setCurrentPhase("play")}
            aria-current={currentPhase === "play" ? "step" : undefined}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          >
            <span className="letter-step-number">3</span>
            <span>Brincar</span>
          </motion.button>
        </nav>

        {/* Transições entre as etapas */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${currentLetter}-${currentPhase}`}
            initial={phaseInitial}
            animate={phaseAnimate}
            exit={phaseExit}
            transition={phaseTransition}
          >
            {/* Etapa Descobrir */}
            {currentPhase === "discover" && (
              <>
                <header className="letter-page-heading">
                  <h1>
                    {data.uppercase} de {data.word}!
                  </h1>

                  <p>Olha para a letra. Depois, ouve o seu nome.</p>
                </header>

                <section className="letter-discovery">
                  <motion.div
                    className="letter-alphabet-card"
                    initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.4,
                      delay: shouldReduceMotion ? 0 : 0.08,
                      ease: "easeOut",
                    }}
                  >
                    <div className="letter-alphabet-characters">
                      <span>{data.uppercase}</span>
                      <span>{data.lowercase}</span>
                    </div>

                    <div className="letter-alphabet-labels">
                      <span>MAIÚSCULA</span>
                      <span>MINÚSCULA</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="letter-word-card"
                    initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.4,
                      delay: shouldReduceMotion ? 0 : 0.16,
                      ease: "easeOut",
                    }}
                  >
                    <span className="letter-word-badge">
                      {data.uppercase}
                    </span>

                    <div className="letter-word-illustration">
                      {data.image.startsWith("/") ? (
                        <img
                          src={data.image}
                          alt={`Ilustração de ${data.word}`}
                        />
                      ) : (
                        <span>{data.image}</span>
                      )}
                    </div>

                    <h2>
                      {data.word.charAt(0).toUpperCase() +
                        data.word.slice(1)}
                    </h2>
                  </motion.div>
                </section>

                <div className="letter-discovery-actions">
                  <motion.button
                    type="button"
                    className="letter-listen-button"
                    onClick={handleListen}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  >
                    <Volume2 size={20} />
                    Ouvir a letra
                  </motion.button>

                  <motion.button
                    type="button"
                    className="letter-next-button"
                    onClick={() => canDraw && setCurrentPhase("draw")}
                    disabled={!canDraw}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  >
                    Vamos desenhar
                  </motion.button>
                </div>
              </>
            )}

            {/* Etapa Desenhar */}
            {currentPhase === "draw" && canDraw && (
              <>
                <header className="letter-page-heading">
                  <h1>Agora é a tua vez!</h1>

                  <p>
                    Vamos desenhar a letra {data.uppercase} de {data.word}.
                  </p>
                </header>

                <LetterDrawing
                  key={currentLetter}
                  onComplete={() => setDrawingCompleted(true)}
                />

                <AnimatePresence>
                  {drawingCompleted && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={phaseTransition}
                    >
                      <motion.button
                        type="button"
                        className="letter-next-button"
                        onClick={() => setCurrentPhase("play")}
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.96 }
                        }
                      >
                        Vamos brincar
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            {/* Etapa Brincar */}
            {currentPhase === "play" && (
              <LetterPlay
                key={currentLetter}
                data={data}
                onBack={() =>
                  setCurrentPhase(canDraw ? "draw" : "discover")
                }
                onRepeatAdventure={handleRepeatAdventure}
                onNextLetter={handleNextLetter}
                onCompleteAlphabet={handleCompleteAlphabet}
                isLastLetter={isLastLetter}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <footer className="letter-page-footer">
          <p>✦ Ao teu ritmo, uma descoberta de cada vez.</p>

          <span>3–5 anos · Português</span>
        </footer>
      </div>
    </main>
  );
}
