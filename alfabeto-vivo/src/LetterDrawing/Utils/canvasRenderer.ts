
import { getStroke } from "perfect-freehand";

import type {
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
  ctx.fillStyle = "#ffca45";
  ctx.fill();

  ctx.fillStyle = "#29434b";
  ctx.font = "bold 22px Nunito, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(number), x, y + 1);
}

function drawGuide(
  ctx: CanvasRenderingContext2D,
  paths: LetterPath[],
): void {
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

  paths.forEach((path) => {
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
      drawStroke(ctx, getStrokePoints(path), "#ef7867");
    });
  }

  strokes.forEach((stroke) => {
    drawStroke(ctx, stroke);
  });
}
