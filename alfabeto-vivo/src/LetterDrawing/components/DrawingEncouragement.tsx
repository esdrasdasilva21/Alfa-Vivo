
import {
  AnimatePresence,
  motion,
} from "motion/react";

type DrawingEncouragementProps = {
  letter: string;
  isComplete: boolean;
  hasAttempt: boolean;
  isDrawing: boolean;
  shouldReduceMotion: boolean;
};

const PIU_IMAGE = "/images/mascots/piu.png";

export default function DrawingEncouragement({
  letter,
  isComplete,
  hasAttempt,
  isDrawing,
  shouldReduceMotion,
}: DrawingEncouragementProps) {
  const messageKey = isComplete
    ? "complete"
    : hasAttempt
      ? "attempt"
      : "encouragement";

  return (
    <motion.aside
      className="letter-drawing-encouragement"
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 18 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: "easeOut",
        delay: shouldReduceMotion ? 0 : 0.2,
      }}
    >
      <div className="letter-drawing-mascot">
        <span className="letter-drawing-big-letter">
          {letter}
        </span>

        <motion.img
          src={PIU_IMAGE}
          alt="Piu, a mascote do Alfabeto Vivo"
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -6, 0] }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={messageKey}
          className="letter-drawing-message"
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -8 }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.3,
          }}
          role="status"
          aria-live="polite"
        >
          <h3>
            {isComplete
              ? "Muito bem! Conseguiste!"
              : hasAttempt
                ? "Boa tentativa! Vamos experimentar outra vez?"
                : isDrawing
                  ? "Muito bem! Continua!"
                  : "Devagarinho também se chega lá."}
          </h3>

          <p>
            {isComplete
              ? `A letra ${letter} está completa. Excelente trabalho!`
              : hasAttempt
                ? "Segue os caminhos numerados e tenta acompanhar os traços."
                : isDrawing
                  ? "Segue o caminho com calma. Estás a aprender!"
                  : "Não precisa de ficar perfeito. O importante é experimentar!"}
          </p>
        </motion.div>
      </AnimatePresence>
    </motion.aside>
  );
}
