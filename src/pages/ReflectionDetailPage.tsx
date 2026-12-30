import React, { useState } from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { ConfirmModal } from '../components/ConfirmModal';
import { formatDateId } from '../components/DateHelper';
import { Mascot } from '../components/Mascot';
import {
  CHOICE_DISPLAY,
  INSIGHT_CONTENT,
  REFLECTIONS_UI,
  buildInsightSentences,
  isSampleId,
} from '../content';
import { useAppStore } from '../store';

export const ReflectionDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { reflections, deleteReflection } = useAppStore();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const item = reflections.find((r) => r.id === id);

  if (!item) {
    return (
      <div className="flex flex-col items-center gap-4 px-4 py-10 text-center">
        <Mascot mood="rest" size={108} />
        <h1 className="font-display text-xl font-semibold text-ink">
          Refleksi tidak ditemukan
        </h1>
        <button
          type="button"
          onClick={() => navigate('/reflections')}
          className="rounded-2xl border-2 border-ink bg-lavender-200 px-5 py-2.5 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A]"
        >
          Kembali ke My Reflection
        </button>
      </div>
    );
  }

  const sample = isSampleId(item.id);
  const sentences = buildInsightSentences(item);
  const choiceMeta = CHOICE_DISPLAY[item.choice];

  const handleDelete = () => {
    setConfirmOpen(false);
    deleteReflection(item.id);
    navigate('/reflections', { replace: true });
  };

  const rows: { label: string; value: string; note?: string; bg: string }[] = [
    {
      label: INSIGHT_CONTENT.cards.saw,
      value: item.trigger || INSIGHT_CONTENT.skippedLabel,
      note: item.note,
      bg: 'bg-butter-50',
    },
    {
      label: INSIGHT_CONTENT.cards.felt,
      value: item.emotion || INSIGHT_CONTENT.skippedLabel,
      bg: 'bg-blush-50',
    },
    {
      label: 'Q1. Benar-benar tertinggal?',
      value: item.q1 || INSIGHT_CONTENT.skippedLabel,
      bg: 'bg-sky-50',
    },
    {
      label: 'Q2. Memang diinginkan?',
      value: item.q2 || INSIGHT_CONTENT.skippedLabel,
      bg: 'bg-sky-50',
    },
    {
      label: INSIGHT_CONTENT.cards.matters,
      value: item.q3 || INSIGHT_CONTENT.skippedLabel,
      note: item.q3Note,
      bg: 'bg-mint-50',
    },
  ];

  return (
    <div className="flex flex-col gap-4 px-4 pb-8 pt-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/reflections')}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Kembali</span>
        </button>
        {sample && (
          <span className="rounded-full border border-amber-400 bg-butter-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
            {REFLECTIONS_UI.sampleLabel}
          </span>
        )}
      </div>

      <section className="rounded-4xl border-[3px] border-ink bg-lavender-100 p-5 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
        <p className="text-xs font-bold text-ink-soft">
          {formatDateId(item.createdAt, true)}
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-ink">
          {item.emotion || 'Refleksi tanpa label emosi'}
        </h1>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1">
          <span className="font-display text-xs font-semibold text-ink">
            {choiceMeta.label}
          </span>
          <span className="text-xs font-semibold text-ink-soft">
            — {choiceMeta.description}
          </span>
        </div>
      </section>

      {/* Response summary */}
      <section className="rounded-3xl border-2 border-ink/15 bg-white p-4">
        <h2 className="font-display text-sm font-semibold text-ink">
          {INSIGHT_CONTENT.cards.response}
        </h2>
        <div className="mt-2 flex flex-col gap-2">
          {sentences.map((s, idx) => (
            <p
              key={idx}
              className="rounded-2xl bg-lavender-50 px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-ink"
            >
              {s}
            </p>
          ))}
        </div>
      </section>

      {/* Detailed answers */}
      <div className="flex flex-col gap-2.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`rounded-2xl border-2 border-ink/10 p-3.5 ${row.bg}`}
          >
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
              {row.label}
            </p>
            <p className="mt-1 text-sm font-bold text-ink">{row.value}</p>
            {row.note && (
              <p className="mt-1.5 rounded-xl bg-white/85 px-3 py-2 text-xs font-semibold text-ink-soft">
                “{row.note}”
              </p>
            )}
          </div>
        ))}

        {item.choice === 'LETGO' && item.meaningfulNote && (
          <div className="rounded-2xl border-2 border-ink/10 bg-peach-50 p-3.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
              Hal yang lebih bermakna buatku
            </p>
            <p className="mt-1 text-sm font-bold text-ink">{item.meaningfulNote}</p>
          </div>
        )}
      </div>

      {/* Delete button */}
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-300 bg-blush-50 px-4 py-3 text-sm font-extrabold text-rose-800 transition hover:bg-blush-100"
      >
        <Trash2 className="h-4 w-4" strokeWidth={2.4} />
        <span>{REFLECTIONS_UI.deleteButton}</span>
      </button>

      <ConfirmModal
        open={confirmOpen}
        title={REFLECTIONS_UI.deleteConfirmTitle}
        body={REFLECTIONS_UI.deleteConfirmBody}
        primaryLabel={REFLECTIONS_UI.cancel}
        secondaryLabel={REFLECTIONS_UI.confirmDelete}
        secondaryTone="danger"
        onPrimary={() => setConfirmOpen(false)}
        onSecondary={handleDelete}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
};
