
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  renderCanvas,
} from "./Utils/canvasRenderer";

import {
  validateDrawing,
  type ValidationResult,
} from "./Utils/drawingValidation";

import DrawingCanvas from "./components/DrawingCanvas";
import DrawingActions from "./components/DrawingActions";
import DrawingEncouragement from "./components/DrawingEncouragement";
import DrawingHint from "./components/DrawingHint";
import DrawingFeedback from "./components/DrawingFeedback";
import DrawingGuide from "./components/DrawingGuide";

import "./letter-drawing.css";

import type {
  DrawingPoint,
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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<DrawingPoint[][]>([]);
  const isDrawingRef = useRef(false);
  const completedRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = prefersReducedMotion ?? false;

  const [showDemo, setShowDemo] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasAttempt, setHasAttempt] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const [validationResult, setValidationResult] =
    useState<ValidationResult | null>(null);

  const redraw = useCallback(() => {
    renderCanvas(
      canvasRef.current,
      strokesRef.current,
      showDemo,
      guide.paths,
    );
  }, [showDemo, guide.paths]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  // Reinicia a atividade quando a letra selecionada muda.
  useEffect(() => {
    strokesRef.current = [];
    isDrawingRef.current = false;
    completedRef.current = false;

    setHasDrawing(false);
    setIsDrawing(false);
    setHasAttempt(false);
    setIsComplete(false);
    setShowDemo(false);
    setValidationResult(null);
  }, [guide]);

  // Determina os percursos que passaram na validação.
  const completedPaths =
    validationResult?.sequenceCorrect
      ? validationResult.coveredPaths.filter(
          (pathName) =>
            !validationResult.incorrectDirectionPaths.includes(
              pathName,
            ),
        )
      : [];

  // Identifica o percurso que está a ser desenhado.
  const activePathIndex =
    isDrawing &&
    strokesRef.current.length <= guide.paths.length
      ? strokesRef.current.length - 1
      : null;

  function getCanvasPoint(
    event: ReactPointerEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement,
  ): DrawingPoint {
    const rect = canvas.getBoundingClientRect();

    return [
      ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
      event.pressure || 0.5,
    ];
  }

  function handlePointerDown(
    event: ReactPointerEvent<HTMLCanvasElement>,
  ) {
    if (completedRef.current) return;

    event.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.setPointerCapture(event.pointerId);

    isDrawingRef.current = true;

    setIsDrawing(true);
    setHasAttempt(false);

    strokesRef.current.push([
      getCanvasPoint(event, canvas),
    ]);

    setHasDrawing(true);
    redraw();
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLCanvasElement>,
  ) {
    if (!isDrawingRef.current) return;

    event.preventDefault();

    const canvas = canvasRef.current;

    const currentStroke =
      strokesRef.current[strokesRef.current.length - 1];

    if (!canvas || !currentStroke) return;

    currentStroke.push(getCanvasPoint(event, canvas));

    redraw();
  }

  function handlePointerEnd() {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;
    setIsDrawing(false);

    const result = validateDrawing(
      strokesRef.current,
      guide.paths,
    );

    // Atualiza o progresso após cada percurso.
    setValidationResult(result);

    if (result.valid && !completedRef.current) {
      completedRef.current = true;

      setIsComplete(true);
      setHasAttempt(false);

      onComplete?.();

      return;
    }

    if (strokesRef.current.length >= guide.paths.length) {
      setHasAttempt(true);
    }
  }

  function handlePointerCancel() {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;

    // Remove o percurso interrompido.
    strokesRef.current.pop();

    setIsDrawing(false);
    setHasDrawing(strokesRef.current.length > 0);

    redraw();
  }

  function handleClear() {
    strokesRef.current = [];
    isDrawingRef.current = false;
    completedRef.current = false;

    setHasDrawing(false);
    setIsDrawing(false);
    setHasAttempt(false);
    setIsComplete(false);
    setValidationResult(null);

    redraw();
  }

  function handleShowDemo() {
    setShowDemo((previous) => !previous);
  }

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
