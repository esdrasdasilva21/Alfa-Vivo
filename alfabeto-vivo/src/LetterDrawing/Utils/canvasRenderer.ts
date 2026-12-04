
import { getStroke } from "perfect-freehand";

import type {
  Coordinate,
  DrawingPoint,
  LetterPath,
} from "../types/drawing.types";

export const CANVAS_WIDTH = 900;
export const CANVAS_HEIGHT = 460;

const FREEHAND_OPTIONS = {
  size: 17,
  thinning: 0.5,
  smoothing: 0.5,
  streamline: 0.5,
  simulatePressure: true,
};

const GUIDE_COLOR = "#e4e7dd";
const GUIDE_LINE_COLOR = "#aab8aa";
const NUMBER_COLOR = "#ffca45";
const TEXT_COLOR = "#29434b";
const DEMO_COLOR = "#ef7867";

function getPathPoint(
  path: LetterPath,
  progress: number,
): Coordinate {
  const [x, y] = path.start;
  const [endX, endY] = path.end;

  if (path.type === "quadratic") {
    const control = path.controlPoint;

    if (!control) {
      return [
        x + (endX - x) * progress,
        y + (endY - y) * progress,
      ];
    }

    const inverse = 1 - progress;

    return [
      inverse * inverse * x +
        2 * inverse * progress * control[0] +
        progress * progress * endX,

      inverse * inverse * y +
        2 * inverse * progress * control[1] +
        progress * progress * endY,
    ];
  }

  if (path.type === "cubic") {
    const control1 = path.controlPoint;
    const control2 = path.controlPoint2;

    if (!control1 || !control2) {
      return [
        x + (endX - x) * progress,
        y + (endY - y) * progress,
      ];
    }

    const inverse = 1 - progress;

    return [
      inverse ** 3 * x +
        3 * inverse ** 2 * progress * control1[0] +
        3 * inverse * progress ** 2 * control2[0] +
        progress ** 3 * endX,

      inverse ** 3 * y +
        3 * inverse ** 2 * progress * control1[1] +
        3 * inverse * progress ** 2 * control2[1] +
        progress ** 3 * endY,
    ];
  }

  return [
    x + (endX - x) * progress,
    y + (endY - y) * progress,
  ];
}

function getStrokePoints(path: LetterPath): DrawingPoint[] {
  const points: DrawingPoint[] = [];
  const total = 60;

  for (let i = 0; i <= total; i += 1) {
    const progress = i / total;
    const [x, y] = getPathPoint(path, progress);

    points.push([x, y, 0.5]);
  }

  return points;
}

function drawStroke(
  ctx: CanvasRenderingContext2D,
  points: DrawingPoint[],
  color = TEXT_COLOR,
): void {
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
): void {
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.fillStyle = NUMBER_COLOR;
  ctx.fill();

  ctx.fillStyle = TEXT_COLOR;
  ctx.font = "bold 22px Nunito, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(number), x, y + 1);
}

function drawHorizontalGuides(
  ctx: CanvasRenderingContext2D,
): void {
  [120, 255, 400].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(45, y);
    ctx.lineTo(855, y);

    ctx.strokeStyle = "#e7e9e3";
    ctx.lineWidth = 3;
    ctx.stroke();
  });
}

function drawPathGuide(
  ctx: CanvasRenderingContext2D,
  path: LetterPath,
): void {
  const points = getStrokePoints(path);

  if (points.length === 0) return;

  ctx.beginPath();

  points.forEach(([x, y], index) => {
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.strokeStyle = GUIDE_COLOR;
  ctx.lineWidth = 24;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.setLineDash([2, 13]);
  ctx.stroke();

  ctx.beginPath();

  points.forEach(([x, y], index) => {
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.strokeStyle = GUIDE_LINE_COLOR;
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 10]);
  ctx.stroke();
}

function drawGuide(
  ctx: CanvasRenderingContext2D,
  paths: LetterPath[],
): void {
  ctx.save();

  ctx.setLineDash([]);

  drawHorizontalGuides(ctx);

  paths.forEach((path, index) => {
    drawPathGuide(ctx, path);

    // O número identifica o ponto inicial de cada percurso.
    drawNumberMarker(
      ctx,
      path.start[0],
      path.start[1],
      index + 1,
    );
  });

  ctx.restore();
}

export function renderCanvas(
  canvas: HTMLCanvasElement | null,
  strokes: DrawingPoint[][],
  showDemo: boolean,
  paths: LetterPath[],
): void {
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawGuide(ctx, paths);

  if (showDemo) {
    paths.forEach((path) => {
      drawStroke(
        ctx,
        getStrokePoints(path),
        DEMO_COLOR,
      );
    });
  }

  strokes.forEach((stroke) => {
    drawStroke(ctx, stroke);
  });
}
