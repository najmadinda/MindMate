import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MateHeader } from '../../components/MateHeader';
import { MATE_UI, NOTICE_CONTENT } from '../../content';
import { useAppStore } from '../../store';

const EMOTION_TONES: Record<string, string> = {
  Cemas: 'bg-sky-100 border-sky-300',
  Tertinggal: 'bg-lavender-100 border-lavender-300',
  Iri: 'bg-blush-100 border-blush-300',
  Gelisah: 'bg-butter-100 border-butter-300',
  Tertekan: 'bg-peach-100 border-peach-300',
};

export const NoticePage: React.FC = () => {
  const navigate = useNavigate();
  const { draft, updateDraft } = useAppStore();

  const toggleTrigger = (value: string) => {
    updateDraft({ trigger: draft.trigger === value ? undefined : value });
  };

  const toggleEmotion = (value: string) => {
    updateDraft({ emotion: draft.emotion === value ? undefined : value });
  };

  const handleSkipAll = () => {
    updateDraft({ trigger: undefined, emotion: undefined, note: undefined });
    navigate('/mate/validate');
  };

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Notice" onBack={() => navigate('/')} />

      <div className="animate-pop-in flex flex-1 flex-col gap-5 px-4 pt-5">
        {/* Q1: Trigger */}
        <section className="rounded-3xl border-2 border-ink/10 bg-white p-4 shadow-soft">
          <div className="flex items-start justify-between gap-2">
            <h1 className="font-display text-lg font-semibold leading-snug text-ink">
              {NOTICE_CONTENT.triggerQuestion}
            </h1>
            <button
              type="button"
              onClick={() => updateDraft({ trigger: undefined })}
              className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold text-ink-muted underline underline-offset-2 hover:text-ink"
            >
              {MATE_UI.skip}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {NOTICE_CONTENT.triggers.map((item) => {
              const selected = draft.trigger === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleTrigger(item)}
                  className={`rounded-2xl border-2 px-3.5 py-2.5 text-left text-xs font-bold leading-snug transition active:translate-y-[1px] ${
                    selected
                      ? 'border-ink bg-butter-200 text-ink shadow-[0_3px_0_0_#1E1B3A]'
                      : 'border-ink/15 bg-cream-50 text-ink-soft hover:border-ink/35 hover:bg-butter-50'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </section>

        {/* Q2: Emotion */}
        <section className="rounded-3xl border-2 border-ink/10 bg-white p-4 shadow-soft">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-display text-lg font-semibold leading-snug text-ink">
              {NOTICE_CONTENT.emotionQuestion}
            </h2>
            <button
              type="button"
              onClick={() => updateDraft({ emotion: undefined })}
              className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold text-ink-muted underline underline-offset-2 hover:text-ink"
            >
              {MATE_UI.skip}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {NOTICE_CONTENT.emotions.map((emotion) => {
              const selected = draft.emotion === emotion;
              return (
                <button
                  key={emotion}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleEmotion(emotion)}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-extrabold transition active:translate-y-[1px] ${
                    selected
                      ? 'border-ink bg-lavender-200 text-ink shadow-[0_3px_0_0_#1E1B3A]'
                      : `${EMOTION_TONES[emotion] ?? 'bg-cream-50 border-ink/15'} text-ink-soft hover:border-ink/40`
                  }`}
                >
                  {emotion}
                </button>
              );
            })}
          </div>
        </section>

        {/* Optional Note */}
        <section className="rounded-3xl border-2 border-ink/10 bg-white p-4 shadow-soft">
          <label
            htmlFor="notice-note"
            className="block text-sm font-extrabold text-ink"
          >
            {NOTICE_CONTENT.noteLabel}
          </label>
          <textarea
            id="notice-note"
            rows={2}
            value={draft.note ?? ''}
            onChange={(e) => updateDraft({ note: e.target.value })}
            placeholder={NOTICE_CONTENT.notePlaceholder}
            className="mt-2 w-full resize-none rounded-2xl border-2 border-ink/15 bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-white focus:outline-none"
          />
        </section>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleSkipAll}
            className="h-12 rounded-2xl border-2 border-ink/15 bg-white px-4 text-sm font-bold text-ink-soft transition hover:border-ink/35 hover:text-ink active:translate-y-[1px]"
          >
            {MATE_UI.skip}
          </button>
          <button
            type="button"
            onClick={() => navigate('/mate/validate')}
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
