const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const recognitionSupported = !!SR;

export function createRecognizer({ lang, onInterim, onFinal, onError, onEnd }) {
  const rec = new SR();
  rec.lang = lang; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
  let finalText = '';
  rec.onresult = (e) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) finalText += t; else interim += t;
    }
    if (interim) onInterim?.(interim);
  };
  rec.onerror = (e) => onError?.(e.error);
  rec.onend = () => { if (finalText.trim()) onFinal?.(finalText.trim()); onEnd?.(!!finalText.trim()); };
  return { start: () => rec.start(), stop: () => rec.stop(), abort: () => rec.abort() };
}
