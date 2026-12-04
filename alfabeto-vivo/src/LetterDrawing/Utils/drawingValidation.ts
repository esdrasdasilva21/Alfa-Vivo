import type {
  Coordinate,
  DrawingPoint,
  LetterPath,
} from "../types/drawing.types";

export const DEFAULT_TOLERANCE = 24;
export const DEFAULT_REQUIRED_COVERAGE = 0.7;
export const DEFAULT_TOTAL_SAMPLES = 45;
export const MIN_POINTS_PER_STROKE = 3;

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

function calculateDistance(
  pointA: Coordinate,
  pointB: Coordinate,
): number {
  return Math.hypot(
    pointA[0] - pointB[0],
    pointA[1] - pointB[1],
  );
}

function isPointCovered(
  sample: Coordinate,
  drawnPoints: DrawingPoint[],
  tolerance: number,
): boolean {
  return drawnPoints.some((point) => {
    return (
      calculateDistance([point[0], point[1]], sample) <= tolerance
    );
  });
}

export interface ValidationOptions {
  tolerance?: number;
  requiredCoverage?: number;
  totalSamples?: number;
}

export interface ValidationResult {
  valid: boolean;
  coveragePerPath: Record<string, number>;
  coveredPaths: string[];
  missedPaths: string[];
}

export function validateDrawing(
  strokes: DrawingPoint[][],
  paths: LetterPath[],
  options: ValidationOptions = {},
): ValidationResult {
  const {
    tolerance = DEFAULT_TOLERANCE,
    requiredCoverage = DEFAULT_REQUIRED_COVERAGE,
    totalSamples = DEFAULT_TOTAL_SAMPLES,
  } = options;

  const coveragePerPath: Record<string, number> = {};
  const coveredPaths: string[] = [];
  const missedPaths: string[] = [];

  if (paths.length === 0 || strokes.length === 0) {
    return {
      valid: false,
      coveragePerPath,
      coveredPaths,
      missedPaths: paths.map((path) => path.name),
    };
  }

  for (const path of paths) {
    let bestCoverage = 0;

    for (const stroke of strokes) {
      if (stroke.length < MIN_POINTS_PER_STROKE) {
        continue;
      }

      let coveredSamples = 0;

      for (let i = 0; i < totalSamples; i += 1) {
        const progress = i / (totalSamples - 1);
        const sample = getPathPoint(path, progress);

        if (isPointCovered(sample, stroke, tolerance)) {
          coveredSamples += 1;
        }
      }

      const coverage = coveredSamples / totalSamples;

      if (coverage > bestCoverage) {
        bestCoverage = coverage;
      }
    }

    coveragePerPath[path.name] = bestCoverage;

    if (bestCoverage >= requiredCoverage) {
      coveredPaths.push(path.name);
    } else {
      missedPaths.push(path.name);
    }
  }

  return {
    valid: missedPaths.length === 0,
    coveragePerPath,
    coveredPaths,
    missedPaths,
  };
}
