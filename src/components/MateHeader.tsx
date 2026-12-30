import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MATE_STAGES, MATE_UI } from '../content';
import { useAppStore } from '../store';
import type { MateStage } from '../types';
import { ConfirmModal } from './ConfirmModal';

interface MateHeaderProps {
  currentStage: MateStage;
  onBack?: () => void;
  subLabel?: string;
}

export const MateHeader: React.FC<MateHeaderProps> = ({ currentStage, onBack, subLabel }) => {
  const navigate = useNavigate();
  const { resetDraft } = useAppStore();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const currentIndex = MATE_STAGES.indexOf(currentStage);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleEndSession = () => {
    setConfirmOpen(false);
    resetDraft();
    navigate('/');
  };

  return (
    <div className="px-4 pt-3">
      {/* Action Row: Back + Akhiri */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30 active:translate-y-[1px]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>{MATE_UI.back}</span>
        </button>

        {subLabel && (
          <span className="rounded-full bg-butter-100 px-2.5 py-1 text-[11px] font-bold text-ink-soft">
            {subLabel}
          </span>
        )}

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-1 rounded-full border-2 border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink-soft transition hover:border-rose-300 hover:bg-blush-50 hover:text-ink active:translate-y-[1px]"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>{MATE_UI.end}</span>
        </button>
      </div>

      {/* Stage indicator: Notice, Validate, Reframe, Redirect */}
      <div
        className="mt-3 grid grid-cols-4 gap-1.5 rounded-2xl bg-white/80 p-1.5 ring-1 ring-ink/10"
        aria-label="Tahap refleksi"
      >
        {MATE_STAGES.map((stage, idx) => {
          const isCurrent = idx === currentIndex;
          const isPast = idx < currentIndex;
          return (
            <div
              key={stage}
              aria-current={isCurrent ? 'step' : undefined}
              className={`rounded-xl px-1 py-1.5 text-center text-[11px] font-bold transition ${
                isCurrent
                  ? 'border border-ink bg-lavender-200 text-ink shadow-[0_2px_0_0_#1E1B3A]'
                  : isPast
                    ? 'bg-mint-100 text-ink-soft'
                    : 'text-ink-muted/70'
              }`}
            >
              {stage}
            </div>
          );
        })}
      </div>

      <ConfirmModal
        open={confirmOpen}
        title={MATE_UI.endTitle}
        body={MATE_UI.endBody}
        primaryLabel={MATE_UI.endCancel}
        secondaryLabel={MATE_UI.endConfirm}
        secondaryTone="danger"
        onPrimary={() => setConfirmOpen(false)}
        onSecondary={handleEndSession}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
};
