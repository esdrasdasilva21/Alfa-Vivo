import "./letter-page.css";
import { Link, useParams } from "react-router";
import { ArrowLeft, Volume2 } from "lucide-react";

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
    image: "/images/letters/letter-d-dice.png",
  },
  e: {
    uppercase: "E",
    lowercase: "e",
    word: "elefante",
    image: "🐘",
  },
  f: {
    uppercase: "F",
    lowercase: "f",
    word: "flor",
    image: "🌼",
  },
  g: {
    uppercase: "G",
    lowercase: "g",
    word: "gato",
    image: "🐱",
  },
  h: {
    uppercase: "H",
    lowercase: "h",
    word: "hipopótamo",
    image: "🦛",
  },
  i: {
    uppercase: "I",
    lowercase: "i",
    word: "ilha",
    image: "🏝️",
  },
  j: {
    uppercase: "J",
    lowercase: "j",
    word: "janela",
    image: "🪟",
  },
  k: {
    uppercase: "K",
    lowercase: "k",
    word: "kiwi",
    image: "🥝",
  },
  l: {
    uppercase: "L",
    lowercase: "l",
    word: "lua",
    image: "🌙",
  },
  m: {
    uppercase: "M",
    lowercase: "m",
    word: "macaco",
    image: "🐒",
  },
  n: {
    uppercase: "N",
    lowercase: "n",
    word: "navio",
    image: "🚢",
  },
  o: {
    uppercase: "O",
    lowercase: "o",
    word: "ovelha",
    image: "🐑",
  },
  p: {
    uppercase: "P",
    lowercase: "p",
    word: "pato",
    image: "🦆",
  },
  q: {
    uppercase: "Q",
    lowercase: "q",
    word: "queijo",
    image: "🧀",
  },
  r: {
    uppercase: "R",
    lowercase: "r",
    word: "rato",
    image: "🐭",
  },
  s: {
    uppercase: "S",
    lowercase: "s",
    word: "sol",
    image: "☀️",
  },
  t: {
    uppercase: "T",
    lowercase: "t",
    word: "tartaruga",
    image: "🐢",
  },
  u: {
    uppercase: "U",
    lowercase: "u",
    word: "uva",
    image: "🍇",
  },
  v: {
    uppercase: "V",
    lowercase: "v",
    word: "vaca",
    image: "🐄",
  },
  w: {
    uppercase: "W",
    lowercase: "w",
    word: "waffle",
    image: "🧇",
  },
  x: {
    uppercase: "X",
    lowercase: "x",
    word: "xadrez",
    image: "♟️",
  },
  y: {
    uppercase: "Y",
    lowercase: "y",
    word: "yoga",
    image: "🧘",
  },
  z: {
    uppercase: "Z",
    lowercase: "z",
    word: "zebra",
    image: "🦓",
  },
};

export default function LetterPage() {
  const { letter } = useParams();

  const currentLetter = (letter || "a").toLowerCase();
  const data = letterData[currentLetter];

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
        {/* Regresso à grelha */}
        <Link to="/letras" className="letter-back-link">
          <ArrowLeft size={18} />
          Todas as letras
        </Link>

        {/* Etapas de aprendizagem */}
        <nav
          className="letter-steps"
          aria-label="Etapas de aprendizagem"
        >
          <div className="letter-step is-current">
            <span className="letter-step-number">1</span>
            <span>Descobrir</span>
          </div>

          <div className="letter-step is-disabled">
            <span className="letter-step-number">2</span>
            <span>Desenhar</span>
          </div>

          <div className="letter-step is-disabled">
            <span className="letter-step-number">3</span>
            <span>Brincar</span>
          </div>
        </nav>

        {/* Título da letra */}
        <header className="letter-page-heading">
          <h1>
            {data.uppercase} de {data.word}!
          </h1>

          <p>
            Olha para a letra. Depois, ouve o seu nome.
          </p>
        </header>

        {/* Conteúdo da fase Descobrir */}
        <section className="letter-discovery">
          {/* Cartão da letra */}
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

          {/* Cartão da palavra */}
          <div className="letter-word-card">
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
          </div>
        </section>

        {/* Ações da fase Descobrir */}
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
            disabled
          >
            Vamos desenhar
          </button>
        </div>

        {/* Rodapé */}
        <footer className="letter-page-footer">
          <p>
            ✦ Ao teu ritmo, uma descoberta de cada vez.
          </p>

          <span>3–5 anos · Português</span>
        </footer>
      </div>
    </main>
  );
}
