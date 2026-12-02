
import { useCallback, useEffect, useRef, useState } from "react";
import { getStroke } from "perfect-freehand";
import { RotateCcw, Pencil } from "lucide-react";

import "./letter-drawing.css";

// Altera este caminho quando colocares a imagem do Piu.
const PIU_IMAGE = "/images/mascots/piu.png";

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

function getStrokePoints(path) {
  const points = [];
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

function drawStroke(ctx, points, color = "#29434b") {
  if (!points.length) return;

  const outline = getStroke(points, FREEHAND_OPTIONS);

  if (!outline.length) return;

  ctx.beginPath();
  ctx.moveTo(outline[0][0], outline[0][1]);

  for (let i = 1; i < outline.length; i += 1) {
    ctx.lineTo(outline[i][0], outline[i][1]);
  }

  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawNumberMarker(ctx, x, y, number) {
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

function drawGuide(ctx) {
  ctx.save();

  // Linhas horizontais de orientação.
  ctx.setLineDash([]);

  [120, 255, 400].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(45, y);
    ctx.lineTo(855, y);
    ctx.strokeStyle = "#e7e9e3";
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  // Percursos pontilhados da letra A.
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

  // Números que indicam a sequência do percurso.
  drawNumberMarker(ctx, 330, 375, 1);
  drawNumberMarker(ctx, 450, 90, 2);
  drawNumberMarker(ctx, 375, 255, 3);

  ctx.restore();
}

function renderCanvas(canvas, strokes, showDemo) {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawGuide(ctx);

  // Demonstração visual do percurso completo.
  if (showDemo) {
    letterAPaths.forEach((path) => {
      drawStroke(ctx, getStrokePoints(path), "#ef7867");
    });
  }

  // Desenho realizado pela criança.
  strokes.forEach((stroke) => {
    drawStroke(ctx, stroke);
  });
}

function getCanvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();

  return [
    ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    event.pressure || 0.5,
  ];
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
    Math.min(
      1,
      ((x - x1) * dx + (y - y1) * dy) / lengthSquared
    )
  );

  const nearestX = x1 + projection * dx;
  const nearestY = y1 + projection * dy;

  return Math.hypot(x - nearestX, y - nearestY);
}

function validateDrawing(strokes) {
  const drawnPoints = strokes.flat();

  if (drawnPoints.length < 10) return false;

  const tolerance = 32;
  const requiredCoverage = 0.55;

  return letterAPaths.every((path) => {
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
          calculateDistance(point, path.start, path.end) <= tolerance &&
          Math.hypot(point[0] - sample[0], point[1] - sample[1]) <=
            tolerance
      );

      if (isCovered) coveredSamples += 1;
    }

    return coveredSamples / totalSamples >= requiredCoverage;
  });
}

export default function LetterDrawing({ onComplete }) {
  const canvasRef = useRef(null);
  const strokesRef = useRef([]);
  const isDrawingRef = useRef(false);
  const completedRef = useRef(false);

  const [showDemo, setShowDemo] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const redraw = useCallback(() => {
    renderCanvas(canvasRef.current, strokesRef.current, showDemo);
  }, [showDemo]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  function handlePointerDown(event) {
    if (completedRef.current) return;

    event.preventDefault();

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.setPointerCapture(event.pointerId);
    isDrawingRef.current = true;

    strokesRef.current.push([
      getCanvasPoint(event, canvas),
    ]);

    setHasDrawing(true);
    redraw();
  }

  function handlePointerMove(event) {
    if (!isDrawingRef.current) return;

    event.preventDefault();

    const canvas = canvasRef.current;
    const currentStroke = strokesRef.current.at(-1);

    if (!canvas || !currentStroke) return;

    currentStroke.push(getCanvasPoint(event, canvas));
    redraw();
  }

  function handlePointerEnd() {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;

    const success = validateDrawing(strokesRef.current);

    if (success && !completedRef.current) {
      completedRef.current = true;
      setIsComplete(true);
      onComplete?.();
    }
  }

  function handleClear() {
    strokesRef.current = [];
    isDrawingRef.current = false;
    completedRef.current = false;

    setHasDrawing(false);
    setIsComplete(false);

    redraw();
  }

  function handleShowDemo() {
    setShowDemo((previous) => !previous);
  }

  return (
    <section className="letter-drawing">
      <header className="letter-drawing-heading">
        <h2>Vamos desenhar o A!</h2>
        <p>Começa no ponto 1 e segue o caminho.</p>
      </header>

      <div className="letter-drawing-layout">
        <div className="letter-drawing-main">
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

          <div className="letter-drawing-actions">
            <button
              type="button"
              className="letter-drawing-clear"
              onClick={handleClear}
            >
              <RotateCcw size={17} />
              Recomeçar
            </button>

            <button
              type="button"
              className={`letter-drawing-demo ${
                showDemo ? "is-active" : ""
              }`}
              onClick={handleShowDemo}
              aria-pressed={showDemo}
            >
              <Pencil size={17} />
              {showDemo ? "Esconder exemplo" : "Ver como se faz"}
            </button>
          </div>
        </div>

        <aside className="letter-drawing-encouragement">
          <div className="letter-drawing-mascot">
            <span className="letter-drawing-big-letter">A</span>

            <img
              src={PIU_IMAGE}
              alt="Piu, a mascote do Alfabeto Vivo"
            />
          </div>

          <div className="letter-drawing-message">
            <h3>
              {isComplete
                ? "Muito bem! Conseguiste!"
                : "Devagarinho também se chega lá."}
            </h3>

            <p>
              {isComplete
                ? "A letra A está completa. Excelente trabalho!"
                : "Não precisa de ficar perfeito. O importante é experimentar!"}
            </p>
          </div>
        </aside>
      </div>

      <div className="letter-drawing-hint">
        <span></span>
        {isComplete
          ? "Conseguiste completar o percurso da letra A!"
          : "Arrasta sobre a letra para experimentar o traçado."}
      </div>
    </section>
  );
}
