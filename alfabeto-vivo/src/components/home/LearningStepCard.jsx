import { motion } from "motion/react";

export default function LearningStepCard({
  number,
  title,
  description,
  color,
  variants,
}) {
  return (
    <motion.article
      className={`learning-step-card learning-step-card--${color}`}
      variants={variants}
      whileHover={{
        y: -4,
        boxShadow: "0 8px 18px rgba(41, 67, 75, 0.09)",
      }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
    >
      <span className="learning-step-number">
        {number}
      </span>

      <div className="learning-step-content">
        <h3 className="learning-step-title">
          {title}
        </h3>

        <p className="learning-step-description">
          {description}
        </p>
      </div>
    </motion.article>
  );
}