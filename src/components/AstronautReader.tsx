import { useCallback, useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import type { BoardItem } from '../types/board';

interface AstronautReaderProps {
  boekentasItems: BoardItem[];
  vergeetNietItems: BoardItem[];
  vllNumber: string;
  presentationMode?: boolean;
}

function formatItemForSpeech(item: BoardItem, vllNumber: string): string {
  if (item.id === 'werkboekje-vll') {
    return `Werkboekje Veilig Leren Lezen nummer ${vllNumber}`;
  }
  return item.label;
}

function joinNaturalList(parts: string[]): string {
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} en ${parts[parts.length - 1]}`;
}

export function AstronautReader({
  boekentasItems,
  vergeetNietItems,
  vllNumber,
  presentationMode = false,
}: AstronautReaderProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);

  const spokenText = useMemo(() => {
    if (boekentasItems.length === 0 && vergeetNietItems.length === 0) {
      return 'Hallo! Er zit nog niets op het bord. Sleep eerst de spullen in de boekentas!';
    }

    const segments: string[] = ['Hallo!'];
    if (boekentasItems.length > 0) {
      const bagList = joinNaturalList(
        boekentasItems.map((item) => formatItemForSpeech(item, vllNumber))
      );
      segments.push(`Dit moet er vandaag in je boekentas: ${bagList}.`);
    }
    if (vergeetNietItems.length > 0) {
      const rememberList = joinNaturalList(
        vergeetNietItems.map((item) => formatItemForSpeech(item, vllNumber))
      );
      segments.push(`En vergeet zeker niet: ${rememberList}.`);
    }
    segments.push('Klaar voor vertrek!');
    return segments.join(' ');
  }, [boekentasItems, vergeetNietItems, vllNumber]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleAstronautClick = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }

    setSpeechBubble(spokenText);

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSpeaking(true);
      globalThis.setTimeout(() => setIsSpeaking(false), 3500);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = 'nl-BE';
    utterance.rate = 0.92;
    utterance.pitch = 1.04;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('nl-be')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('nl'));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleAstronautClick}
        aria-pressed={isSpeaking}
        aria-label={
          isSpeaking
            ? 'Stop met voorlezen door de astronaut'
            : 'Klik op de astronaut om voor te lezen wat je moet meenemen'
        }
        className={[
          'group relative flex items-center gap-3 rounded-2xl border-2 px-3.5 py-2 text-left transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2',
          isSpeaking
            ? 'border-blue-600 bg-blue-50 shadow-md ring-4 ring-blue-500/15'
            : 'border-indigo-200 bg-white shadow-sm hover:border-indigo-400 hover:-translate-y-0.5 hover:shadow-md',
        ].join(' ')}
      >
        {/* Friendly Astronaut SVG */}
        <div
          className={[
            'relative flex shrink-0 items-center justify-center rounded-xl bg-indigo-50 p-1 transition-transform duration-200',
            presentationMode ? 'h-14 w-14' : 'h-12 w-12',
            isSpeaking ? 'scale-105' : 'group-hover:scale-105',
          ].join(' ')}
        >
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full" aria-hidden="true">
            {/* Antenna */}
            <path d="M32 6V12" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="5.5" r="2.5" fill={isSpeaking ? '#F59E0B' : '#38BDF8'} />
            {/* Helmet */}
            <circle cx="32" cy="26" r="15" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
            {/* Visor */}
            <rect x="20" y="18" width="24" height="15" rx="7.5" fill="#1E293B" />
            {/* Eyes */}
            <circle cx="27" cy="24.5" r="2" fill="#F8FAFC" />
            <circle cx="37" cy="24.5" r="2" fill="#F8FAFC" />
            {/* Smile / speaking mouth */}
            {isSpeaking ? (
              <ellipse cx="32" cy="29.5" rx="3" ry="2.2" fill="#FBBF24" />
            ) : (
              <path d="M29 29C30.5 30.5 33.5 30.5 35 29" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
            )}
            {/* Visor reflection */}
            <path d="M23 21.5C24.5 20 26.5 19.5 28.5 19.5" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
            {/* Suit body */}
            <rect x="19" y="40" width="26" height="18" rx="6" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
            {/* Chest control badge */}
            <rect x="25" y="44" width="14" height="8" rx="2" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.5" />
            <circle cx="29" cy="48" r="1.5" fill="#EF4444" />
            <circle cx="35" cy="48" r="1.5" fill="#10B981" />
            {/* Waving arms */}
            <path d="M19 44L10 38" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="9" cy="37" r="3" fill="#FBBF24" stroke="#1E3A8A" strokeWidth="1.8" />
            <path d="M45 44L53 49" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="54" cy="50" r="3" fill="#FBBF24" stroke="#1E3A8A" strokeWidth="1.8" />
          </svg>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 whitespace-nowrap">
            {isSpeaking ? (
              <>
                <VolumeX className="h-4 w-4 text-blue-700 shrink-0" />
                <span>Stop voorlezen</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-indigo-700 shrink-0" />
                <span>Astronaut leest voor</span>
              </>
            )}
          </div>
          <div className="text-xs text-slate-500 whitespace-nowrap">
            {isSpeaking ? 'Klik om te stoppen' : 'Klik om te horen wat mee moet'}
          </div>
        </div>
      </button>

      {/* Readable speech bubble alongside audio */}
      {speechBubble && (isSpeaking || presentationMode) && (
        <div
          role="status"
          aria-live="polite"
          className="max-w-md rounded-2xl border border-indigo-200 bg-white px-4 py-2.5 text-xs sm:text-sm text-slate-700 shadow-sm"
        >
          <span className="font-semibold text-indigo-900">Astronaut: </span>
          <span>{speechBubble}</span>
        </div>
      )}
    </div>
  );
}
