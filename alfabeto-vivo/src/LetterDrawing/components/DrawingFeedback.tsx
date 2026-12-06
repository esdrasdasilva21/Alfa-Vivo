
import { motion, useReducedMotion } from "motion/react";

import type {
  ValidationResult,
  PathValidationStatus,
} from "../Utils/drawingValidation";

type DrawingFeedbackProps = {
  result: ValidationResult | null;
  isComplete: boolean;
  visible: boolean;
};

type FeedbackType =
  | "success"
  | "direction"
  | "sequence"
  | "incomplete"
  | "encouragement";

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

  const statusCounts: Record<PathValidationStatus, number> = {
    pending: 0,
    correct: 0,
    "incorrect-direction": 0,
    "out-of-order": 0,
  };

  Object.values(result.pathResults).forEach((path) => {
    statusCounts[path.status] += 1;
  });

  let title = "Vamos tentar novamente!";
  let message = "Continua a praticar. Estás a aprender!";
  let feedbackType: FeedbackType = "encouragement";
  let icon = "✦";

  if (isComplete) {
    title = "Muito bem!";
    message =
      "Conseguiste completar esta letra. Excelente trabalho!";

    feedbackType = "success";
    icon = "★";
  } else if (statusCounts["incorrect-direction"] > 0) {
    const count = statusCounts["incorrect-direction"];

    title = "Vamos corrigir a direção!";

    message =
      count === 1
        ? "Um dos traços precisa de seguir o sentido indicado pela seta. Vamos tentar novamente!"
        : `${count} traços precisam de seguir o sentido indicado pelas setas. Vamos tentar novamente!`;

    feedbackType = "direction";
    icon = "↗";
  } else if (statusCounts["out-of-order"] > 0) {
    const count = statusCounts["out-of-order"];

    title = "Vamos seguir a ordem!";

    message =
      count === 1
        ? "Este traço foi feito fora da ordem. Observa os números e experimenta novamente!"
        : `${count} traços foram feitos fora da ordem. Observa os números e experimenta novamente!`;

    feedbackType = "sequence";
    icon = "①";
  } else if (statusCounts.pending > 0) {
    const count = statusCounts.pending;

    title = "Ainda faltam alguns traços!";

    message =
      count === 1
        ? "Falta completar um percurso. Segue a linha pontilhada!"
        : `Faltam completar ${count} percursos. Segue as linhas pontilhadas!`;

    feedbackType = "incomplete";
    icon = "✏";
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
        <span
          className="drawing-feedback-icon"
          aria-hidden="true"
        >
          {icon}
        </span>

        <div>
          <h3>{title}</h3>
          <p>{message}</p>
        </div>
      </div>
    </motion.div>
  );
}
