const BASE = import.meta.env.VITE_API_URL || '';
export async function askAssistant(question, language) {
  let res;
  try {
    res = await fetch(`${BASE}/api/assistant/ask`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, language })
    });
  } catch { throw new Error('NETWORK'); }
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) throw new Error(json.error || 'SERVER');
  return json;
}
