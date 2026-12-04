
import type {
  Coordinate,
  DrawingPoint,
  LetterPath,
} from "../types/drawing.types";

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
      ((x - x1) * dx + (y - y1) * dy) /
        lengthSquared,
    ),
  );

  const nearestX = x1 + projection * dx;
  const nearestY = y1 + projection * dy;

  return Math.hypot(
    x - nearestX,
    y - nearestY,
  );
}

export function validateDrawing(
  strokes: DrawingPoint[][],
  paths: LetterPath[],
): boolean {
  const drawnPoints = strokes.flat();

  if (drawnPoints.length < 10 || paths.length === 0) {
    return false;
  }

  const tolerance = 32;
  const requiredCoverage = 0.55;

  return paths.every((path) => {
    let coveredSamples = 0;
    const totalSamples = 35;

    for (let i = 0; i < totalSamples; i += 1) {
      const progress = i / (totalSamples - 1);

      const sample: Coordinate = [
        path.start[0] +
          (path.end[0] - path.start[0]) * progress,

        path.start[1] +
          (path.end[1] - path.start[1]) * progress,
      ];

      const isCovered = drawnPoints.some(
        (point) =>
          calculateDistance(
            point,
            path.start,
            path.end,
          ) <= tolerance &&
          Math.hypot(
            point[0] - sample[0],
            point[1] - sample[1],
          ) <= tolerance,
      );

      if (isCovered) {
        coveredSamples += 1;
      }
    }

    return (
      coveredSamples / totalSamples >= requiredCoverage
    );
  });
}
