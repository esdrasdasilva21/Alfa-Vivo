
import { useEffect } from "react";
import { Link } from "react-router";

type LetterCelebrationProps = {
  data: { uppercase: string };
  drawn?: boolean;
  onRepeat: () => void;
  onNext: () => void;
  onCompleteAlphabet: () => void;
  isLastLetter: boolean;
  gardenPath?: string;
};

export default function LetterCelebration({
  data,
  drawn = true,
  onRepeat,
  onNext,
  onCompleteAlphabet,
  isLastLetter,
  gardenPath = "/jardim",
}: LetterCelebrationProps) {
  const title = `Boa! O ${data.uppercase} já é teu amigo.`;

  const subtitle = drawn
    ? "Ouviste, desenhaste e brincaste. Olha o que fizeste crescer."
    : "Ouviste e brincaste. Olha o que fizeste crescer.";

  const badge =
    data.uppercase === "A"
      ? "Primeira letra descoberta"
      : "Nova letra descoberta";

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
      isLastLetter
        ? "Conseguiste! Descobriste todas as letras!"
        : title
    );

    utterance.lang = "pt-PT";
    utterance.rate = 0.85;

    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [title, isLastLetter]);

  return (
    <section
      className="play celebrate"
      aria-live="polite"
    >
      <span className="celebrate__tag">
        {isLastLetter
          ? "Alfabeto completo!"
          : "Uma nova descoberta!"}
      </span>

      <header className="letter-page-heading celebrate__heading">
        <h1>
          {isLastLetter
            ? "Conseguiste! Descobriste todas as letras!"
            : title}
        </h1>

        <p>{subtitle}</p>
      </header>

      <div
        className="celebrate__hero"
        aria-hidden="true"
      >
        <span className="celebrate__spark celebrate__spark--one">
          ✦
        </span>

        <span className="celebrate__spark celebrate__spark--two">
          ✦
        </span>

        <span className="celebrate__letter">
          {data.uppercase}
        </span>

        <img
          className="celebrate__piu"
          src="/images/mascots/piu.png"
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <span className="celebrate__badge">
        {data.uppercase} · {badge}
      </span>

      <div className="play__actions celebrate__actions">
        <button
          type="button"
          className="play__btn"
          onClick={onRepeat}
        >
          Repetir aventura
        </button>

        <Link
          to={gardenPath}
          className="play__btn"
        >
          Ver o meu jardim
        </Link>

        <button
          type="button"
          className="play__btn play__btn--primary"
          onClick={
            isLastLetter
              ? onCompleteAlphabet
              : onNext
          }
        >
          {isLastLetter
            ? "Concluir alfabeto"
            : "Próxima letra →"}
        </button>
      </div>

      <p className="celebrate__note">
        Cada descoberta conta. Continua ao teu ritmo.
      </p>
    </section>
  );
}
