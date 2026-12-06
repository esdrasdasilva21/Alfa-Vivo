
import {
  motion,
  useReducedMotion,
} from "motion/react";

import { useLetterDrawing } from "./hooks/useLetterDrawing";

import DrawingCanvas from "./components/DrawingCanvas";
import DrawingActions from "./components/DrawingActions";
import DrawingEncouragement from "./components/DrawingEncouragement";
import DrawingHint from "./components/DrawingHint";
import DrawingFeedback from "./components/DrawingFeedback";
import DrawingGuide from "./components/DrawingGuide";

import "./letter-drawing.css";

import type {
  LetterGuide,
} from "./types/drawing.types";

type LetterDrawingProps = {
  guide: LetterGuide;
  onComplete?: () => void;
};

export default function LetterDrawing({
  guide,
  onComplete,
}: LetterDrawingProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = prefersReducedMotion ?? false;

  const {
    canvasRef,
    showDemo,
    hasDrawing,
    isDrawing,
    hasAttempt,
    isComplete,
    validationResult,
    completedPaths,
    activePathIndex,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
    handlePointerCancel,
    handleClear,
    handleShowDemo,
  } = useLetterDrawing({
    guide,
    onComplete,
  });

  const entranceTransition = {
    duration: shouldReduceMotion ? 0 : 0.45,
    ease: "easeOut" as const,
  };

  const entranceInitial = shouldReduceMotion
    ? false
    : { opacity: 0, y: 18 };

  return (
    <section
      className={[
        "letter-drawing",
        hasDrawing && "has-drawing",
        isDrawing && "is-drawing",
        hasAttempt && "has-attempt",
        isComplete && "is-complete",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <motion.header
        className="letter-drawing-heading"
        initial={entranceInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={entranceTransition}
      >
        <h2>Vamos desenhar o {guide.uppercase}!</h2>
        <p>{guide.instruction}</p>
      </motion.header>

      <div className="letter-drawing-layout">
        <motion.div
          className="letter-drawing-main"
          initial={entranceInitial}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...entranceTransition,
            delay: shouldReduceMotion ? 0 : 0.12,
          }}
        >
          <DrawingCanvas
            letter={guide.uppercase}
            canvasRef={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerCancel}
          >
            <DrawingGuide
              paths={guide.paths}
              completedPaths={completedPaths}
              activePathIndex={activePathIndex}
            />
          </DrawingCanvas>

          <DrawingActions
            onClear={handleClear}
            onToggleDemo={handleShowDemo}
            showDemo={showDemo}
            shouldReduceMotion={shouldReduceMotion}
          />
        </motion.div>

        <DrawingEncouragement
          letter={guide.uppercase}
          isComplete={isComplete}
          hasAttempt={hasAttempt}
          isDrawing={isDrawing}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>

      <DrawingHint
        letter={guide.uppercase}
        isComplete={isComplete}
        hasAttempt={hasAttempt}
        isDrawing={isDrawing}
        shouldReduceMotion={shouldReduceMotion}
      />

      <DrawingFeedback
        result={validationResult}
        isComplete={isComplete}
        visible={hasAttempt || isComplete}
      />
    </section>
  );
}
