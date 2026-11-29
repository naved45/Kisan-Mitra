export const synthSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

const loadVoices = () => new Promise((resolve) => {
  const v = speechSynthesis.getVoices();
  if (v.length) return resolve(v);
  const done = () => resolve(speechSynthesis.getVoices());
  speechSynthesis.addEventListener('voiceschanged', done, { once: true });
  setTimeout(done, 800);
});

export async function hasVoiceFor(lang) {
  if (!synthSupported) return false;
  const base = lang.slice(0, 2);
  return (await loadVoices()).some((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base));
}

export async function speak(text, lang, { onStart, onEnd } = {}) {
  if (!synthSupported) { onEnd?.(false); return false; }
  speechSynthesis.cancel(); // prevents duplicate / overlapping speech
  const voices = await loadVoices();
  const norm = (v) => v.lang.replace('_', '-').toLowerCase();
  const voice = voices.find((v) => norm(v) === lang.toLowerCase()) || voices.find((v) => norm(v).startsWith(lang.slice(0, 2)));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; if (voice) u.voice = voice; u.rate = 0.92;
  u.onstart = () => onStart?.();
  u.onend = () => onEnd?.(true);
  u.onerror = () => onEnd?.(false);
  speechSynthesis.speak(u);
  return !!voice;
}
export const stopSpeaking = () => synthSupported && speechSynthesis.cancel();
