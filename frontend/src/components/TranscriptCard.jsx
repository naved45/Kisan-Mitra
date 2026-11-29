import { useState, useEffect } from 'react';
import { RotateCcw, Send } from 'lucide-react';
export default function TranscriptCard({ t, transcript, interim, busy, onSubmit, onRetry, micOk }) {
  const [text, setText] = useState('');
  useEffect(() => setText(interim || transcript), [transcript, interim]);
  const submit = (e) => { e.preventDefault(); if (text.trim()) onSubmit(text.trim()); };
  return (
    <form className="card transcript" onSubmit={submit}>
      <label htmlFor="q">{t.question}</label>
      <textarea id="q" rows={2} value={text} placeholder={t.placeholder} onChange={(e) => setText(e.target.value)} />
      {!micOk && <p className="note">{t.noMic}</p>}
      <div className="row">
        {micOk && <button type="button" className="btn ghost" onClick={onRetry} disabled={busy}><RotateCcw size={18} />{t.retry}</button>}
        <button type="submit" className="btn" disabled={busy || !text.trim()}><Send size={18} />{t.send}</button>
      </div>
    </form>
  );
}
