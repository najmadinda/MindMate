import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Mascot';
import { APP_META, ONBOARDING_STEPS } from '../content';
import { useAppStore } from '../store';

const BG_BY_STEP = [
  'bg-butter-50',
  'bg-mint-50',
  'bg-blush-50',
  'bg-lavender-50',
];

const HERO_CARD_BG = [
  'bg-butter-100',
  'bg-mint-100',
  'bg-blush-100',
  'bg-lavender-100',
];

const STAGE_CHIP_COLORS = [
  'bg-butter-100',
  'bg-blush-100',
  'bg-sky-100',
  'bg-mint-100',
];

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { completeOnboarding } = useAppStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [agreed, setAgreed] = useState(false);

  const step = ONBOARDING_STEPS[stepIndex];
  const isLast = stepIndex === ONBOARDING_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      if (!agreed) return;
      completeOnboarding();
      navigate('/', { replace: true });
    } else {
      setStepIndex((i) => Math.min(i + 1, ONBOARDING_STEPS.length - 1));
    }
  };

  return (
    <div className={`flex min-h-full flex-col justify-between px-5 pb-6 pt-4 transition-colors duration-300 ${BG_BY_STEP[stepIndex]}`}>
      <div className="animate-pop-in" key={step.id}>
        {/* Progress Dots */}
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-bold text-ink-soft">
            {step.badge}
          </span>
          <div className="flex items-center gap-1.5" aria-label={`Langkah ${stepIndex + 1} dari 4`}>
            {ONBOARDING_STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === stepIndex
                    ? 'w-6 bg-ink'
                    : idx < stepIndex
                      ? 'w-2.5 bg-lavender-400'
                      : 'w-2 bg-ink/15'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mascot Showcase Card */}
        <div
          className={`relative mt-5 flex flex-col items-center justify-center overflow-hidden rounded-4xl border-[3px] border-ink px-4 pb-2 pt-5 shadow-[0_6px_0_0_rgba(30,27,58,0.12)] ${HERO_CARD_BG[stepIndex]}`}
        >
          {/* Decorative pastel circles inspired by moodboard */}
          <div className="pointer-events-none absolute -left-5 -top-5 h-20 w-20 rounded-full bg-white/50" />
          <div className="pointer-events-none absolute -right-4 bottom-2 h-14 w-14 rounded-full bg-white/45" />
          <Mascot
            mood={step.mood}
            size={stepIndex === 1 ? 118 : 138}
            className="animate-float-slow relative z-10"
            bodyColor={stepIndex === 2 ? '#FFBDD2' : stepIndex === 1 ? '#A5DCFF' : '#B8A5FF'}
            shadowColor={stepIndex === 2 ? '#F69AB9' : stepIndex === 1 ? '#80C8F8' : '#9B84F5'}
          />
        </div>

        {/* Headline with pastel marker highlight pill */}
        <h1 className="mt-5 font-display text-[28px] font-semibold leading-[1.18] text-ink">
          {step.titleLead}{' '}
          <span className={`highlight-pill highlight-${step.highlightTone}`}>
            {step.titleHighlight}
          </span>
        </h1>

        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>

        {/* Step 1: Tagline pill */}
        {stepIndex === 0 && (
          <div className="mt-4 rounded-2xl border-2 border-dashed border-ink/20 bg-white/80 px-4 py-3 text-center">
            <p className="font-display text-sm font-medium text-ink">“{APP_META.tagline}”</p>
            {step.note && (
              <p className="mt-1 text-xs font-semibold text-ink-muted">{step.note}</p>
            )}
          </div>
        )}

        {/* Step 2: 4-stage cards */}
        {'stages' in step && step.stages && (
          <div className="mt-4 grid gap-2">
            {step.stages.map((st, i) => (
              <div
                key={st.name}
                className="flex items-start gap-3 rounded-2xl border-2 border-ink/10 bg-white px-3.5 py-2.5 shadow-soft"
              >
                <span
                  className={`mt-0.5 inline-flex shrink-0 items-center justify-center rounded-xl border border-ink/20 px-2.5 py-1 font-display text-xs font-semibold text-ink ${STAGE_CHIP_COLORS[i]}`}
                >
                  {st.name}
                </span>
                <p className="text-xs font-semibold leading-snug text-ink-soft">{st.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Extra note */}
        {stepIndex === 2 && step.note && (
          <div className="mt-4 rounded-2xl border-2 border-ink/10 bg-white/90 px-4 py-3 text-xs font-semibold leading-relaxed text-ink-soft">
            {step.note}
          </div>
        )}

        {/* Step 4: Checkbox "Aku mengerti" */}
        {isLast && (
          <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-ink bg-white px-4 py-3.5 shadow-[0_3px_0_0_rgba(30,27,58,0.12)] transition hover:bg-cream-50">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="peer sr-only"
            />
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-ink transition ${
                agreed ? 'bg-mint-300 text-ink' : 'bg-cream-50'
              }`}
              aria-hidden="true"
            >
              {agreed && <Check className="h-4 w-4" strokeWidth={3.2} />}
            </span>
            <span className="text-sm font-extrabold text-ink">
              {step.checkboxLabel}
            </span>
          </label>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="mt-6 flex items-center gap-2.5">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-white text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-cream-100 active:translate-y-[2px]"
            aria-label="Kembali"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.5} />
          </button>
        )}
        <button
          type="button"
          onClick={handleNext}
          disabled={isLast && !agreed}
          className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-ink px-5 font-display text-base font-semibold transition ${
            isLast && !agreed
              ? 'cursor-not-allowed bg-lavender-100 text-ink-muted/60 shadow-none'
              : 'bg-lavender-500 text-white shadow-[0_4px_0_0_#1E1B3A] hover:bg-lavender-600 active:translate-y-[2px]'
          }`}
        >
          <span>{isLast ? step.ctaLabel : 'Lanjut'}</span>
          {!isLast && <ArrowRight className="h-5 w-5" strokeWidth={2.5} />}
        </button>
      </div>
    </div>
  );
};
