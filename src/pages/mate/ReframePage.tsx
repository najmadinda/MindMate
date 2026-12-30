import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mascot } from '../../components/Mascot';
import { MateHeader } from '../../components/MateHeader';
import { MATE_UI, REFRAME_QUESTIONS } from '../../content';
import { useAppStore } from '../../store';

export const ReframePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { draft, updateDraft } = useAppStore();

  const rawQ = Number(searchParams.get('q') || '1');
  const step = rawQ === 2 || rawQ === 3 ? rawQ : 1;

  const goBack = () => {
    if (step === 1) {
      navigate('/mate/validate');
    } else {
      setSearchParams({ q: String(step - 1) });
    }
  };

  const goNext = () => {
    if (step < 3) {
      setSearchParams({ q: String(step + 1) });
    } else {
      navigate('/mate/insight');
    }
  };

  const handleSkip = () => {
    if (step === 1) updateDraft({ q1: undefined });
    if (step === 2) updateDraft({ q2: undefined });
    if (step === 3) updateDraft({ q3: undefined, q3Note: undefined });
    goNext();
  };

  const currentQuestion =
    step === 1
      ? {
          text: REFRAME_QUESTIONS.q1.text,
          options: REFRAME_QUESTIONS.q1.options,
          selected: draft.q1,
          onSelect: (val: string) =>
            updateDraft({ q1: draft.q1 === val ? undefined : val }),
          bg: 'bg-sky-50',
          selectedBg: 'bg-sky-200',
        }
      : step === 2
        ? {
            text: REFRAME_QUESTIONS.q2.text,
            options: REFRAME_QUESTIONS.q2.options,
            selected: draft.q2,
            onSelect: (val: string) =>
              updateDraft({ q2: draft.q2 === val ? undefined : val }),
            bg: 'bg-butter-50',
            selectedBg: 'bg-butter-200',
          }
        : {
            text: REFRAME_QUESTIONS.q3.text,
            options: REFRAME_QUESTIONS.q3.options,
            selected: draft.q3,
            onSelect: (val: string) =>
              updateDraft({ q3: draft.q3 === val ? undefined : val }),
            bg: 'bg-mint-50',
            selectedBg: 'bg-mint-200',
          };

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader
        currentStage="Reframe"
        onBack={goBack}
        subLabel={`Pertanyaan ${step} / 3`}
      />

      <div
        key={`reframe-${step}`}
        className="animate-pop-in flex flex-1 flex-col justify-between px-4 pt-5"
      >
        <div>
          <div
            className={`relative overflow-hidden rounded-4xl border-[3px] border-ink p-5 shadow-[0_6px_0_0_rgba(30,27,58,0.12)] ${currentQuestion.bg}`}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {[1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className={`h-2 rounded-full transition-all ${
                      dot === step
                        ? 'w-6 bg-ink'
                        : dot < step
                          ? 'w-2.5 bg-mint-400'
                          : 'w-2 bg-ink/15'
                    }`}
                  />
                ))}
              </div>
              <Mascot mood="think" size={62} />
            </div>

            <h1 className="font-display text-xl font-semibold leading-snug text-ink">
              {currentQuestion.text}
            </h1>

            <div className="mt-4 flex flex-col gap-2.5">
              {currentQuestion.options.map((opt) => {
                const selected = currentQuestion.selected === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => currentQuestion.onSelect(opt)}
                    className={`w-full rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition active:translate-y-[1px] ${
                      selected
                        ? `border-ink ${currentQuestion.selectedBg} text-ink shadow-[0_3px_0_0_#1E1B3A]`
                        : 'border-ink/15 bg-white text-ink-soft hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {step === 3 && (
              <div className="mt-4">
                <label
                  htmlFor="q3-note"
                  className="block text-xs font-extrabold text-ink"
                >
                  {REFRAME_QUESTIONS.q3.noteLabel}
                </label>
                <textarea
                  id="q3-note"
                  rows={2}
                  value={draft.q3Note ?? ''}
                  onChange={(e) => updateDraft({ q3Note: e.target.value })}
                  placeholder={REFRAME_QUESTIONS.q3.notePlaceholder}
                  className="mt-1.5 w-full resize-none rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="mt-6 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleSkip}
            className="h-12 rounded-2xl border-2 border-ink/15 bg-white px-4 text-sm font-bold text-ink-soft transition hover:border-ink/35 hover:text-ink active:translate-y-[1px]"
          >
            {MATE_UI.skip}
          </button>
          <button
            type="button"
            onClick={goNext}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-lavender-500 px-5 font-display text-base font-semibold text-white shadow-[0_4px_0_0_#1E1B3A] transition hover:bg-lavender-600 active:translate-y-[2px]"
          >
            <span>{MATE_UI.next}</span>
            <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};
