import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../../components/Mascot';
import { MateHeader } from '../../components/MateHeader';
import { MATE_UI, VALIDATE_RESPONSES } from '../../content';
import { useAppStore } from '../../store';

const CARD_COLOR_BY_EMOTION: Record<string, { bg: string; mascot: string; shadow: string }> = {
  Tertinggal: { bg: 'bg-lavender-100', mascot: '#C4B5FD', shadow: '#A78BFA' },
  Cemas: { bg: 'bg-sky-100', mascot: '#A5D4FF', shadow: '#7DBDF7' },
  Iri: { bg: 'bg-blush-100', mascot: '#FFBDD2', shadow: '#F59AB7' },
  Gelisah: { bg: 'bg-butter-100', mascot: '#FFE38A', shadow: '#F5C953' },
  Tertekan: { bg: 'bg-peach-100', mascot: '#FFCBAB', shadow: '#F6AA81' },
  Dilewati: { bg: 'bg-mint-100', mascot: '#9FE8C8', shadow: '#74D6AC' },
};

export const ValidatePage: React.FC = () => {
  const navigate = useNavigate();
  const { draft } = useAppStore();

  const emotionKey = draft.emotion && VALIDATE_RESPONSES[draft.emotion] ? draft.emotion : 'Dilewati';
  const message = VALIDATE_RESPONSES[emotionKey];
  const palette = CARD_COLOR_BY_EMOTION[emotionKey] ?? CARD_COLOR_BY_EMOTION.Dilewati;

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Validate" onBack={() => navigate('/mate/notice')} />

      <div className="animate-pop-in flex flex-1 flex-col justify-between px-4 pt-6">
        <div
          className={`relative overflow-hidden rounded-4xl border-[3px] border-ink px-5 pb-6 pt-6 shadow-[0_6px_0_0_rgba(30,27,58,0.12)] ${palette.bg}`}
        >
          <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/45" />
          <div className="pointer-events-none absolute -left-6 bottom-6 h-20 w-20 rounded-full bg-white/40" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="rounded-full border-2 border-ink bg-white px-3.5 py-1 text-xs font-extrabold text-ink">
              {emotionKey === 'Dilewati' ? 'Ruang aman' : emotionKey}
            </span>

            <Mascot
              mood="listen"
              size={146}
              className="animate-float-slow mt-3"
              bodyColor={palette.mascot}
              shadowColor={palette.shadow}
            />

            <p className="mt-4 rounded-3xl border-2 border-ink/10 bg-white/90 px-4 py-4 text-[15px] font-semibold leading-relaxed text-ink">
              {message}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/mate/reframe?q=1')}
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-lavender-500 px-5 font-display text-base font-semibold text-white shadow-[0_4px_0_0_#1E1B3A] transition hover:bg-lavender-600 active:translate-y-[2px]"
        >
          <span>{MATE_UI.next}</span>
          <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};
