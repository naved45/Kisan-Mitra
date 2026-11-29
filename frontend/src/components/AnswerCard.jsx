import { Play, Square, Plus, AlertTriangle } from 'lucide-react';
export default function AnswerCard({ t, result, speaking, onPlay, onStop, onNew, voiceMissing }) {
  const d = result.data;
  const rs = (n) => '₹' + n.toLocaleString('en-IN');
  return (
    <section className="card answer" aria-live="polite">
      <h2>{t.answer}</h2>
      <p className="answer-text">{result.answer}</p>
      {d && (
        <>
          <div className="prices">
            <div><span>{t.min}</span><b>{rs(d.minPrice)}</b></div>
            <div className="hl"><span>{t.modal}</span><b>{rs(d.modalPrice)}</b></div>
            <div><span>{t.max}</span><b>{rs(d.maxPrice)}</b></div>
          </div>
          <p className="meta">{d.market}, {d.state} · {t.perQ} · {t.approx}: ₹{d.perKgApprox}</p>
          <p className="meta">{t.source}: {d.sourceType} · {t.date}: {d.date}</p>
        </>
      )}
      {d?.isDemo && <p className="demo"><AlertTriangle size={16} />{t.demo}</p>}
      {result.languageFallback && <p className="note">{t.fallbackNote}</p>}
      {voiceMissing && <p className="note">{t.noVoice}</p>}
      <div className="row">
        {speaking
          ? <button className="btn ghost" onClick={onStop}><Square size={18} />{t.stop}</button>
          : <button className="btn ghost" onClick={onPlay}><Play size={18} />{t.play}</button>}
        <button className="btn" onClick={onNew}><Plus size={18} />{t.again}</button>
      </div>
    </section>
  );
}
