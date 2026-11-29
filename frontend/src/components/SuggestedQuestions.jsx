export default function SuggestedQuestions({ t, onPick, disabled }) {
  return (
    <section className="suggest">
      <h3>{t.suggested}</h3>
      <div className="chips">
        {t.suggestions.map((q) => <button key={q} className="chip" disabled={disabled} onClick={() => onPick(q)}>{q}</button>)}
      </div>
    </section>
  );
}
