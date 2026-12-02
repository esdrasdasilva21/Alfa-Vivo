
import "./letter-play.css";

export default function LetterPlay(
  /** @type {{ data: { uppercase: string, word: string }, onBack?: () => void }} */
  props: { data: any; onBack: any; }
) {
  const { data, onBack } = props;



  return (
    <section className="play">
      {/* Cabeçalho */}
      <header className="letter-page-heading">
        <h1>Vamos brincar com a letra {data.uppercase}!</h1>

        <p>
          Encontra a letra correta e diverte-te a aprender.
        </p>
      </header>

      {/* Instrução */}
      <div className="play__prompt">
        <p>
          Onde está a letra {data.uppercase}?
        </p>
      </div>

      {/* Cartões iniciais */}
      <div className="play__cards">
        <button
          type="button"
          className="play__card"
        >
          <span className="play__letter">A</span>
        </button>

        <button
          type="button"
          className="play__card"
        >
          <span className="play__letter">B</span>
        </button>

        <button
          type="button"
          className="play__card"
        >
          <span className="play__letter">C</span>
        </button>
      </div>

      {/* Navegação */}
      <div className="play__actions">
        {onBack && (
          <button
            type="button"
            className="play__btn"
            onClick={onBack}
          >
            Voltar
          </button>
        )}
      </div>
    </section>
  );
}

