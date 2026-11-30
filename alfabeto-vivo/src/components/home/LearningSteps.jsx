
import { useEffect, useRef, useState } from "react";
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

export default function LearningSteps() {
const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`learning-steps ${
        isVisible ? "learning-steps--visible" : ""
      }`}
      aria-labelledby="learning-steps-title"
    >
      <div className="learning-steps-header">
        <h2
          id="learning-steps-title"
          className="learning-steps-heading"
        >
          Cada letra, uma nova aventura.
        </h2>
      </div>

      <div className="learning-steps-grid">
        {learningSteps.map((step) => (
          <LearningStepCard
            key={step.number}
            {...step}
          />
        ))}
      </div>

      <div className="learning-steps-footer">
        <p className="learning-steps-note">
          <span aria-hidden="true">✦</span>
          Ao teu ritmo, uma descoberta de cada vez.
        </p>

        <p className="learning-steps-meta">
          3–5 anos <span aria-hidden="true">·</span> Português
        </p>
      </div>
    </section>
  );
}
