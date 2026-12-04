
import { motion } from "motion/react";
import { RotateCcw, Pencil } from "lucide-react";

type DrawingActionsProps = {
  onClear: () => void;
  onToggleDemo: () => void;
  showDemo: boolean;
  shouldReduceMotion: boolean;
};

export default function DrawingActions({
  onClear,
  onToggleDemo,
  showDemo,
  shouldReduceMotion,
}: DrawingActionsProps) {
  const buttonTap = shouldReduceMotion
    ? undefined
    : { scale: 0.96 };

  return (
    <motion.div
      className="letter-drawing-actions"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : 0.2,
      }}
    >
      <motion.button
        type="button"
        className="letter-drawing-clear"
        onClick={onClear}
        whileTap={buttonTap}
      >
        <RotateCcw size={17} aria-hidden="true" />
        Recomeçar
      </motion.button>

      <motion.button
        type="button"
        className={`letter-drawing-demo ${
          showDemo ? "is-active" : ""
        }`}
        onClick={onToggleDemo}
        aria-pressed={showDemo}
        whileTap={buttonTap}
      >
        <Pencil size={17} aria-hidden="true" />
        {showDemo ? "Esconder exemplo" : "Ver como se faz"}
      </motion.button>
    </motion.div>
  );
}
