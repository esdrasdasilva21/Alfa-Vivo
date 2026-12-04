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

import { getStroke } from "perfect-freehand";
import { RotateCcw, Pencil } from "lucide-react";

import "./letter-drawing.css";

// Altera este caminho quando colocares a imagem do Piu.
const PIU_IMAGE = "/images/mascots/piu.png";

const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 460;

type Coordinate = [number, number];
type DrawingPoint = [number, number, number];

type LetterPath = {
  name: string;
  start: Coordinate;
  end: Coordinate;
};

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

const FREEHAND_OPTIONS = {
  size: 17,
  thinning: 0.5,
  smoothing: 0.5,
  streamline: 0.5,
  simulatePressure: true,
};

function getStrokePoints(path: LetterPath): DrawingPoint[] {
  const points: DrawingPoint[] = [];
  const total = 45;

  for (let i = 0; i <= total; i += 1) {
    const progress = i / total;

    points.push([
      path.start[0] + (path.end[0] - path.start[0]) * progress,
      path.start[1] + (path.end[1] - path.start[1]) * progress,
      0.5,
    ]);
  }

  return points;
}

function drawStroke(
  ctx: CanvasRenderingContext2D,
  points: DrawingPoint[],
  color = "#29434b",
) {
  if (points.length === 0) return;

  const outline = getStroke(points, FREEHAND_OPTIONS);

  if (outline.length === 0) return;

  ctx.beginPath();
  ctx.moveTo(outline[0][0], outline[0][1]);

  for (let i = 1; i < outline.length; i += 1) {
    ctx.lineTo(outline[i][0], outline[i][1]);
  }

  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawNumberMarker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  number: number,
) {
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.fillStyle = "#ffca45";
  ctx.fill();

  ctx.fillStyle = "#29434b";
  ctx.font = "bold 22px Nunito, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(number), x, y + 1);
}

function drawGuide(ctx: CanvasRenderingContext2D) {
  ctx.save();

  ctx.setLineDash([]);

  [120, 255, 400].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(45, y);
    ctx.lineTo(855, y);
    ctx.strokeStyle = "#e7e9e3";
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  letterAPaths.forEach((path) => {
    ctx.beginPath();
    ctx.moveTo(...path.start);
    ctx.lineTo(...path.end);

    ctx.strokeStyle = "#e4e7dd";
    ctx.lineWidth = 24;
    ctx.lineCap = "round";
    ctx.setLineDash([2, 13]);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(...path.start);
    ctx.lineTo(...path.end);

    ctx.strokeStyle = "#aab8aa";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 10]);
    ctx.stroke();
  });

  ctx.setLineDash([]);

  drawNumberMarker(ctx, 330, 375, 1);
  drawNumberMarker(ctx, 450, 90, 2);
  drawNumberMarker(ctx, 375, 255, 3);

  ctx.restore();
}

function renderCanvas(
  canvas: HTMLCanvasElement | null,
  strokes: DrawingPoint[][],
  showDemo: boolean,
) {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawGuide(ctx);

  if (showDemo) {
    letterAPaths.forEach((path) => {
      drawStroke(ctx, getStrokePoints(path), "#ef7867");
    });
  }

  strokes.forEach((stroke) => {
    drawStroke(ctx, stroke);
  });
}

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

function calculateDistance(
  point: DrawingPoint,
  lineStart: Coordinate,
  lineEnd: Coordinate,
): number {
  const [x, y] = point;
  const [x1, y1] = lineStart;
  const [x2, y2] = lineEnd;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSquared = dx * dx + dy * dy;

  if (lengthSquared === 0) {
    return Math.hypot(x - x1, y - y1);
  }

  const projection = Math.max(
    0,
    Math.min(
      1,
      ((x - x1) * dx + (y - y1) * dy) / lengthSquared,
    ),
  );

  const nearestX = x1 + projection * dx;
  const nearestY = y1 + projection * dy;

  return Math.hypot(x - nearestX, y - nearestY);
}

function validateDrawing(strokes: DrawingPoint[][]): boolean {
  const drawnPoints = strokes.flat();

  if (drawnPoints.length < 10) return false;

  const tolerance = 32;
  const requiredCoverage = 0.55;

  return letterAPaths.every((path) => {
    let coveredSamples = 0;
    const totalSamples = 35;

    for (let i = 0; i < totalSamples; i += 1) {
      const progress = i / (totalSamples - 1);

      const sample: Coordinate = [
        path.start[0] + (path.end[0] - path.start[0]) * progress,
        path.start[1] + (path.end[1] - path.start[1]) * progress,
      ];

      const isCovered = drawnPoints.some(
        (point) =>
          calculateDistance(point, path.start, path.end) <= tolerance &&
          Math.hypot(
            point[0] - sample[0],
            point[1] - sample[1],
          ) <= tolerance,
      );

      if (isCovered) coveredSamples += 1;
    }

    return coveredSamples / totalSamples >= requiredCoverage;
  });
}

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
    renderCanvas(canvasRef.current, strokesRef.current, showDemo);
  }, [showDemo]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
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

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (!isDrawingRef.current) return;

    event.preventDefault();

    const canvas = canvasRef.current;
    const currentStroke = strokesRef.current[strokesRef.current.length - 1];

    if (!canvas || !currentStroke) return;

    currentStroke.push(getCanvasPoint(event, canvas));
    redraw();
  }

  function handlePointerEnd() {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;
    setIsDrawing(false);

    const success = validateDrawing(strokesRef.current);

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