
export default function LearningStepCard({
  number,
  title,
  description,
  color,
}) {
  return (
    <article className={`learning-step-card learning-step-card--${color}`}>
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
    </article>
  );
}
