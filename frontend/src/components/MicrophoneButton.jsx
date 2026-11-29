import { Mic, Square, Loader2, Volume2 } from 'lucide-react';
export default function MicrophoneButton({ status, onClick, label }) {
  const Icon = status === 'listening' ? Square : status === 'processing' ? Loader2 : status === 'speaking' ? Volume2 : Mic;
  return (
    <div className={`mic-wrap ${status}`}>
      <span className="ring r1" /><span className="ring r2" />
      <button className="mic" onClick={onClick} disabled={status === 'processing'} aria-label={label}>
        <Icon size={46} className={status === 'processing' ? 'spin' : ''} />
      </button>
    </div>
  );
}
