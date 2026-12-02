import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { Volume2 } from "lucide-react";
import LetterCelebration from "./LetterCelebration";
import "./letter-play.css";

type LetterData = {
  uppercase: string;
  word: string;
  image?: string;
};

type LetterPlayProps = {
  data: LetterData;
  /** A criança desenhou a letra antes de brincar? (ajusta o texto final) */
  drawn?: boolean;
  /** Para onde vai "Repetir a aventura" (ex.: voltar a Descobrir) */
  onRepeatAdventure?: () => void;
  /** Rota do botão "Ver o meu jardim" */
  gardenPath?: string;
  onBack?: () => void;
  onFinish?: (result: { total: number; firstTryHits: number }) => void;
};

const TOTAL_ROUNDS = 3;
const MIN_HITS_TO_CELEBRATE = 2; // acertos à primeira para abrir a celebração
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function shuffle<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pt-PT";
  utterance.rate = 0.8;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function Picture({ image }: { image: string }) {
  if (image.startsWith("/")) {
    return (
      <img
        className="play__picture"
        src={encodeURI(image)}
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    );
  }

  return (
    <span className="play__emoji" aria-hidden="true">
      {image}
    </span>
  );
}

export default function LetterPlay({
  data,
  drawn = true,
  onRepeatAdventure,
  gardenPath,
  onBack,
  onFinish,
}: LetterPlayProps) {
  const [session, setSession] = useState(0); // muda ao "Brincar outra vez"
  const [index, setIndex] = useState(0); // ronda atual
  const [picked, setPicked] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(0); // erros na ronda atual
  const [firstTryHits, setFirstTryHits] = useState(0);
  const [finished, setFinished] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Cada ronda: a letra certa + 2 letras erradas, sempre diferentes entre rondas
  const rounds = useMemo(() => {
    const others = shuffle(ALPHABET.filter((l) => l !== data.uppercase));
    return Array.from({ length: TOTAL_ROUNDS }, (_, i) =>
      shuffle([data.uppercase, others[i * 2], others[i * 2 + 1]])
    );
  }, [data.uppercase, session]);

  const options = rounds[index];

  const listen = useCallback(() => {
    speak(`${data.uppercase}. Onde está a letra ${data.uppercase}?`);
  }, [data.uppercase]);

  // Lê a pergunta ao entrar e a cada nova ronda
  useEffect(() => {
    listen();
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, [listen, index, session]);

  // Depois de acertar, o foco passa para "Próxima ronda"
  useEffect(() => {
    if (solved) nextRef.current?.focus();
  }, [solved]);

  function choose(letter: string) {
    if (solved) return;
    setPicked(letter);

    if (letter === data.uppercase) {
      setSolved(true);
      if (mistakes === 0) setFirstTryHits((n) => n + 1);
      speak(`Muito bem! ${data.uppercase} de ${data.word}.`);
    } else {
      setMistakes((n) => n + 1);
      speak("Quase! Tenta outra vez.");
    }
  }

  function next() {
    if (index + 1 >= TOTAL_ROUNDS) {
      setFinished(true);
      onFinish?.({ total: TOTAL_ROUNDS, firstTryHits });
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    setSolved(false);
    setMistakes(0);
  }

  function restart() {
    setSession((s) => s + 1);
    setIndex(0);
    setPicked(null);
    setSolved(false);
    setMistakes(0);
    setFirstTryHits(0);
    setFinished(false);
  }

  /* Celebração: 2 ou 3 acertos à primeira */
  if (finished && firstTryHits >= MIN_HITS_TO_CELEBRATE) {
    return (
      <LetterCelebration
        data={data}
        drawn={drawn}
        gardenPath={gardenPath}
        onRepeat={onRepeatAdventure ?? restart}
      />
    );
  }

  /* Resultado final (menos de 2 acertos à primeira) */
  if (finished) {
    return (
      <section className="play" aria-live="polite">
        <header className="letter-page-heading">
          <h1>Que bela brincadeira!</h1>

          <p>
            Encontraste a letra {data.uppercase} à primeira {firstTryHits} de{" "}
            {TOTAL_ROUNDS} vezes.
          </p>
        </header>

        <div className="play__actions">
          <button
            type="button"
            className="play__btn play__btn--primary"
            onClick={restart}
          >
            Brincar outra vez
          </button>

          <Link to="/letras" className="play__btn">
            Ver outras letras
          </Link>
        </div>
      </section>
    );
  }

  const status = solved
    ? `Muito bem! ${data.uppercase} de ${data.word}.`
    : mistakes > 0
    ? "Quase! Tenta outra vez, sem pressa."
    : "Não há problema em experimentar. Vamos aprender juntos.";

  return (
    <section className="play">
      {/* Cabeçalho */}
      <header className="letter-page-heading">
        <h1>Vamos brincar com a letra {data.uppercase}!</h1>

        <p>Encontra a letra correta e diverte-te a aprender.</p>
      </header>

      {/* Progresso */}
      <div
        className="play__progress"
        role="img"
        aria-label={`Ronda ${index + 1} de ${TOTAL_ROUNDS}`}
      >
        {rounds.map((_, i) => (
          <span
            key={i}
            className={
              "play__dot" +
              (i < index || (i === index && solved) ? " is-done" : "") +
              (i === index ? " is-current" : "")
            }
          />
        ))}
      </div>

      {/* Instrução */}
      <div className="play__prompt">
        <div className="play__prompt-main">
          {solved && data.image && <Picture image={data.image} />}

          <p>
            {solved
              ? `${data.uppercase} de ${data.word}!`
              : `Onde está a letra ${data.uppercase}?`}
          </p>
        </div>

        <button type="button" className="play__listen" onClick={listen}>
          <Volume2 size={18} />
          Ouvir a letra
        </button>
      </div>

      {/* Cartões */}
      <div className="play__cards">
        {options.map((letter) => {
          const isRight = solved && letter === data.uppercase;
          const isWrong =
            picked === letter && letter !== data.uppercase && !solved;

          return (
            <button
              key={letter}
              type="button"
              className={
                "play__card" +
                (isRight ? " is-right" : "") +
                (isWrong ? " is-wrong" : "")
              }
              onClick={() => choose(letter)}
              disabled={solved && !isRight}
              aria-label={`Escolher a letra ${letter}`}
            >
              <span className="play__letter" aria-hidden="true">
                {letter}
              </span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <p className="play__status" role="status" aria-live="polite">
        {status}
      </p>

      {/* Navegação */}
      <div className="play__actions">
        {onBack && (
          <button type="button" className="play__btn" onClick={onBack}>
            Voltar
          </button>
        )}

        {solved && (
          <button
            ref={nextRef}
            type="button"
            className="play__btn play__btn--primary"
            onClick={next}
          >
            {index + 1 >= TOTAL_ROUNDS ? "Ver resultado" : "Próxima ronda"}
          </button>
        )}
      </div>
    </section>
  );
}