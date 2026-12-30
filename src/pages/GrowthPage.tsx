import React from 'react';
import { ArrowRight, Plus, Sprout } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Mascot';
import { GROWTH_UI, isSampleId } from '../content';
import { useAppStore } from '../store';
import type { Goal } from '../types';

export const GrowthPage: React.FC = () => {
  const navigate = useNavigate();
  const { goals, setGrowHintPriority } = useAppStore();

  const activeGoals = goals.filter((g) => g.status === 'active');
  const pausedGoals = goals.filter((g) => g.status === 'paused');

  const handleAdd = () => {
    setGrowHintPriority(undefined);
    navigate('/growth/new');
  };

  const renderCard = (goal: Goal) => {
    const sample = isSampleId(goal.id);
    return (
      <Link
        key={goal.id}
        to={`/growth/${goal.id}`}
        className={`group rounded-3xl border-2 p-4 shadow-soft transition hover:-translate-y-0.5 ${
          goal.status === 'active'
            ? 'border-ink/15 bg-white hover:border-ink'
            : 'border-dashed border-ink/25 bg-cream-100/80 hover:border-ink'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${
              goal.status === 'active'
                ? 'border-emerald-400 bg-mint-100 text-emerald-900'
                : 'border-ink/20 bg-white text-ink-soft'
            }`}
          >
            {goal.status === 'active' ? GROWTH_UI.activeSection : GROWTH_UI.pausedSection}
          </span>
          {sample && (
            <span className="rounded-full border border-amber-400 bg-butter-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
              {GROWTH_UI.sampleLabel}
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
          {goal.title}
        </h3>

        {goal.why && (
          <p className="mt-1 line-clamp-2 text-xs font-semibold leading-relaxed text-ink-soft">
            {goal.why}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between border-t border-ink/5 pt-2.5 text-xs font-bold text-ink-soft">
          <span>
            {goal.steps.length > 0
              ? `${goal.steps.length} langkah kecil`
              : 'Belum ada langkah kecil'}
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-700">
            Buka
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" strokeWidth={2.6} />
          </span>
        </div>
      </Link>
    );
  };

  return (
    <div className="flex flex-col gap-4 px-4 pb-6 pt-4">
      <section className="rounded-4xl border-[3px] border-ink bg-mint-100 px-5 py-4 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-white text-emerald-700">
              <Sprout className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <h1 className="font-display text-2xl font-semibold text-ink">
              {GROWTH_UI.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 rounded-2xl border-2 border-ink bg-white px-3 py-2 text-xs font-extrabold text-ink shadow-[0_2px_0_0_#1E1B3A] transition hover:bg-butter-100 active:translate-y-[1px]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.8} />
            <span>Tambah</span>
          </button>
        </div>

        <p className="mt-3 rounded-2xl border border-ink/10 bg-white/85 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-ink-soft">
          {GROWTH_UI.reminder}
        </p>
      </section>

      {goals.length === 0 ? (
        <div className="flex flex-col items-center rounded-4xl border-2 border-dashed border-ink/20 bg-white px-5 py-8 text-center">
          <Mascot
            mood="grow"
            size={118}
            className="animate-float-slow"
            bodyColor="#9CE8C6"
            shadowColor="#6FD6A8"
          />
          <h2 className="mt-3 font-display text-xl font-semibold text-ink">
            {GROWTH_UI.emptyTitle}
          </h2>
          <p className="mt-1.5 max-w-[260px] text-sm font-semibold leading-relaxed text-ink-soft">
            {GROWTH_UI.emptyBody}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-mint-300 px-5 py-3 font-display text-sm font-semibold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-mint-400 active:translate-y-[2px]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.8} />
            <span>{GROWTH_UI.addButton}</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {activeGoals.length > 0 && (
            <section>
              <h2 className="mb-2.5 px-1 font-display text-base font-semibold text-ink">
                {GROWTH_UI.activeSection} ({activeGoals.length})
              </h2>
              <div className="flex flex-col gap-2.5">{activeGoals.map(renderCard)}</div>
            </section>
          )}

          {pausedGoals.length > 0 && (
            <section>
              <h2 className="mb-2.5 px-1 font-display text-base font-semibold text-ink-soft">
                {GROWTH_UI.pausedSection} ({pausedGoals.length})
              </h2>
              <div className="flex flex-col gap-2.5">{pausedGoals.map(renderCard)}</div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
