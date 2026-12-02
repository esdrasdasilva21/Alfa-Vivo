import "./character-piu.css";
export default function CharacterPiu() {
  return (
    <div className="character-piu">
      {/* Balão de apresentação */}
      <div className="character-piu-bubble">
        Olá! Eu sou o Piu.
      </div>

      <svg
        className="character-piu-svg"
        viewBox="20 40 200 180"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Piu, a mascote do Alfabeto Vivo"
      >
        {/* Corpo */}
        <ellipse
          className="piu-body"
          cx="120"
          cy="130"
          rx="78"
          ry="82"
        />

        {/* Asa esquerda */}
        <ellipse
          className="piu-wing"
          cx="55"
          cy="135"
          rx="25"
          ry="42"
          transform="rotate(25 55 135)"
        />

        {/* Asa direita */}
        <ellipse
          className="piu-wing"
          cx="185"
          cy="135"
          rx="25"
          ry="42"
          transform="rotate(-25 185 135)"
        />

        {/* Olho esquerdo */}
        <ellipse
          className="piu-eye"
          cx="95"
          cy="105"
          rx="17"
          ry="21"
        />

        {/* Olho direito */}
        <ellipse
          className="piu-eye"
          cx="145"
          cy="105"
          rx="17"
          ry="21"
        />

        {/* Pupila esquerda */}
        <circle
          className="piu-pupil"
          cx="100"
          cy="110"
          r="7"
        />

        {/* Pupila direita */}
        <circle
          className="piu-pupil"
          cx="150"
          cy="110"
          r="7"
        />

        {/* Bico */}
        <path
          className="piu-beak"
          d="M 105 132 Q 120 145 135 132 L 120 155 Z"
        />

        {/* Pé esquerdo */}
        <path
          className="piu-feet"
          d="M 90 205 L 90 215 M 80 215 L 100 215"
        />

        {/* Pé direito */}
        <path
          className="piu-feet"
          d="M 150 205 L 150 215 M 140 215 L 160 215"
        />
      </svg>
    </div>
  );
}
