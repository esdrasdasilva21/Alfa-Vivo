
import type {
  RefObject,
  PointerEvent as ReactPointerEvent,
} from "react";

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
} from "../Utils/canvasRenderer";

type DrawingCanvasProps = {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  onPointerDown: (
    event: ReactPointerEvent<HTMLCanvasElement>,
  ) => void;
  onPointerMove: (
    event: ReactPointerEvent<HTMLCanvasElement>,
  ) => void;
  onPointerUp: () => void;
  onPointerCancel: () => void;
};

export default function DrawingCanvas({
  canvasRef,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}: DrawingCanvasProps) {
  return (
    <div className="letter-drawing-board">
      <canvas
        ref={canvasRef}
        className="letter-drawing-canvas"
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        aria-label="Área para desenhar a letra A seguindo os três percursos numerados"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      />
    </div>
  );
}
