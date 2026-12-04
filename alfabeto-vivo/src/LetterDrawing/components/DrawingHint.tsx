
import {
  AnimatePresence,
  motion,
} from "motion/react";

type DrawingHintProps = {
  letter: string;
  isComplete: boolean;
  hasAttempt: boolean;
  isDrawing: boolean;
  shouldReduceMotion: boolean;
};

export default function DrawingHint({
  letter,
  isComplete,
  hasAttempt,
  isDrawing,
  shouldReduceMotion,
}: DrawingHintProps) {
  const hintKey = isComplete
    ? "success-hint"
    : hasAttempt
      ? "attempt-hint"
      : "drawing-hint";

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={hintKey}
        className="letter-drawing-hint"
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 8 }
        }
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.3,
        }}
        role="status"
        aria-live="polite"
      >
        <span aria-hidden="true"></span>

        {isComplete
          ? `Conseguiste completar o percurso da letra ${letter}!`
          : hasAttempt
            ? "Podes recomeçar e tentar novamente. Cada tentativa é uma aprendizagem!"
            : isDrawing
              ? "Continua a seguir os percursos da letra."
              : "Arrasta sobre a letra para experimentar o traçado."}
      </motion.div>
    </AnimatePresence>
  );
}
