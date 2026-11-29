import { Leaf } from 'lucide-react';
import LanguageSelector from './LanguageSelector.jsx';
export default function Header({ t, lang, onLang }) {
  return (
    <header className="header">
      <div className="brand">
        <span className="logo"><Leaf size={26} aria-hidden /></span>
        <div><h1>Kisan Mitra</h1><p>{t.tagline}</p></div>
      </div>
      <LanguageSelector value={lang} onChange={onLang} />
    </header>
  );
}
