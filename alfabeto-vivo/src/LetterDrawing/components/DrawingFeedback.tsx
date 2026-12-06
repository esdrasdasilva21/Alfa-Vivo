
import { motion, useReducedMotion } from "motion/react";

import type { ValidationResult } from "../Utils/drawingValidation";

type DrawingFeedbackProps = {
  result: ValidationResult | null;
  isComplete: boolean;
  visible: boolean;
};

export default function DrawingFeedback({
  result,
  isComplete,
  visible,
}: DrawingFeedbackProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = prefersReducedMotion ?? false;

  if (!visible || !result) {
    return null;
  }

  let title = "Vamos tentar novamente!";
  let message = "Continua a praticar. Estás a aprender!";

  let feedbackType = "encouragement";

  if (isComplete) {
    title = "Muito bem!";
    message =
      "Conseguiste completar esta letra. Excelente trabalho!";

    feedbackType = "success";
  } else if (result.incorrectDirectionPaths.length > 0) {
    title = "Vamos corrigir a direção!";
    message =
      "Experimenta seguir o sentido indicado pelos números e pelas setas.";

    feedbackType = "direction";
  } else if (result.outOfOrderPaths.length > 0) {
    title = "Segue a ordem dos traços!";
    message =
      "Começa pelo primeiro percurso e continua pela sequência indicada.";

    feedbackType = "sequence";
  } else if (result.missedPaths.length > 0) {
    title = "Ainda faltam alguns traços!";
    message =
      "Observa os caminhos e tenta completar os percursos que faltam.";

    feedbackType = "incomplete";
  }

  return (
    <motion.div
      className={`drawing-feedback drawing-feedback-${feedbackType}`}
      role="status"
      aria-live="polite"
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 10 }
      }
      animate={{ opacity: 1, y: 0 }}
      exit={
        shouldReduceMotion
          ? undefined
          : { opacity: 0, y: -6 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.25,
        ease: "easeOut",
      }}
    >
      <div className="drawing-feedback-content">
        <span className="drawing-feedback-icon" aria-hidden="true">
          {isComplete ? "★" : "✦"}
        </span>

        <div>
          <h3>{title}</h3>
          <p>{message}</p>
        </div>
      </div>
    </motion.div>
  );
}
