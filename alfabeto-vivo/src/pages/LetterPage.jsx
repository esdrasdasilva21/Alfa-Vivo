import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { ArrowLeft, Volume2, Check } from "lucide-react";

import LetterPlay from "./LetterPlay";
import LetterDrawing from "../LetterDrawing/LetterDrawing";
import { letterGuides } from "../LetterDrawing/data/letterGuides";

import "./letter-page.css";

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

  const currentLetter = (letter || "a").toLowerCase();
  const data = letterData[currentLetter];

  const currentLetterIndex = alphabet.indexOf(currentLetter);
  const isLastLetter = currentLetter === "z";

  // Obtém os dados de desenho da letra atual.
  const currentGuide = data
    ? letterGuides[data.uppercase]
    : undefined;

  // Só permite desenhar quando existem dados geométricos.
  const canDraw = Boolean(currentGuide);

  // "discover" | "draw" | "play"
  const [currentPhase, setCurrentPhase] = useState("discover");
  const [drawingCompleted, setDrawingCompleted] = useState(false);

  function handleRepeatAdventure() {
    setDrawingCompleted(false);
    setCurrentPhase("discover");
  }

  function handleNextLetter() {
    if (currentLetterIndex < 0 || isLastLetter) return;

    const nextLetter = alphabet[currentLetterIndex + 1];

    navigate(`/letras/${nextLetter}`);
  }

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
          <button
            type="button"
            className={`letter-step ${
              currentPhase === "discover" ? "is-current" : ""
            }`}
            onClick={() => setCurrentPhase("discover")}
            aria-current={currentPhase === "discover" ? "step" : undefined}
          >
            <span className="letter-step-number">1</span>
            <span>Descobrir</span>
          </button>

          <button
            type="button"
            className={`letter-step ${
              currentPhase === "draw" ? "is-current" : ""
            } ${!canDraw ? "is-disabled" : ""}`}
            onClick={() => canDraw && setCurrentPhase("draw")}
            disabled={!canDraw}
            aria-current={currentPhase === "draw" ? "step" : undefined}
          >
            <span className="letter-step-number">
              {drawingCompleted ? <Check size={15} /> : "2"}
            </span>
            <span>Desenhar</span>
          </button>

          <button
            type="button"
            className={`letter-step ${
              currentPhase === "play" ? "is-current" : ""
            }`}
            onClick={() => setCurrentPhase("play")}
            aria-current={currentPhase === "play" ? "step" : undefined}
          >
            <span className="letter-step-number">3</span>
            <span>Brincar</span>
          </button>
        </nav>

        {/* Conteúdo da etapa Descobrir */}
        {currentPhase === "discover" && (
          <>
            <header className="letter-page-heading">
              <h1>
                {data.uppercase} de {data.word}!
              </h1>

              <p>Olha para a letra. Depois, ouve o seu nome.</p>
            </header>

            <section className="letter-discovery">
              <div className="letter-alphabet-card">
                <div className="letter-alphabet-characters">
                  <span>{data.uppercase}</span>
                  <span>{data.lowercase}</span>
                </div>

                <div className="letter-alphabet-labels">
                  <span>MAIÚSCULA</span>
                  <span>MINÚSCULA</span>
                </div>
              </div>

              <div className="letter-word-card">
                <span className="letter-word-badge">{data.uppercase}</span>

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
                  {data.word.charAt(0).toUpperCase() + data.word.slice(1)}
                </h2>
              </div>
            </section>

            <div className="letter-discovery-actions">
              <button
                type="button"
                className="letter-listen-button"
                onClick={handleListen}
              >
                <Volume2 size={20} />
                Ouvir a letra
              </button>

              <button
                type="button"
                className="letter-next-button"
                onClick={() => canDraw && setCurrentPhase("draw")}
                disabled={!canDraw}
              >
                Vamos desenhar
              </button>
            </div>
          </>
        )}

        {/* Conteúdo da etapa Desenhar */}
        {currentPhase === "draw" && currentGuide && (
          <>
            <header className="letter-page-heading">
              <h1>Agora é a tua vez!</h1>

              <p>
                Vamos desenhar a letra {data.uppercase} de {data.word}.
              </p>
            </header>

            <LetterDrawing
              key={currentGuide.letter}
              guide={currentGuide}
              onComplete={() => setDrawingCompleted(true)}
            />

            {drawingCompleted && (
              <button
                type="button"
                className="letter-next-button"
                onClick={() => setCurrentPhase("play")}
              >
                Vamos brincar
              </button>
            )}
          </>
        )}

        {/* Conteúdo da etapa Brincar */}
        {currentPhase === "play" && (
          <LetterPlay
            key={currentLetter}
            data={data}
            onBack={() => setCurrentPhase(canDraw ? "draw" : "discover")}
            onRepeatAdventure={handleRepeatAdventure}
            onNextLetter={handleNextLetter}
            onCompleteAlphabet={handleCompleteAlphabet}
            isLastLetter={isLastLetter}
          />
        )}

        <footer className="letter-page-footer">
          <p>✦ Ao teu ritmo, uma descoberta de cada vez.</p>

          <span>3–5 anos · Português</span>
        </footer>
      </div>
    </main>
  );
}
