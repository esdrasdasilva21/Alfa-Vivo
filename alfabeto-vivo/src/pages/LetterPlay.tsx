
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Link } from "react-router";
import { Volume2 } from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import LetterCelebration from "./LetterCelebration";
import "./letter-play.css";

type LetterData = {
  uppercase: string;
  word: string;
  image?: string;
};

type LetterPlayProps = {
  data: LetterData;
  drawn?: boolean;
  onRepeatAdventure?: () => void;
  onNextLetter: () => void;
  onCompleteAlphabet: () => void;
  isLastLetter: boolean;
  gardenPath?: string;
  onBack?: () => void;
  onFinish?: (result: {
    total: number;
    firstTryHits: number;
  }) => void;
};

const TOTAL_ROUNDS = 3;
const MIN_HITS_TO_CELEBRATE = 2;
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
  onNextLetter,
  onCompleteAlphabet,
  isLastLetter,
  gardenPath,
  onBack,
  onFinish,
}: LetterPlayProps) {
  const shouldReduceMotion = useReducedMotion();

  const [session, setSession] = useState(0);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [firstTryHits, setFirstTryHits] = useState(0);
  const [finished, setFinished] = useState(false);

  const nextRef = useRef<HTMLButtonElement>(null);

  const rounds = useMemo(() => {
    const others = shuffle(
      ALPHABET.filter((letter) => letter !== data.uppercase)
    );

    return Array.from({ length: TOTAL_ROUNDS }, (_, i) =>
      shuffle([
        data.uppercase,
        others[i * 2],
        others[i * 2 + 1],
      ])
    );
  }, [data.uppercase, session]);

  const options = rounds[index];

  const listen = useCallback(() => {
    speak(
      `${data.uppercase}. Onde está a letra ${data.uppercase}?`
    );
  }, [data.uppercase]);

  useEffect(() => {
    listen();

    return () => {
      window.speechSynthesis?.cancel();
    };
  }, [listen, index, session]);

  useEffect(() => {
    if (solved) nextRef.current?.focus();
  }, [solved]);

  function choose(letter: string) {
    if (solved) return;

    setPicked(letter);

    if (letter === data.uppercase) {
      setSolved(true);

      if (mistakes === 0) {
        setFirstTryHits((n) => n + 1);
      }

      speak(`Muito bem! ${data.uppercase} de ${data.word}.`);
    } else {
      setMistakes((n) => n + 1);
      speak("Quase! Tenta outra vez.");
    }
  }

  function next() {
    if (index + 1 >= TOTAL_ROUNDS) {
      setFinished(true);

      onFinish?.({
        total: TOTAL_ROUNDS,
        firstTryHits,
      });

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

  const enterInitial = shouldReduceMotion
    ? false
    : { opacity: 0, y: 18 };

  const enterTransition = {
    duration: shouldReduceMotion ? 0 : 0.4,
    ease: "easeOut" as const,
  };

  const tapEffect = shouldReduceMotion
    ? undefined
    : { scale: 0.96 };

  const status = solved
    ? `Muito bem! ${data.uppercase} de ${data.word}.`
    : mistakes > 0
      ? "Quase! Tenta outra vez, sem pressa."
      : "Não há problema em experimentar. Vamos aprender juntos.";

  // Resultado final: celebração.
  if (finished && firstTryHits >= MIN_HITS_TO_CELEBRATE) {
    return (
      <motion.div
       initial={{ opacity: 0, y: 100, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -60, scale: 0.9 }}
        transition={{
          duration: 1.5,
          ease: "easeOut",
        }}
      >
        <LetterCelebration
          data={data}
          drawn={drawn}
          gardenPath={gardenPath}
          onRepeat={onRepeatAdventure ?? restart}
          onNext={onNextLetter}
          onCompleteAlphabet={onCompleteAlphabet}
          isLastLetter={isLastLetter}
        />
      </motion.div>
    );
  }

  // Resultado final: menos de dois acertos à primeira.
  if (finished) {
    return (
      <motion.section
        className="play"
        aria-live="polite"
        initial={enterInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={enterTransition}
      >
        <header className="letter-page-heading">
          <h1>Que bela brincadeira!</h1>

          <p>
            Encontraste a letra {data.uppercase} à primeira{" "}
            {firstTryHits} de {TOTAL_ROUNDS} vezes.
          </p>
        </header>

        <motion.div
          className="play__actions"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.4,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
        >
          <motion.button
            type="button"
            className="play__btn play__btn--primary"
            onClick={restart}
            whileTap={tapEffect}
          >
            Brincar outra vez
          </motion.button>

          <Link to="/letras" className="play__btn">
            Ver outras letras
          </Link>
        </motion.div>
      </motion.section>
    );
  }

  return (
    <motion.section
      className="play"
      initial={enterInitial}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition}
    >
      {/* Cabeçalho */}
      <motion.header
        className="letter-page-heading"
        initial={enterInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={enterTransition}
      >
        <h1>Vamos brincar com a letra {data.uppercase}!</h1>

        <p>
          Encontra a letra correta e diverte-te a aprender.
        </p>
      </motion.header>

      {/* Progresso */}
      <div
        className="play__progress"
        role="img"
        aria-label={`Ronda ${index + 1} de ${TOTAL_ROUNDS}`}
      >
        {rounds.map((_, i) => (
          <motion.span
            key={i}
            className={
              "play__dot" +
              (i < index || (i === index && solved) ? " is-done" : "") +
              (i === index ? " is-current" : "")
            }
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: i === index ? 1.15 : 1,
                  }
            }
            transition={{ duration: 0.2 }}
          />
        ))}
      </div>

      {/* Instrução */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${session}-${index}-${solved ? "solved" : "question"}`}
          className="play__prompt"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -10 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
          }}
        >
          <div className="play__prompt-main">
            {solved && data.image && (
              <Picture image={data.image} />
            )}

            <p>
              {solved
                ? `${data.uppercase} de ${data.word}!`
                : `Onde está a letra ${data.uppercase}?`}
            </p>
          </div>

          <motion.button
            type="button"
            className="play__listen"
            onClick={listen}
            whileTap={tapEffect}
          >
            <Volume2 size={18} />
            Ouvir a letra
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Cartões das letras */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${session}-${index}`}
          className="play__cards"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 16 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.35,
          }}
        >
          {options.map((letter, i) => {
            const isRight =
              solved && letter === data.uppercase;

            const isWrong =
              picked === letter &&
              letter !== data.uppercase &&
              !solved;

            return (
              <motion.button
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
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, scale: 0.9 }
                }
                animate={
                  isWrong && !shouldReduceMotion
                    ? {
                        opacity: 1,
                        scale: 1,
                        x: [0, -7, 7, -5, 5, 0],
                      }
                    : {
                        opacity: 1,
                        scale: isRight && !shouldReduceMotion ? 1.06 : 1,
                        x: 0,
                      }
                }
                transition={{
                  duration: isWrong ? 0.35 : 0.3,
                  delay: shouldReduceMotion ? 0 : i * 0.07,
                }}
                whileHover={
                  shouldReduceMotion || solved
                    ? undefined
                    : { y: -5, scale: 1.03 }
                }
                whileTap={
                  shouldReduceMotion || solved
                    ? undefined
                    : { scale: 0.94 }
                }
              >
                <span className="play__letter" aria-hidden="true">
                  {letter}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Feedback */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={`${solved}-${mistakes}`}
          className="play__status"
          role="status"
          aria-live="polite"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.25,
          }}
        >
          {status}
        </motion.p>
      </AnimatePresence>

      {/* Navegação */}
      <motion.div
        className="play__actions"
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.35,
          delay: shouldReduceMotion ? 0 : 0.1,
        }}
      >
        {onBack && (
          <motion.button
            type="button"
            className="play__btn"
            onClick={onBack}
            whileTap={tapEffect}
          >
            Voltar
          </motion.button>
        )}

        <AnimatePresence>
          {solved && (
            <motion.button
              ref={nextRef}
              type="button"
              className="play__btn play__btn--primary"
              onClick={next}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.9, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
              whileTap={tapEffect}
            >
              {index + 1 >= TOTAL_ROUNDS
                ? "Ver resultado"
                : "Próxima ronda"}
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
