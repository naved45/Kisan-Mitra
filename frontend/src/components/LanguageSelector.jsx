import { Languages } from 'lucide-react';
import { LANGUAGES } from '../labels.js';
export default function LanguageSelector({ value, onChange }) {
  return (
    <label className="lang">
      <Languages size={18} aria-hidden /><span className="sr">Language</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
      </select>
    </label>
  );
}
