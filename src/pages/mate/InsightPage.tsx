import React from 'react';
import { ArrowRight, Eye, Heart, Lightbulb, Sparkles, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../../components/Mascot';
import { MateHeader } from '../../components/MateHeader';
import { INSIGHT_CONTENT, buildInsightSentences } from '../../content';
import { useAppStore } from '../../store';

export const InsightPage: React.FC = () => {
  const navigate = useNavigate();
  const { draft } = useAppStore();

  const sentences = buildInsightSentences(draft);

  const summaryItems = [
    {
      icon: Eye,
      label: INSIGHT_CONTENT.cards.saw,
      value: draft.trigger || INSIGHT_CONTENT.skippedLabel,
      note: draft.note?.trim() || undefined,
      bg: 'bg-butter-50',
      iconBg: 'bg-butter-200',
    },
    {
      icon: Heart,
      label: INSIGHT_CONTENT.cards.felt,
      value: draft.emotion || INSIGHT_CONTENT.skippedLabel,
      bg: 'bg-blush-50',
      iconBg: 'bg-blush-200',
    },
    {
      icon: Lightbulb,
      label: INSIGHT_CONTENT.cards.thought,
      value:
        draft.q1 || draft.q2
          ? [
              draft.q1 ? `Benar-benar tertinggal? ${draft.q1}` : null,
              draft.q2 ? `Memang diinginkan? ${draft.q2}` : null,
            ]
              .filter(Boolean)
              .join(' • ')
          : INSIGHT_CONTENT.skippedLabel,
      bg: 'bg-sky-50',
      iconBg: 'bg-sky-200',
    },
    {
      icon: Star,
      label: INSIGHT_CONTENT.cards.matters,
      value: draft.q3 || INSIGHT_CONTENT.skippedLabel,
      note: draft.q3Note?.trim() || undefined,
      bg: 'bg-mint-50',
      iconBg: 'bg-mint-200',
    },
  ];

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Reframe" onBack={() => navigate('/mate/reframe?q=3')} />

      <div className="animate-pop-in flex flex-1 flex-col gap-4 px-4 pt-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              {INSIGHT_CONTENT.title}
            </h1>
            <p className="mt-1 text-xs font-semibold text-ink-soft">
              {INSIGHT_CONTENT.subtitle}
            </p>
          </div>
          <Mascot mood="think" size={76} />
        </div>

        {/* Rule-based response highlight card */}
        <section className="rounded-3xl border-[3px] border-ink bg-lavender-100 p-4 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-2.5 py-1 text-[11px] font-extrabold text-ink">
            <Sparkles className="h-3.5 w-3.5 text-lavender-600" strokeWidth={2.4} />
            {INSIGHT_CONTENT.cards.response}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {sentences.map((s, idx) => (
              <p
                key={idx}
                className="rounded-2xl bg-white/85 px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-ink"
              >
                {s}
              </p>
            ))}
          </div>
        </section>

        {/* Summary cards */}
        <div className="flex flex-col gap-2.5">
          {summaryItems.map(({ icon: Icon, label, value, note, bg, iconBg }) => (
            <div
              key={label}
              className={`rounded-2xl border-2 border-ink/10 p-3.5 ${bg}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink/15 ${iconBg} text-ink`}
                >
                  <Icon size={18} strokeWidth={2.4} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold leading-snug text-ink">{value}</p>
                  {note && (
                    <p className="mt-1 rounded-xl bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-ink-soft">
                      “{note}”
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('/mate/redirect')}
          className="mt-auto flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-lavender-500 px-5 font-display text-base font-semibold text-white shadow-[0_4px_0_0_#1E1B3A] transition hover:bg-lavender-600 active:translate-y-[2px]"
        >
          <span>{INSIGHT_CONTENT.cta}</span>
          <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};
