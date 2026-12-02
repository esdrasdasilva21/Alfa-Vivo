import { useCallback, useEffect, useRef, useState } from "react";
import { getStroke } from "perfect-freehand";
import { RotateCcw, Check, Pencil } from "lucide-react";

import "./letter-drawing.css";

const CANVAS_WIDTH = 900;
const CANVAS_HEIGHT = 460;

const letterAPaths = [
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

function drawGuide(ctx) {
  ctx.save();

  // Desenhar os percursos pontilhados da letra A.
  letterAPaths.forEach((path) => {
    ctx.beginPath();
    ctx.moveTo(...path.start);
    ctx.lineTo(...path.end);

    ctx.strokeStyle = "#9bb6ad";
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.setLineDash([3, 17]);
    ctx.stroke();

    // Ponto de início.
    ctx.beginPath();
    ctx.arc(path.start[0], path.start[1], 10, 0, Math.PI * 2);
    ctx.fillStyle = "#ffca45";
    ctx.fill();
  });

  // Pequena indicação visual do topo da letra.
  ctx.beginPath();
  ctx.arc(450, 90, 9, 0, Math.PI * 2);
  ctx.fillStyle = "#ef7867";
  ctx.fill();

  ctx.restore();
}

function drawStroke(ctx, points) {
  if (points.length === 0) return;

  const outline = getStroke(points, FREEHAND_OPTIONS);

  if (outline.length === 0) return;

  ctx.beginPath();
  ctx.moveTo(outline[0][0], outline[0][1]);

  for (let i = 1; i < outline.length; i += 1) {
    ctx.lineTo(outline[i][0], outline[i][1]);
  }

  ctx.closePath();
  ctx.fillStyle = "#29434b";
  ctx.fill();
}

function getCanvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();

  return [
    ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    event.pressure || 0.5,
  ];
}

function renderCanvas(canvas, strokes) {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawGuide(ctx);

  strokes.forEach((stroke) => {
    drawStroke(ctx, stroke);
  });
}

function calculateDistance(point, lineStart, lineEnd) {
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
    Math.min(1, ((x - x1) * dx + (y - y1) * dy) / lengthSquared)
  );

  const nearestX = x1 + projection * dx;
  const nearestY = y1 + projection * dy;

  return Math.hypot(x - nearestX, y - nearestY);
}

function validateDrawing(strokes) {
  const drawnPoints = strokes.flat();

  if (drawnPoints.length < 10) {
    return {
      success: false,
      segments: [false, false, false],
    };
  }

  const tolerance = 32;
  const requiredCoverage = 0.55;

  const segments = letterAPaths.map((path) => {
    let coveredSamples = 0;
    const totalSamples = 35;

    for (let i = 0; i < totalSamples; i += 1) {
      const progress = i / (totalSamples - 1);

      const sample = [
        path.start[0] + (path.end[0] - path.start[0]) * progress,
        path.start[1] + (path.end[1] - path.start[1]) * progress,
      ];

      const isCovered = drawnPoints.some(
        (point) =>
          Math.hypot(point[0] - sample[0], point[1] - sample[1]) <=
          tolerance
      );

      if (isCovered) {
        coveredSamples += 1;
      }
    }

    return coveredSamples / totalSamples >= requiredCoverage;
  });

  return {
    success: segments.every(Boolean),
    segments,
  };
}

export default function LetterDrawing({ onComplete }) {
  const canvasRef = useRef(null);
  const strokesRef = useRef([]);
  const isDrawingRef = useRef(false);

  const [hasDrawing, setHasDrawing] = useState(false);
  const [result, setResult] = useState(null);
  const [isComplete, setIsComplete] = useState(false);

  const redraw = useCallback(() => {
    renderCanvas(canvasRef.current, strokesRef.current);
  }, []);

  useEffect(() => {
    redraw();
  }, [redraw]);

  function handlePointerDown(event) {
    if (isComplete) return;

    event.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.setPointerCapture(event.pointerId);

    isDrawingRef.current = true;

    const point = getCanvasPoint(event, canvas);

    strokesRef.current.push([point]);

    setHasDrawing(true);
    setResult(null);

    redraw();
  }

  function handlePointerMove(event) {
    if (!isDrawingRef.current) return;

    event.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const currentStroke = strokesRef.current.at(-1);

    if (currentStroke) {
      currentStroke.push(getCanvasPoint(event, canvas));
      redraw();
    }
  }

  function handlePointerUp() {
    isDrawingRef.current = false;
  }

  function handleClear() {
    strokesRef.current = [];
    isDrawingRef.current = false;

    setHasDrawing(false);
    setResult(null);
    setIsComplete(false);

    redraw();
  }

  function handleValidate() {
    const validation = validateDrawing(strokesRef.current);

    setResult(validation);

    if (validation.success) {
      setIsComplete(true);
      onComplete?.();
    }
  }

  return (
    <section className="letter-drawing">
      <div className="letter-drawing-heading">
        <div className="letter-drawing-icon">
          <Pencil size={22} />
        </div>

        <div>
          <h2>Vamos desenhar a letra A!</h2>
          <p>
            Segue os pontinhos e desenha a letra com cuidado.
          </p>
        </div>
      </div>

      <div className="letter-drawing-board">
        <div className="letter-drawing-canvas-wrapper">
          <canvas
            ref={canvasRef}
            className="letter-drawing-canvas"
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />
        </div>

        <div className="letter-drawing-hint">
          <span className="letter-drawing-hint-dot" />
          Começa nos pontos amarelos e acompanha o caminho.
        </div>
      </div>

      {result && (
        <div
          className={`letter-drawing-feedback ${
            result.success ? "success" : "retry"
          }`}
          role="status"
          aria-live="polite"
        >
          {result.success ? (
            <>
              <Check size={20} />
              <span>Excelente! Conseguiste desenhar a letra A!</span>
            </>
          ) : (
            <span>
              Muito bem por tentares! Continua a seguir os pontinhos
              para completares a letra.
            </span>
          )}
        </div>
      )}

      {result && !result.success && (
        <div className="letter-drawing-progress">
          {result.segments.map((completed, index) => (
            <span
              key={letterAPaths[index].name}
              className={completed ? "completed" : ""}
            >
              {completed ? "✓" : "○"} {letterAPaths[index].name}
            </span>
          ))}
        </div>
      )}

      <div className="letter-drawing-actions">
        <button
          type="button"
          className="letter-drawing-clear"
          onClick={handleClear}
        >
          <RotateCcw size={18} />
          Recomeçar
        </button>

        <button
          type="button"
          className="letter-drawing-check"
          onClick={handleValidate}
          disabled={!hasDrawing || isComplete}
        >
          <Check size={18} />
          Verificar percurso
        </button>
      </div>
    </section>
  );
}