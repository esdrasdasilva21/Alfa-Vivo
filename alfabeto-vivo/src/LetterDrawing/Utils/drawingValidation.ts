
import type {
  Coordinate,
  DrawingPoint,
  LetterPath,
} from "../types/drawing.types";

export const DEFAULT_TOLERANCE = 24;
export const DEFAULT_REQUIRED_COVERAGE = 0.7;
export const DEFAULT_TOTAL_SAMPLES = 45;
export const MIN_POINTS_PER_STROKE = 3;
export const DEFAULT_REQUIRED_DIRECTION = 0.75;

const ALLOWED_BACKTRACK = 2;

export interface ValidationOptions {
  tolerance?: number;
  requiredCoverage?: number;
  totalSamples?: number;
  requiredDirection?: number;
}

export type PathValidationStatus =
  | "pending"
  | "correct"
  | "incorrect-direction"
  | "out-of-order";

export interface PathValidationResult {
  status: PathValidationStatus;
  coverage: number;
  direction: number;
  strokeIndex: number | null;
}

export interface ValidationResult {
  valid: boolean;
  coveragePerPath: Record<string, number>;
  directionPerPath: Record<string, number>;
  pathResults: Record<string, PathValidationResult>;
  coveredPaths: string[];
  missedPaths: string[];
  incorrectDirectionPaths: string[];
  sequenceCorrect: boolean;
  outOfOrderPaths: string[];
}

function getPathPoint(
  path: LetterPath,
  progress: number,
): Coordinate {
  const [x, y] = path.start;
  const [endX, endY] = path.end;

  if (path.type === "quadratic" && path.controlPoint) {
    const control = path.controlPoint;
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

  if (
    path.type === "cubic" &&
    path.controlPoint &&
    path.controlPoint2
  ) {
    const control1 = path.controlPoint;
    const control2 = path.controlPoint2;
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

function getPathSamples(
  path: LetterPath,
  totalSamples: number,
): Coordinate[] {
  return Array.from({ length: totalSamples }, (_, index) => {
    const progress = index / (totalSamples - 1);
    return getPathPoint(path, progress);
  });
}

function calculateCoverage(
  samples: Coordinate[],
  stroke: DrawingPoint[],
  tolerance: number,
): number {
  let coveredSamples = 0;

  for (const sample of samples) {
    const isCovered = stroke.some((point) =>
      calculateDistance(
        [point[0], point[1]],
        sample,
      ) <= tolerance,
    );

    if (isCovered) {
      coveredSamples += 1;
    }
  }

  return coveredSamples / samples.length;
}

function calculateDirection(
  samples: Coordinate[],
  stroke: DrawingPoint[],
  tolerance: number,
): number {
  const matchedIndices: number[] = [];

  for (const point of stroke) {
    let nearestIndex = -1;
    let nearestDistance = Infinity;

    samples.forEach((sample, index) => {
      const distance = calculateDistance(
        [point[0], point[1]],
        sample,
      );

      if (
        distance <= tolerance &&
        distance < nearestDistance
      ) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    if (nearestIndex !== -1) {
      matchedIndices.push(nearestIndex);
    }
  }

  if (matchedIndices.length < 2) {
    return 0;
  }

  let correctTransitions = 0;

  for (let i = 1; i < matchedIndices.length; i += 1) {
    const difference =
      matchedIndices[i] - matchedIndices[i - 1];

    if (difference >= -ALLOWED_BACKTRACK) {
      correctTransitions += 1;
    }
  }

  return correctTransitions / (matchedIndices.length - 1);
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
    requiredDirection = DEFAULT_REQUIRED_DIRECTION,
  } = options;

  const coveragePerPath: Record<string, number> = {};
  const directionPerPath: Record<string, number> = {};
  const pathResults: Record<string, PathValidationResult> = {};

  const coveredPaths: string[] = [];
  const missedPaths: string[] = [];
  const incorrectDirectionPaths: string[] = [];
  const outOfOrderPaths: string[] = [];

  const matchedStrokeIndices: number[] = [];

  if (paths.length === 0 || totalSamples < 2) {
    return {
      valid: false,
      coveragePerPath,
      directionPerPath,
      pathResults,
      coveredPaths,
      missedPaths,
      incorrectDirectionPaths,
      sequenceCorrect: false,
      outOfOrderPaths,
    };
  }

  const usedStrokes = new Set<number>();

  // Associa cada percurso ao melhor traço disponível.
  for (const path of paths) {
    const samples = getPathSamples(path, totalSamples);

    let bestCoverage = 0;
    let bestDirection = 0;
    let bestStrokeIndex = -1;

    for (let i = 0; i < strokes.length; i += 1) {
      if (
        usedStrokes.has(i) ||
        strokes[i].length < MIN_POINTS_PER_STROKE
      ) {
        continue;
      }

      const coverage = calculateCoverage(
        samples,
        strokes[i],
        tolerance,
      );

      const direction = calculateDirection(
        samples,
        strokes[i],
        tolerance,
      );

      if (
        coverage > bestCoverage ||
        (
          coverage === bestCoverage &&
          direction > bestDirection
        )
      ) {
        bestCoverage = coverage;
        bestDirection = direction;
        bestStrokeIndex = i;
      }
    }

    if (bestStrokeIndex !== -1) {
      usedStrokes.add(bestStrokeIndex);
    }

    matchedStrokeIndices.push(bestStrokeIndex);

    coveragePerPath[path.name] = bestCoverage;
    directionPerPath[path.name] = bestDirection;

    if (bestCoverage >= requiredCoverage) {
      coveredPaths.push(path.name);
    } else {
      missedPaths.push(path.name);
    }

    if (
      bestCoverage >= requiredCoverage &&
      bestDirection < requiredDirection
    ) {
      incorrectDirectionPaths.push(path.name);
    }
  }

  // Identifica todas as inversões na ordem dos percursos.
  const outOfOrderSet = new Set<string>();

  for (let i = 0; i < matchedStrokeIndices.length; i += 1) {
    const currentStrokeIndex = matchedStrokeIndices[i];

    if (currentStrokeIndex === -1) continue;

    for (
      let j = i + 1;
      j < matchedStrokeIndices.length;
      j += 1
    ) {
      const nextStrokeIndex = matchedStrokeIndices[j];

      if (
        nextStrokeIndex !== -1 &&
        currentStrokeIndex > nextStrokeIndex
      ) {
        outOfOrderSet.add(paths[i].name);
        outOfOrderSet.add(paths[j].name);
      }
    }
  }

  outOfOrderPaths.push(...outOfOrderSet);

  const sequenceCorrect = outOfOrderPaths.length === 0;

  // Determina o estado individual de cada percurso.
  for (let i = 0; i < paths.length; i += 1) {
    const pathName = paths[i].name;
    const coverage = coveragePerPath[pathName];
    const direction = directionPerPath[pathName];
    const strokeIndex = matchedStrokeIndices[i];

    let status: PathValidationStatus = "pending";

    if (coverage >= requiredCoverage) {
      if (direction < requiredDirection) {
        status = "incorrect-direction";
      } else if (outOfOrderSet.has(pathName)) {
        status = "out-of-order";
      } else {
        status = "correct";
      }
    }

    pathResults[pathName] = {
      status,
      coverage,
      direction,
      strokeIndex: strokeIndex === -1 ? null : strokeIndex,
    };
  }

  return {
    valid:
      missedPaths.length === 0 &&
      incorrectDirectionPaths.length === 0 &&
      sequenceCorrect,
    coveragePerPath,
    directionPerPath,
    pathResults,
    coveredPaths,
    missedPaths,
    incorrectDirectionPaths,
    sequenceCorrect,
    outOfOrderPaths,
  };
}
