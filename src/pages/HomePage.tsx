import React from 'react';
import { ArrowRight, BookHeart, ShieldCheck, Sparkles, Sprout } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Mascot';
import { APP_META, HOME_COPY } from '../content';
import { useAppStore } from '../store';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { resetDraft, reflections, goals } = useAppStore();

  const handleOpenMate = () => {
    resetDraft();
    navigate('/mate/notice');
  };

  return (
    <div className="flex flex-col gap-4 px-4 pb-6 pt-4">
      {/* Greeting + Mascot Hero Card */}
      <section className="relative overflow-hidden rounded-4xl border-[3px] border-ink bg-lavender-100 px-5 pb-5 pt-5 shadow-[0_6px_0_0_rgba(30,27,58,0.12)]">
        {/* Soft pastel circles inspired by moodboard */}
        <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-butter-200/70" />
        <div className="pointer-events-none absolute -left-8 bottom-0 h-24 w-24 rounded-full bg-mint-200/60" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="max-w-[205px]">
            <h1 className="font-display text-[26px] font-semibold leading-[1.15] text-ink">
              {HOME_COPY.greeting}
            </h1>
            <p className="mt-2 text-xs font-semibold leading-relaxed text-ink-soft">
              {HOME_COPY.subGreeting}
            </p>
          </div>
          <div className="shrink-0">
            <Mascot mood="wave" size={114} className="animate-float-slow" />
          </div>
        </div>

        <p className="relative z-10 mt-3 rounded-2xl border border-ink/10 bg-white/75 px-3 py-2 text-center text-[11px] font-bold italic text-ink-soft">
          “{APP_META.tagline}”
        </p>
      </section>

      {/* Main CTA: Buka My Mate */}
      <button
        type="button"
        onClick={handleOpenMate}
        className="group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-3xl border-[3px] border-ink bg-butter-200 px-5 py-4 text-left shadow-[0_5px_0_0_#1E1B3A] transition hover:bg-butter-300 active:translate-y-[2px] active:shadow-[0_3px_0_0_#1E1B3A]"
      >
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
            <Sparkles className="h-3 w-3 text-amber-500" strokeWidth={2.5} />
            My Mate
          </span>
          <span className="mt-1.5 block font-display text-lg font-semibold leading-snug text-ink">
            {HOME_COPY.primaryCta}
          </span>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-white text-ink transition group-hover:translate-x-0.5">
          <ArrowRight className="h-5 w-5" strokeWidth={2.8} />
        </span>
      </button>

      {/* Feature Cards: My Reflection & My Growth */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          to="/reflections"
          className="flex flex-col justify-between rounded-3xl border-[3px] border-ink bg-sky-100 p-4 shadow-[0_4px_0_0_rgba(30,27,58,0.14)] transition hover:-translate-y-0.5 hover:bg-sky-200/80 active:translate-y-[1px]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-white text-sky-600">
              <BookHeart className="h-5 w-5" strokeWidth={2.4} />
            </span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-base font-semibold leading-tight text-ink">
              {HOME_COPY.reflectionCardTitle}
            </h2>
            <p className="mt-1 text-xs font-semibold leading-snug text-ink-soft">
              {HOME_COPY.reflectionCardDesc}
            </p>
            {reflections.length > 0 && (
              <span className="mt-2 inline-block rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-ink-soft">
                {reflections.length} catatan
              </span>
            )}
          </div>
        </Link>

        <Link
          to="/growth"
          className="flex flex-col justify-between rounded-3xl border-[3px] border-ink bg-mint-100 p-4 shadow-[0_4px_0_0_rgba(30,27,58,0.14)] transition hover:-translate-y-0.5 hover:bg-mint-200/80 active:translate-y-[1px]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-white text-emerald-600">
              <Sprout className="h-5 w-5" strokeWidth={2.4} />
            </span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-base font-semibold leading-tight text-ink">
              {HOME_COPY.growthCardTitle}
            </h2>
            <p className="mt-1 text-xs font-semibold leading-snug text-ink-soft">
              {HOME_COPY.growthCardDesc}
            </p>
            {goals.length > 0 && (
              <span className="mt-2 inline-block rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-ink-soft">
                {goals.length} tujuan
              </span>
            )}
          </div>
        </Link>
      </div>

      {/* Privacy & Limits Link */}
      <Link
        to="/privacy"
        className="flex items-center justify-between rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 text-sm font-bold text-ink-soft transition hover:border-ink/30 hover:bg-cream-100 hover:text-ink"
      >
        <span className="inline-flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-lavender-100 text-lavender-600">
            <ShieldCheck size={18} strokeWidth={2.4} />
          </span>
          {HOME_COPY.privacyLink}
        </span>
        <ArrowRight className="h-4 w-4 text-ink-muted" strokeWidth={2.4} />
      </Link>
    </div>
  );
};
