import { useState, useRef, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import MicrophoneButton from './components/MicrophoneButton.jsx';
import StatusIndicator from './components/StatusIndicator.jsx';
import TranscriptCard from './components/TranscriptCard.jsx';
import AnswerCard from './components/AnswerCard.jsx';
import SuggestedQuestions from './components/SuggestedQuestions.jsx';
import { LANGUAGES, LABELS } from './labels.js';
import { askAssistant } from './services/assistantApi.js';
import { createRecognizer, recognitionSupported } from './services/speechRecognition.js';
import { speak, stopSpeaking, hasVoiceFor } from './services/speechSynthesis.js';

export default function App() {
  const [lang, setLang] = useState('hi-IN');
  const [status, setStatus] = useState('idle'); // idle | listening | processing | speaking
  const [error, setError] = useState('');
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const [result, setResult] = useState(null);
  const [voiceMissing, setVoiceMissing] = useState(false);
  const [history, setHistory] = useState([]);
  const recRef = useRef(null);

  const ui = LANGUAGES.find((l) => l.code === lang).ui;
  const t = LABELS[ui];
  const errText = (k) => t.errors[k] || t.errors.default;

  const speakAnswer = useCallback(async (text, answerLang) => {
    setStatus('speaking');
    const found = await speak(text, answerLang, { onEnd: () => setStatus('idle') });
    setVoiceMissing(!found);
  }, []);

  const ask = useCallback(async (q) => {
    stopSpeaking(); setError(''); setInterim(''); setTranscript(q); setStatus('processing');
    try {
      const res = await askAssistant(q, lang);
      setResult(res);
      setHistory((h) => [{ q, a: res.answer }, ...h].slice(0, 5));
      // Answer is Hindi if the backend fell back, so speak with hi-IN in that case
      speakAnswer(res.answer, res.languageFallback ? 'hi-IN' : lang);
    } catch (e) {
      setStatus('idle'); setError(errText(e.message === 'NETWORK' ? 'NETWORK' : 'default'));
    }
  }, [lang, speakAnswer, t]); // eslint-disable-line

  const startListening = () => {
    stopSpeaking(); setError(''); setInterim(''); setTranscript(''); setResult(null);
    if (!recognitionSupported) { setError(t.noMic); return; }
    const rec = createRecognizer({
      lang, onInterim: setInterim, onFinal: ask,
      onError: (e) => { setStatus('idle'); setError(errText(e)); },
      onEnd: (gotText) => setStatus((s) => (s === 'listening' && !gotText ? 'idle' : s))
    });
    recRef.current = rec;
    try { rec.start(); setStatus('listening'); } catch { setStatus('idle'); }
  };

  const onMic = () => {
    if (status === 'listening') recRef.current?.stop();
    else if (status === 'speaking') { stopSpeaking(); setStatus('idle'); }
    else startListening();
  };

  const newQuestion = () => { stopSpeaking(); setResult(null); setTranscript(''); setInterim(''); setError(''); setStatus('idle'); };
  const changeLang = (l) => { stopSpeaking(); recRef.current?.abort(); setStatus('idle'); setLang(l); setResult(null); setError(''); };
  useEffect(() => { document.documentElement.lang = lang.slice(0, 2); hasVoiceFor(lang); }, [lang]);
  useEffect(() => () => stopSpeaking(), []);

  const busy = status === 'processing' || status === 'listening';
  return (
    <div className="app">
      <Header t={t} lang={lang} onLang={changeLang} />
      <main>
        <section className="welcome">
          <h2>{t.hello}</h2>
          <p>{t.intro}</p>
        </section>

        <MicrophoneButton status={status} onClick={onMic} label={t[status] || t.idle} />
        <StatusIndicator status={status} t={t} error={error} />

        {(transcript || interim || !recognitionSupported) && (
          <TranscriptCard t={t} transcript={transcript} interim={interim} busy={busy} micOk={recognitionSupported} onSubmit={ask} onRetry={startListening} />
        )}

        {result && (
          <AnswerCard t={t} result={result} speaking={status === 'speaking'} voiceMissing={voiceMissing}
            onPlay={() => speakAnswer(result.answer, result.languageFallback ? 'hi-IN' : lang)} onStop={() => { stopSpeaking(); setStatus('idle'); }} onNew={newQuestion} />
        )}
        {!result && !transcript && !interim && <p className="empty">{t.empty}</p>}

        <SuggestedQuestions t={t} onPick={ask} disabled={busy} />

        {history.length > 1 && (
          <section className="history">
            <h3>{t.history}</h3>
            <ul>{history.slice(1).map((h, i) => <li key={i}><b>{h.q}</b><span>{h.a}</span></li>)}</ul>
          </section>
        )}
      </main>
    </div>
  );
}
