import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Database, ShieldCheck, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ConfirmModal } from '../components/ConfirmModal';
import { PRIVACY_CONTENT } from '../content';
import { useAppStore } from '../store';

export const PrivacyPage: React.FC = () => {
  const navigate = useNavigate();
  const { loadSampleData, resetAllData, reflections, goals } = useAppStore();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleLoadSample = () => {
    loadSampleData();
    setFeedback(PRIVACY_CONTENT.sampleDone);
  };

  const handleDeleteAll = () => {
    setConfirmOpen(false);
    resetAllData();
    setFeedback(PRIVACY_CONTENT.deleteDone);
    navigate('/onboarding', { replace: true });
  };

  return (
    <div className="flex flex-col gap-4 px-4 pb-8 pt-3">
      <div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30 active:translate-y-[1px]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Kembali</span>
        </button>
      </div>

      <section className="rounded-4xl border-[3px] border-ink bg-lavender-100 p-5 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-white text-lavender-600">
            <ShieldCheck className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <h1 className="font-display text-2xl font-semibold text-ink">
            {PRIVACY_CONTENT.title}
          </h1>
        </div>
        <p className="mt-2.5 text-xs font-semibold text-ink-soft">
          Tersimpan lokal saat ini: {reflections.length} refleksi dan {goals.length} tujuan.
        </p>
      </section>

      <div className="flex flex-col gap-2.5">
        {PRIVACY_CONTENT.sections.map((section, idx) => {
          const tones = ['bg-cream-50', 'bg-sky-50', 'bg-mint-50', 'bg-butter-50'];
          return (
            <div
              key={section.title}
              className={`rounded-3xl border-2 border-ink/10 p-4 ${tones[idx % tones.length]}`}
            >
              <h2 className="font-display text-base font-semibold text-ink">{section.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{section.body}</p>
            </div>
          );
        })}
      </div>

      {feedback && (
        <div
          role="status"
          className="animate-pop-in flex items-center gap-2 rounded-2xl border-2 border-ink bg-mint-100 px-3.5 py-2.5 text-xs font-bold text-ink"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" strokeWidth={2.5} />
          <span>{feedback}</span>
        </div>
      )}

      {/* Demo Data */}
      <div className="rounded-3xl border-2 border-ink/15 bg-white p-4">
        <p className="text-xs font-semibold leading-relaxed text-ink-soft">
          {PRIVACY_CONTENT.sampleHint}
        </p>
        <button
          type="button"
          onClick={handleLoadSample}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-butter-200 px-4 py-3 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-butter-300 active:translate-y-[2px]"
        >
          <Database className="h-4 w-4" strokeWidth={2.5} />
          <span>{PRIVACY_CONTENT.sampleButton}</span>
        </button>
      </div>

      {/* Delete All Data */}
      <div className="rounded-3xl border-2 border-rose-200 bg-blush-50 p-4">
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-400 bg-white px-4 py-3 text-sm font-extrabold text-rose-800 shadow-[0_3px_0_0_rgba(190,18,60,0.2)] transition hover:bg-blush-100 active:translate-y-[2px]"
        >
          <Trash2 className="h-4 w-4" strokeWidth={2.5} />
          <span>{PRIVACY_CONTENT.deleteAllButton}</span>
        </button>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title={PRIVACY_CONTENT.deleteConfirmTitle}
        body={PRIVACY_CONTENT.deleteConfirmBody}
        primaryLabel={PRIVACY_CONTENT.deleteConfirmNo}
        secondaryLabel={PRIVACY_CONTENT.deleteConfirmYes}
        secondaryTone="danger"
        onPrimary={() => setConfirmOpen(false)}
        onSecondary={handleDeleteAll}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
};
