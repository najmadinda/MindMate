import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Edit3,
  PauseCircle,
  PlayCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ConfirmModal } from '../components/ConfirmModal';
import { formatDateId } from '../components/DateHelper';
import { Mascot } from '../components/Mascot';
import { GROWTH_UI, isSampleId } from '../content';
import { useAppStore } from '../store';

export const GoalDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { goals, toggleGoalStep, addProgressNote, toggleGoalStatus, deleteGoal } =
    useAppStore();
  const [noteInput, setNoteInput] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const goal = goals.find((g) => g.id === id);

  if (!goal) {
    return (
      <div className="flex flex-col items-center gap-4 px-4 py-10 text-center">
        <Mascot mood="rest" size={108} />
        <h1 className="font-display text-xl font-semibold text-ink">
          Tujuan tidak ditemukan
        </h1>
        <button
          type="button"
          onClick={() => navigate('/growth')}
          className="rounded-2xl border-2 border-ink bg-mint-200 px-5 py-2.5 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A]"
        >
          Kembali ke My Growth
        </button>
      </div>
    );
  }

  const sample = isSampleId(goal.id);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addProgressNote(goal.id, noteInput);
    setNoteInput('');
  };

  const handleDelete = () => {
    setConfirmOpen(false);
    deleteGoal(goal.id);
    navigate('/growth', { replace: true });
  };

  return (
    <div className="flex flex-col gap-4 px-4 pb-8 pt-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/growth')}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Kembali</span>
        </button>
        <div className="flex items-center gap-1.5">
          {sample && (
            <span className="rounded-full border border-amber-400 bg-butter-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
              {GROWTH_UI.sampleLabel}
            </span>
          )}
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${
              goal.status === 'active'
                ? 'border-emerald-400 bg-mint-100 text-emerald-900'
                : 'border-ink/25 bg-cream-100 text-ink-soft'
            }`}
          >
            {goal.status === 'active' ? GROWTH_UI.activeSection : GROWTH_UI.pausedSection}
          </span>
        </div>
      </div>

      {/* Header card */}
      <section className="rounded-4xl border-[3px] border-ink bg-mint-100 p-5 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
        <h1 className="font-display text-2xl font-semibold leading-tight text-ink">
          {goal.title}
        </h1>
        {goal.why && (
          <p className="mt-2 rounded-2xl bg-white/85 px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-ink-soft">
            {goal.why}
          </p>
        )}
        <p className="mt-2.5 text-[11px] font-bold text-ink-soft">{GROWTH_UI.reminder}</p>
      </section>

      {/* Action buttons: Edit / Pause / Delete */}
      <div className="grid grid-cols-3 gap-2">
        <Link
          to={`/growth/${goal.id}/edit`}
          className="flex items-center justify-center gap-1.5 rounded-2xl border-2 border-ink/15 bg-white px-2 py-2.5 text-xs font-extrabold text-ink transition hover:border-ink"
        >
          <Edit3 className="h-3.5 w-3.5" strokeWidth={2.4} />
          <span>{GROWTH_UI.detail.editButton}</span>
        </Link>
        <button
          type="button"
          onClick={() => toggleGoalStatus(goal.id)}
          className="flex items-center justify-center gap-1.5 rounded-2xl border-2 border-ink/15 bg-butter-50 px-2 py-2.5 text-xs font-extrabold text-ink transition hover:border-ink"
        >
          {goal.status === 'active' ? (
            <>
              <PauseCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
              <span>{GROWTH_UI.detail.pauseButton}</span>
            </>
          ) : (
            <>
              <PlayCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
              <span>{GROWTH_UI.detail.resumeButton}</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="flex items-center justify-center gap-1.5 rounded-2xl border-2 border-rose-200 bg-blush-50 px-2 py-2.5 text-xs font-extrabold text-rose-800 transition hover:border-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={2.4} />
          <span>{GROWTH_UI.detail.deleteButton}</span>
        </button>
      </div>

      {/* Pathways: Small steps (checkboxes only — NO percentage bar!) */}
      <section className="rounded-3xl border-2 border-ink/15 bg-sky-50 p-4">
        <h2 className="font-display text-base font-semibold text-ink">
          {GROWTH_UI.sections.pathways.title} — {GROWTH_UI.sections.pathways.stepsLabel}
        </h2>

        {goal.steps.length === 0 ? (
          <p className="mt-2 text-xs font-semibold text-ink-muted">
            Belum ada langkah kecil. Kamu bisa menambahkannya lewat tombol Ubah.
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-2">
            {goal.steps.map((step) => (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => toggleGoalStep(goal.id, step.id)}
                  aria-pressed={step.done}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left transition ${
                    step.done
                      ? 'border-ink/25 bg-mint-50'
                      : 'border-ink/15 bg-white hover:border-ink/40'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-ink transition ${
                      step.done ? 'bg-mint-300 text-ink' : 'bg-cream-50'
                    }`}
                    aria-hidden="true"
                  >
                    {step.done && <Check className="h-3.5 w-3.5" strokeWidth={3.2} />}
                  </span>
                  <span
                    className={`text-sm font-bold leading-snug ${
                      step.done ? 'text-ink-muted line-through' : 'text-ink'
                    }`}
                  >
                    {step.text}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {(goal.obstacle || goal.alternative) && (
          <div className="mt-3 flex flex-col gap-2 border-t border-ink/10 pt-3">
            {goal.obstacle && (
              <div className="rounded-2xl bg-white/80 p-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
                  {GROWTH_UI.sections.pathways.obstacleLabel}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{goal.obstacle}</p>
              </div>
            )}
            {goal.alternative && (
              <div className="rounded-2xl bg-white/80 p-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
                  {GROWTH_UI.sections.pathways.alternativeLabel}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{goal.alternative}</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Agency */}
      {(goal.motivation || goal.strengths) && (
        <section className="rounded-3xl border-2 border-ink/15 bg-lavender-50 p-4">
          <h2 className="font-display text-base font-semibold text-ink">
            {GROWTH_UI.sections.agency.title}
          </h2>
          <div className="mt-2.5 flex flex-col gap-2">
            {goal.motivation && (
              <div className="rounded-2xl bg-white/85 p-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
                  {GROWTH_UI.sections.agency.motivationLabel}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{goal.motivation}</p>
              </div>
            )}
            {goal.strengths && (
              <div className="rounded-2xl bg-white/85 p-3">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
                  {GROWTH_UI.sections.agency.strengthsLabel}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{goal.strengths}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Progress notes */}
      <section className="rounded-3xl border-2 border-ink/15 bg-white p-4">
        <h2 className="font-display text-base font-semibold text-ink">
          {GROWTH_UI.detail.progressNotesTitle}
        </h2>
        <form onSubmit={handleAddNote} className="mt-2.5 flex flex-col gap-2">
          <textarea
            rows={2}
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder={GROWTH_UI.detail.progressNotePlaceholder}
            className="w-full resize-none rounded-2xl border-2 border-ink/15 bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={!noteInput.trim()}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-butter-200 px-4 text-xs font-extrabold text-ink shadow-[0_2px_0_0_#1E1B3A] transition hover:bg-butter-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
          >
            <Plus className="h-4 w-4" strokeWidth={2.6} />
            <span>{GROWTH_UI.detail.addNoteButton}</span>
          </button>
        </form>

        {goal.progressNotes.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {goal.progressNotes.map((n) => (
              <li
                key={n.id}
                className="rounded-2xl border border-ink/10 bg-cream-50 px-3.5 py-2.5"
              >
                <p className="text-[11px] font-bold text-ink-muted">
                  {formatDateId(n.date, true)}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">{n.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmModal
        open={confirmOpen}
        title={GROWTH_UI.detail.deleteConfirmTitle}
        body={GROWTH_UI.detail.deleteConfirmBody}
        primaryLabel={GROWTH_UI.detail.cancel}
        secondaryLabel={GROWTH_UI.detail.confirmDelete}
        secondaryTone="danger"
        onPrimary={() => setConfirmOpen(false)}
        onSecondary={handleDelete}
        onClose={() => setConfirmOpen(false)}
      />
    </div>
  );
};
