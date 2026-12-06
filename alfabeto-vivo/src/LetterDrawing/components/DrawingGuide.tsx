
import { useId } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import type {
  Coordinate,
  LetterPath,
} from "../types/drawing.types";

import type {
  PathValidationResult,
  PathValidationStatus,
} from "../Utils/drawingValidation";

type DrawingGuideProps = {
  paths: LetterPath[];
  completedPaths?: string[];
  pathResults?: Record<string, PathValidationResult>;
  activePathIndex?: number | null;
  visible?: boolean;
};

const GUIDE_COLORS: Record<PathValidationStatus | "active", string> = {
  pending: "#ef7867",
  active: "#ffca45",
  correct: "#b9ddc5",
  "incorrect-direction": "#d9c9f2",
  "out-of-order": "#c7e8f5",
};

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

export default function DrawingGuide({
  paths,
  completedPaths = [],
  pathResults,
  activePathIndex = null,
  visible = true,
}: DrawingGuideProps) {
  const generatedId = useId();
  const prefersReducedMotion = useReducedMotion();

  const shouldReduceMotion = prefersReducedMotion ?? false;

  const markerPrefix = `drawing-arrow-${generatedId.replace(/:/g, "")}`;

  if (!visible || paths.length === 0) {
    return null;
  }

  const markers = Object.entries(GUIDE_COLORS).map(
    ([status, color]) => ({
      id: `${markerPrefix}-${status}`,
      color,
    }),
  );

  return (
    <svg
      className="drawing-guide-overlay"
      viewBox="0 0 900 460"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {markers.map((marker) => (
          <marker
            key={marker.id}
            id={marker.id}
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path
              d="M0,0 L6,3 L0,6"
              fill="none"
              stroke={marker.color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        ))}
      </defs>

      {paths.map((path, index) => {
        const start = getPathPoint(path, 0.52);
        const end = getPathPoint(path, 0.72);

        const validation = pathResults?.[path.name];

        const isActive = activePathIndex === index;

        const status: PathValidationStatus | "active" =
          isActive
            ? "active"
            : validation?.status ??
              (completedPaths.includes(path.name)
                ? "correct"
                : "pending");

        const color = GUIDE_COLORS[status];

        const animation =
          isActive && !shouldReduceMotion
            ? {
                opacity: [0.65, 1, 0.65],
                strokeWidth: [5, 7, 5],
              }
            : {
                opacity: status === "correct" ? 0.7 : 0.95,
                strokeWidth: 5,
              };

        const transition = shouldReduceMotion
          ? { duration: 0 }
          : isActive
            ? {
                opacity: {
                  duration: 1.3,
                  repeat: Infinity,
                  ease: "easeInOut" as const,
                },
                strokeWidth: {
                  duration: 1.3,
                  repeat: Infinity,
                  ease: "easeInOut" as const,
                },
                stroke: {
                  duration: 0.3,
                  ease: "easeOut" as const,
                },
              }
            : {
                duration: 0.35,
                ease: "easeOut" as const,
              };

        return (
          <motion.line
         key={`${path.name}-${index}`}
         className={`drawing-guide-arrow drawing-guide-arrow-${status}`}
            x1={start[0]}
            y1={start[1]}
            x2={end[0]}
            y2={end[1]}
            stroke={color}
            strokeLinecap="round"
            markerEnd={`url(#${markerPrefix}-${status})`}
            initial={false}
            animate={{
              stroke: color,
              ...animation,
            }}
            transition={transition}
          />
        );
      })}
    </svg>
  );
}
