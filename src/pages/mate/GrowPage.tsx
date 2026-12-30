import React, { useState } from 'react';
import { ArrowRight, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ConfirmModal } from '../../components/ConfirmModal';
import { Mascot } from '../../components/Mascot';
import { MateHeader } from '../../components/MateHeader';
import { GROW_UI, MATE_UI, REDIRECT_OPTIONS } from '../../content';
import { useAppStore } from '../../store';

export const GrowPage: React.FC = () => {
  const navigate = useNavigate();
  const { draft, addReflection, resetDraft, setGrowHintPriority } = useAppStore();
  const [promptTarget, setPromptTarget] = useState<'form' | 'home' | null>(null);

  const growOption = REDIRECT_OPTIONS.find((o) => o.key === 'GROW')!;

  const finish = (save: boolean) => {
    const q3Priority = draft.q3 && draft.q3 !== 'Belum tahu' ? draft.q3 : undefined;
    if (save) {
      addReflection('GROW');
    }
    const target = promptTarget;
    setPromptTarget(null);
    resetDraft();

    if (target === 'form') {
      setGrowHintPriority(q3Priority);
      navigate('/growth/new', { replace: true });
    } else {
      setGrowHintPriority(undefined);
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Redirect" onBack={() => navigate('/mate/redirect')} subLabel="GROW" />

      <div className="animate-pop-in flex flex-1 flex-col justify-between px-4 pt-6">
        <div className="relative overflow-hidden rounded-4xl border-[3px] border-ink bg-mint-100 px-5 pb-6 pt-6 text-center shadow-[0_6px_0_0_rgba(30,27,58,0.12)]">
          <div className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-butter-100/70" />
          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-display text-sm font-semibold text-ink">
              <Sprout className="h-4 w-4 text-emerald-600" strokeWidth={2.5} />
              GROW
            </span>

            <Mascot
              mood="grow"
              size={140}
              className="animate-float-slow mt-3"
              bodyColor="#9CE8C6"
              shadowColor="#6FD6A8"
            />

            <p className="mt-4 rounded-3xl border-2 border-ink/10 bg-white/90 px-4 py-4 text-[15px] font-semibold leading-relaxed text-ink">
              {growOption.message}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => setPromptTarget('form')}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-mint-300 px-5 font-display text-base font-semibold text-ink shadow-[0_4px_0_0_#1E1B3A] transition hover:bg-mint-400 active:translate-y-[2px]"
          >
            <span>{GROW_UI.cta}</span>
            <ArrowRight className="h-5 w-5" strokeWidth={2.6} />
          </button>

          <button
            type="button"
            onClick={() => setPromptTarget('home')}
            className="h-11 w-full rounded-2xl border-2 border-ink/15 bg-white px-4 text-sm font-bold text-ink-soft transition hover:border-ink/35 hover:text-ink active:translate-y-[1px]"
          >
            {GROW_UI.finishHereLabel}
          </button>
        </div>
      </div>

      {/* Save prompt asked BEFORE navigating to the goal form (equal weight buttons) */}
      <ConfirmModal
        open={promptTarget !== null}
        title={GROW_UI.savePromptTitle}
        body={GROW_UI.savePromptBody}
        primaryLabel={MATE_UI.saveReflection}
        secondaryLabel={MATE_UI.finishWithoutSaving}
        equalWeight
        showMascot
        onPrimary={() => finish(true)}
        onSecondary={() => finish(false)}
        onClose={() => setPromptTarget(null)}
      />
    </div>
  );
};
