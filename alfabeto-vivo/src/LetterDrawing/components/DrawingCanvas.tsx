
import type {
  ReactNode,
  RefObject,
  PointerEvent as ReactPointerEvent,
} from "react";

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
} from "../Utils/canvasRenderer";

type DrawingCanvasProps = {
  letter: string;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  onPointerDown: (
    event: ReactPointerEvent<HTMLCanvasElement>,
  ) => void;
  onPointerMove: (
    event: ReactPointerEvent<HTMLCanvasElement>,
  ) => void;
  onPointerUp: () => void;
  onPointerCancel: () => void;
  children?: ReactNode;
};

export default function DrawingCanvas({
  letter,
  canvasRef,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  children,
}: DrawingCanvasProps) {
  return (
    <div className="letter-drawing-board">
      <canvas
        ref={canvasRef}
        className="letter-drawing-canvas"
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        aria-label={`Área para desenhar a letra ${letter}, seguindo os percursos numerados`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      />

      {children}
    </div>
  );
}
