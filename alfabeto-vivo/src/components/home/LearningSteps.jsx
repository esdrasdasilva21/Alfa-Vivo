
import { motion } from "motion/react";
import LearningStepCard from "./LearningStepCard";
import "./learning-steps.css";

const learningSteps = [
  {
    number: "01",
    title: "Descobrir",
    description: "Ouve e conhece as letras.",
    color: "blue",
  },
  {
    number: "02",
    title: "Desenhar",
    description: "Segue os traços com calma.",
    color: "purple",
  },
  {
    number: "03",
    title: "Brincar",
    description: "Aprende com pequenas vitórias.",
    color: "green",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function LearningSteps() {
  return (
    <section className="learning-steps">
      <div className="learning-steps-container">
        <div className="learning-steps-heading">
          <h2 className="learning-steps-title">
            Cada letra, uma nova aventura.
          </h2>
        </div>

        <motion.div
          className="learning-steps-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >
          {learningSteps.map((step) => (
            <LearningStepCard
              key={step.number}
              {...step}
              variants={cardVariants}
            />
          ))}
        </motion.div>

        <div className="learning-steps-footer">
          <p>
            Ao teu ritmo, uma descoberta de cada vez.
          </p>

          <span>
            3–5 anos · Português
          </span>
        </div>
      </div>
    </section>
  );
}
