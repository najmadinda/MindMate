import React, { useMemo, useState } from 'react';
import { ArrowRight, BookHeart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { formatDateId } from '../components/DateHelper';
import { Mascot } from '../components/Mascot';
import {
  CHOICE_DISPLAY,
  NOTICE_CONTENT,
  REFLECTIONS_UI,
  isSampleId,
} from '../content';
import { useAppStore } from '../store';
import type { ChoiceType } from '../types';

const CHOICE_BADGE_STYLE: Record<ChoiceType, string> = {
  GROW: 'bg-mint-100 border-emerald-400 text-emerald-900',
  PAUSE: 'bg-sky-100 border-sky-400 text-sky-900',
  LETGO: 'bg-peach-100 border-orange-400 text-orange-900',
};

export const ReflectionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { reflections, resetDraft } = useAppStore();
  const [filter, setFilter] = useState<string>('ALL');

  const filters = [
    { key: 'ALL', label: REFLECTIONS_UI.allFilter },
    ...NOTICE_CONTENT.emotions.map((e) => ({ key: e, label: e })),
    { key: 'SKIPPED', label: REFLECTIONS_UI.skippedFilter },
  ];

  const filtered = useMemo(() => {
    const sorted = [...reflections].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    if (filter === 'ALL') return sorted;
    if (filter === 'SKIPPED') return sorted.filter((r) => !r.emotion);
    return sorted.filter((r) => r.emotion === filter);
  }, [reflections, filter]);

  const handleOpenMate = () => {
    resetDraft();
    navigate('/mate/notice');
  };

  return (
    <div className="flex flex-col gap-4 px-4 pb-6 pt-4">
      <section className="rounded-4xl border-[3px] border-ink bg-sky-100 px-5 py-4 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-white text-sky-700">
            <BookHeart className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <div>
            <h1 className="font-display text-2xl font-semibold leading-tight text-ink">
              {REFLECTIONS_UI.title}
            </h1>
            <p className="text-xs font-semibold text-ink-soft">{REFLECTIONS_UI.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Emotion filter chips */}
      {reflections.length > 0 && (
        <div
          className="phone-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
          role="group"
          aria-label="Filter emosi"
        >
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.key)}
                className={`shrink-0 rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? 'border-ink bg-lavender-200 text-ink shadow-[0_2px_0_0_#1E1B3A]'
                    : 'border-ink/15 bg-white text-ink-soft hover:border-ink/35'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Empty state */}
      {reflections.length === 0 ? (
        <div className="flex flex-col items-center rounded-4xl border-2 border-dashed border-ink/20 bg-white px-5 py-8 text-center">
          <Mascot mood="rest" size={118} className="animate-float-slow" />
          <h2 className="mt-3 font-display text-xl font-semibold text-ink">
            {REFLECTIONS_UI.emptyTitle}
          </h2>
          <p className="mt-1.5 max-w-[260px] text-sm font-semibold leading-relaxed text-ink-soft">
            {REFLECTIONS_UI.emptyBody}
          </p>
          <button
            type="button"
            onClick={handleOpenMate}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-butter-200 px-5 py-3 font-display text-sm font-semibold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-butter-300 active:translate-y-[2px]"
          >
            <span>{REFLECTIONS_UI.startMateCta}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center rounded-4xl border-2 border-dashed border-ink/20 bg-white px-5 py-7 text-center">
          <Mascot mood="think" size={96} />
          <h2 className="mt-2 font-display text-lg font-semibold text-ink">
            {REFLECTIONS_UI.emptyFilteredTitle}
          </h2>
          <p className="mt-1 text-xs font-semibold text-ink-soft">
            {REFLECTIONS_UI.emptyFilteredBody}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((item) => {
            const sample = isSampleId(item.id);
            const choiceMeta = CHOICE_DISPLAY[item.choice];
            return (
              <Link
                key={item.id}
                to={`/reflections/${item.id}`}
                className="group rounded-3xl border-2 border-ink/15 bg-white p-4 shadow-soft transition hover:border-ink hover:-translate-y-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-ink-muted">
                    {formatDateId(item.createdAt, true)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {sample && (
                      <span className="rounded-full border border-amber-400 bg-butter-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                        {REFLECTIONS_UI.sampleLabel}
                      </span>
                    )}
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${CHOICE_BADGE_STYLE[item.choice]}`}
                    >
                      {choiceMeta.label}
                    </span>
                  </div>
                </div>

                <h2 className="mt-2 font-display text-base font-semibold leading-snug text-ink">
                  {item.emotion || 'Perasaan dilewati'}
                </h2>

                <p className="mt-1 line-clamp-2 text-xs font-semibold leading-relaxed text-ink-soft">
                  {item.trigger || item.note || 'Pemicu dilewati'}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-ink/5 pt-2.5 text-xs font-bold text-lavender-600">
                  <span>Lihat detail</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" strokeWidth={2.6} />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
