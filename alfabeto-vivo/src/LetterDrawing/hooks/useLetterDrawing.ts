
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  renderCanvas,
} from "../Utils/canvasRenderer";

import {
  validateDrawing,
  type ValidationResult,
} from "../Utils/drawingValidation";

import type {
  DrawingPoint,
  LetterGuide,
} from "../types/drawing.types";

type UseLetterDrawingProps = {
  guide: LetterGuide;
  onComplete?: () => void;
};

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

export function useLetterDrawing({
  guide,
  onComplete,
}: UseLetterDrawingProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<DrawingPoint[][]>([]);
  const isDrawingRef = useRef(false);
  const completedRef = useRef(false);

  const [showDemo, setShowDemo] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasAttempt, setHasAttempt] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const [validationResult, setValidationResult] =
    useState<ValidationResult | null>(null);

  const redraw = useCallback(() => {
    renderCanvas(
      canvasRef.current,
      strokesRef.current,
      showDemo,
      guide.paths,
    );
  }, [showDemo, guide.paths]);

  // Reinicia a atividade quando a letra muda.
  useEffect(() => {
    strokesRef.current = [];
    isDrawingRef.current = false;
    completedRef.current = false;

    setHasDrawing(false);
    setIsDrawing(false);
    setHasAttempt(false);
    setIsComplete(false);
    setShowDemo(false);
    setValidationResult(null);
  }, [guide]);

  // Atualiza o canvas sempre que necessário.
  useEffect(() => {
    redraw();
  }, [redraw]);

  const completedPaths =
    validationResult?.sequenceCorrect
      ? validationResult.coveredPaths.filter(
          (pathName) =>
            !validationResult.incorrectDirectionPaths.includes(
              pathName,
            ),
        )
      : [];

  const activePathIndex =
    isDrawing &&
    strokesRef.current.length <= guide.paths.length
      ? strokesRef.current.length - 1
      : null;

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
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
    },
    [redraw],
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current) return;

      event.preventDefault();

      const canvas = canvasRef.current;

      const currentStroke =
        strokesRef.current[strokesRef.current.length - 1];

      if (!canvas || !currentStroke) return;

      currentStroke.push(getCanvasPoint(event, canvas));

      redraw();
    },
    [redraw],
  );

  const handlePointerEnd = useCallback(() => {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;
    setIsDrawing(false);

    const result = validateDrawing(
      strokesRef.current,
      guide.paths,
    );

    setValidationResult(result);

    if (result.valid && !completedRef.current) {
      completedRef.current = true;

      setIsComplete(true);
      setHasAttempt(false);

      onComplete?.();

      return;
    }

    if (strokesRef.current.length >= guide.paths.length) {
      setHasAttempt(true);
    }
  }, [guide.paths, onComplete]);

  const handlePointerCancel = useCallback(() => {
    if (!isDrawingRef.current) return;

    isDrawingRef.current = false;

    strokesRef.current.pop();

    setIsDrawing(false);
    setHasDrawing(strokesRef.current.length > 0);

    redraw();
  }, [redraw]);

  const handleClear = useCallback(() => {
    strokesRef.current = [];
    isDrawingRef.current = false;
    completedRef.current = false;

    setHasDrawing(false);
    setIsDrawing(false);
    setHasAttempt(false);
    setIsComplete(false);
    setValidationResult(null);

    redraw();
  }, [redraw]);

  const handleShowDemo = useCallback(() => {
    setShowDemo((previous) => !previous);
  }, []);

  return {
    canvasRef,

    showDemo,
    hasDrawing,
    isDrawing,
    hasAttempt,
    isComplete,
    validationResult,

    completedPaths,
    activePathIndex,

    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
    handlePointerCancel,
    handleClear,
    handleShowDemo,
  };
}
