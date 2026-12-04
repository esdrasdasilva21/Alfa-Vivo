
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  renderCanvas,
} from "./Utils/canvasRenderer";

import { RotateCcw, Pencil } from "lucide-react";

import "./letter-drawing.css";

// Imagem da mascote Piu.
const PIU_IMAGE = "/images/mascots/piu.png";

import type {
  DrawingPoint,
  LetterPath,
} from "./types/drawing.types";

import { validateDrawing } from "./Utils/drawingValidation";

type LetterDrawingProps = {
  onComplete?: () => void;
};

const letterAPaths: LetterPath[] = [
  {
    name: "Diagonal esquerda",
    start: [330, 360],
    end: [450, 90],
  },
  {
    name: "Diagonal direita",
    start: [450, 90],
    end: [570, 360],
  },
  {
    name: "Traço horizontal",
    start: [375, 255],
    end: [525, 255],
  },
];

export default function LetterDrawing({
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

  const redraw = useCallback(() => {
    renderCanvas(
      canvasRef.current,
      strokesRef.current,
      showDemo,
      letterAPaths,
    );
  }, [showDemo]);

  useEffect(() => {
    redraw();
  }, [redraw]);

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

    const success = validateDrawing(
      strokesRef.current,
      letterAPaths,
    );

    if (success && !completedRef.current) {
      completedRef.current = true;
      setIsComplete(true);
      setHasAttempt(false);
      onComplete?.();
      return;
    }

    // Só apresenta este feedback depois de a criança experimentar
    // os três percursos da letra.
    if (strokesRef.current.length >= letterAPaths.length) {
      setHasAttempt(true);
    }
  }

  function handleClear() {
    strokesRef.current = [];
    isDrawingRef.current = false;
    completedRef.current = false;

    setHasDrawing(false);
    setIsDrawing(false);
    setHasAttempt(false);
    setIsComplete(false);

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

  const buttonTap = shouldReduceMotion
    ? undefined
    : { scale: 0.96 };

  const messageKey = isComplete
    ? "complete"
    : hasAttempt
      ? "attempt"
      : "encouragement";

  const hintKey = isComplete
    ? "success-hint"
    : hasAttempt
      ? "attempt-hint"
      : "drawing-hint";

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
      {/* Título e instruções */}
      <motion.header
        className="letter-drawing-heading"
        initial={entranceInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={entranceTransition}
      >
        <h2>Vamos desenhar o A!</h2>
        <p>Começa no ponto 1 e segue o caminho.</p>
      </motion.header>

      <div className="letter-drawing-layout">
        {/* Área principal de desenho */}
        <motion.div
          className="letter-drawing-main"
          initial={entranceInitial}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...entranceTransition,
            delay: shouldReduceMotion ? 0 : 0.12,
          }}
        >
          <div className="letter-drawing-board">
            <canvas
              ref={canvasRef}
              className="letter-drawing-canvas"
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              aria-label="Área para desenhar a letra A seguindo os três percursos numerados"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            />
          </div>

          {/* Botões de interação */}
          <motion.div
            className="letter-drawing-actions"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
          >
            <motion.button
              type="button"
              className="letter-drawing-clear"
              onClick={handleClear}
              whileTap={buttonTap}
            >
              <RotateCcw size={17} aria-hidden="true" />
              Recomeçar
            </motion.button>

            <motion.button
              type="button"
              className={`letter-drawing-demo ${
                showDemo ? "is-active" : ""
              }`}
              onClick={handleShowDemo}
              aria-pressed={showDemo}
              whileTap={buttonTap}
            >
              <Pencil size={17} aria-hidden="true" />
              {showDemo ? "Esconder exemplo" : "Ver como se faz"}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Mascote e mensagem de incentivo */}
        <motion.aside
          className="letter-drawing-encouragement"
          initial={entranceInitial}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...entranceTransition,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
        >
          <div className="letter-drawing-mascot">
            <span className="letter-drawing-big-letter">A</span>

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

          {/* Mensagem dinâmica */}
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
                  ? "A letra A está completa. Excelente trabalho!"
                  : hasAttempt
                    ? "Segue os caminhos numerados e tenta acompanhar os traços."
                    : isDrawing
                      ? "Segue o caminho com calma. Estás a aprender!"
                      : "Não precisa de ficar perfeito. O importante é experimentar!"}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.aside>
      </div>

      {/* Mensagem inferior */}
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
            ? "Conseguiste completar o percurso da letra A!"
            : hasAttempt
              ? "Podes recomeçar e tentar novamente. Cada tentativa é uma aprendizagem!"
              : isDrawing
                ? "Continua a seguir os percursos da letra."
                : "Arrasta sobre a letra para experimentar o traçado."}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
