import React from 'react';
import { Feather } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../../components/Mascot';
import { MateHeader } from '../../components/MateHeader';
import { LETGO_UI, MATE_UI, REDIRECT_OPTIONS } from '../../content';
import { useAppStore } from '../../store';

export const LetGoPage: React.FC = () => {
  const navigate = useNavigate();
  const { draft, updateDraft, addReflection, resetDraft } = useAppStore();
  const letGoOption = REDIRECT_OPTIONS.find((o) => o.key === 'LETGO')!;

  const handleFinish = (save: boolean) => {
    if (save) {
      addReflection('LETGO', { meaningfulNote: draft.meaningfulNote });
    }
    resetDraft();
    navigate(save ? '/reflections' : '/', { replace: true });
  };

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Redirect" onBack={() => navigate('/mate/redirect')} subLabel="LET GO" />

      <div className="animate-pop-in flex flex-1 flex-col justify-between px-4 pt-5">
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-4xl border-[3px] border-ink bg-peach-100 px-5 pb-6 pt-5 text-center shadow-[0_6px_0_0_rgba(30,27,58,0.12)]">
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-butter-100/70" />
            <div className="relative z-10 flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-display text-sm font-semibold text-ink">
                <Feather className="h-4 w-4 text-orange-600" strokeWidth={2.5} />
                LET GO
              </span>

              <Mascot
                mood="hug"
                size={132}
                className="animate-float-slow mt-3"
                bodyColor="#FFCBAB"
                shadowColor="#F6A880"
              />

              <p className="mt-3 rounded-3xl border-2 border-ink/10 bg-white/90 px-4 py-4 text-[15px] font-semibold leading-relaxed text-ink">
                {letGoOption.message}
              </p>
            </div>
          </div>

          <section className="rounded-3xl border-2 border-ink/15 bg-white p-4 shadow-soft">
            <label
              htmlFor="meaningful-note"
              className="block text-sm font-extrabold text-ink"
            >
              {LETGO_UI.fieldLabel}
            </label>
            <textarea
              id="meaningful-note"
              rows={3}
              value={draft.meaningfulNote ?? ''}
              onChange={(e) => updateDraft({ meaningfulNote: e.target.value })}
              placeholder={LETGO_UI.fieldPlaceholder}
              className="mt-2 w-full resize-none rounded-2xl border-2 border-ink/15 bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-white focus:outline-none"
            />
          </section>
        </div>

        {/* Equal Save / Finish without saving buttons */}
        <div className="mt-6 grid grid-cols-1 gap-2.5">
          <button
            type="button"
            onClick={() => handleFinish(true)}
            className="h-12 w-full rounded-2xl border-2 border-ink bg-white px-4 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-50 active:translate-y-[2px]"
          >
            {MATE_UI.saveReflection}
          </button>
          <button
            type="button"
            onClick={() => handleFinish(false)}
            className="h-12 w-full rounded-2xl border-2 border-ink bg-white px-4 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-50 active:translate-y-[2px]"
          >
            {MATE_UI.finishWithoutSaving}
          </button>
        </div>
      </div>
    </div>
  );
};
