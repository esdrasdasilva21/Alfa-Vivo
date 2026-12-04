
import type {
  Coordinate,
  DrawingPoint,
  LetterPath,
} from "../types/drawing.types";

/**
 * Calcula a posição de um ponto ao longo do percurso.
 * Utiliza a mesma geometria do canvasRenderer.
 */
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
      inverse ** 2 * x +
        2 * inverse * progress * control[0] +
        progress ** 2 * endX,

      inverse ** 2 * y +
        2 * inverse * progress * control[1] +
        progress ** 2 * endY,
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

/**
 * Calcula a distância entre dois pontos.
 */
function calculateDistance(
  pointA: Coordinate,
  pointB: Coordinate,
): number {
  return Math.hypot(
    pointA[0] - pointB[0],
    pointA[1] - pointB[1],
  );
}

/**
 * Verifica se um ponto desenhado está suficientemente
 * próximo de uma amostra do percurso esperado.
 */
function isPointCovered(
  sample: Coordinate,
  drawnPoints: DrawingPoint[],
  tolerance: number,
): boolean {
  return drawnPoints.some((point) => {
    return (
      calculateDistance(point, sample) <= tolerance
    );
  });
}

/**
 * Valida se a criança acompanhou os percursos da letra.
 */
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
  const totalSamples = 45;

  return paths.every((path) => {
    let coveredSamples = 0;

    for (let i = 0; i < totalSamples; i += 1) {
      const progress = i / (totalSamples - 1);

      const sample = getPathPoint(path, progress);

      const isCovered = isPointCovered(
        sample,
        drawnPoints,
        tolerance,
      );

      if (isCovered) {
        coveredSamples += 1;
      }
    }

    const coverage = coveredSamples / totalSamples;

    return coverage >= requiredCoverage;
  });
}
