import React, { useState } from 'react';
import { ArrowLeft, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { GROWTH_UI } from '../content';
import { useAppStore } from '../store';
import type { GoalStep } from '../types';

function makeStepId(): string {
  return `step-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const GoalFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { goals, addGoal, updateGoal, growHintPriority, setGrowHintPriority } = useAppStore();

  const existing = id ? goals.find((g) => g.id === id) : undefined;
  const isEdit = Boolean(existing);

  const [title, setTitle] = useState(existing?.title ?? '');
  const [why, setWhy] = useState(existing?.why ?? '');
  const [steps, setSteps] = useState<GoalStep[]>(
    existing?.steps.length
      ? existing.steps
      : [{ id: makeStepId(), text: '', done: false }],
  );
  const [obstacle, setObstacle] = useState(existing?.obstacle ?? '');
  const [alternative, setAlternative] = useState(existing?.alternative ?? '');
  const [motivation, setMotivation] = useState(existing?.motivation ?? '');
  const [strengths, setStrengths] = useState(existing?.strengths ?? '');
  const [titleError, setTitleError] = useState('');

  const handleStepText = (stepId: string, value: string) => {
    setSteps((prev) => prev.map((s) => (s.id === stepId ? { ...s, text: value } : s)));
  };

  const handleAddStep = () => {
    setSteps((prev) => [...prev, { id: makeStepId(), text: '', done: false }]);
  };

  const handleRemoveStep = (stepId: string) => {
    setSteps((prev) =>
      prev.length <= 1
        ? [{ id: makeStepId(), text: '', done: false }]
        : prev.filter((s) => s.id !== stepId),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError(GROWTH_UI.sections.goals.titleRequired);
      return;
    }

    const payload = {
      title: trimmedTitle,
      why: why.trim() || undefined,
      steps: steps
        .map((s) => ({ ...s, text: s.text.trim() }))
        .filter((s) => s.text.length > 0),
      obstacle: obstacle.trim() || undefined,
      alternative: alternative.trim() || undefined,
      motivation: motivation.trim() || undefined,
      strengths: strengths.trim() || undefined,
    };

    if (isEdit && existing) {
      updateGoal(existing.id, payload);
      navigate(`/growth/${existing.id}`, { replace: true });
    } else {
      const created = addGoal(payload);
      setGrowHintPriority(undefined);
      navigate(`/growth/${created.id}`, { replace: true });
    }
  };

  const s = GROWTH_UI.sections;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-4 pb-8 pt-3" noValidate>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(isEdit && existing ? `/growth/${existing.id}` : '/growth')}
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink/10 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink/30"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Kembali</span>
        </button>
      </div>

      <div>
        <h1 className="font-display text-2xl font-semibold text-ink">
          {isEdit ? GROWTH_UI.formTitleEdit : GROWTH_UI.formTitleNew}
        </h1>
        <p className="mt-1 text-xs font-semibold text-ink-soft">{GROWTH_UI.reminder}</p>
      </div>

      {/* Hint from GROW Q3 priority (does NOT auto-fill the title) */}
      {!isEdit && growHintPriority && (
        <div className="flex items-start gap-2.5 rounded-2xl border-2 border-ink bg-butter-100 p-3.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" strokeWidth={2.5} />
          <p className="text-xs font-bold leading-relaxed text-ink">
            {GROWTH_UI.growHintLabel}{' '}
            <span className="highlight-pill bg-white">{growHintPriority}</span>
          </p>
        </div>
      )}

      {/* Section 1: Goals */}
      <section className="rounded-3xl border-[3px] border-ink bg-mint-50 p-4 shadow-[0_4px_0_0_rgba(30,27,58,0.1)]">
        <span className="inline-block rounded-full border border-ink/20 bg-mint-200 px-3 py-0.5 font-display text-xs font-semibold text-ink">
          {s.goals.title}
        </span>

        <div className="mt-3">
          <label htmlFor="goal-title" className="block text-sm font-extrabold text-ink">
            {s.goals.titleLabel} <span className="text-rose-600">*</span>
          </label>
          <input
            id="goal-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (titleError) setTitleError('');
            }}
            placeholder={s.goals.titlePlaceholder}
            aria-invalid={Boolean(titleError)}
            className="mt-1.5 w-full rounded-2xl border-2 border-ink/20 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
          {titleError && (
            <p role="alert" className="mt-1.5 text-xs font-bold text-rose-700">
              {titleError}
            </p>
          )}
        </div>

        <div className="mt-3.5">
          <label htmlFor="goal-why" className="block text-sm font-extrabold text-ink">
            {s.goals.whyLabel}
          </label>
          <textarea
            id="goal-why"
            rows={2}
            value={why}
            onChange={(e) => setWhy(e.target.value)}
            placeholder={s.goals.whyPlaceholder}
            className="mt-1.5 w-full resize-none rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
        </div>
      </section>

      {/* Section 2: Pathways */}
      <section className="rounded-3xl border-[3px] border-ink bg-sky-50 p-4 shadow-[0_4px_0_0_rgba(30,27,58,0.1)]">
        <span className="inline-block rounded-full border border-ink/20 bg-sky-200 px-3 py-0.5 font-display text-xs font-semibold text-ink">
          {s.pathways.title}
        </span>

        <div className="mt-3">
          <p className="text-sm font-extrabold text-ink">{s.pathways.stepsLabel}</p>
          <div className="mt-2 flex flex-col gap-2">
            {steps.map((step, idx) => (
              <div key={step.id} className="flex items-center gap-2">
                <input
                  type="text"
                  value={step.text}
                  onChange={(e) => handleStepText(step.id, e.target.value)}
                  placeholder={`${s.pathways.stepPlaceholder} (${idx + 1})`}
                  aria-label={`Langkah kecil ${idx + 1}`}
                  className="min-w-0 flex-1 rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveStep(step.id)}
                  aria-label={`Hapus langkah ${idx + 1}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink/10 bg-white text-ink-muted transition hover:border-rose-300 hover:bg-blush-50 hover:text-rose-700"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={2.3} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddStep}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl border-2 border-dashed border-ink/30 bg-white/80 px-3.5 py-2 text-xs font-extrabold text-ink transition hover:border-ink hover:bg-white"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
            <span>{s.pathways.addStepButton}</span>
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="goal-obstacle" className="block text-sm font-extrabold text-ink">
            {s.pathways.obstacleLabel}
          </label>
          <textarea
            id="goal-obstacle"
            rows={2}
            value={obstacle}
            onChange={(e) => setObstacle(e.target.value)}
            placeholder={s.pathways.obstaclePlaceholder}
            className="mt-1.5 w-full resize-none rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
        </div>

        <div className="mt-3.5">
          <label htmlFor="goal-alternative" className="block text-sm font-extrabold text-ink">
            {s.pathways.alternativeLabel}
          </label>
          <textarea
            id="goal-alternative"
            rows={2}
            value={alternative}
            onChange={(e) => setAlternative(e.target.value)}
            placeholder={s.pathways.alternativePlaceholder}
            className="mt-1.5 w-full resize-none rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
        </div>
      </section>

      {/* Section 3: Agency */}
      <section className="rounded-3xl border-[3px] border-ink bg-lavender-50 p-4 shadow-[0_4px_0_0_rgba(30,27,58,0.1)]">
        <span className="inline-block rounded-full border border-ink/20 bg-lavender-200 px-3 py-0.5 font-display text-xs font-semibold text-ink">
          {s.agency.title}
        </span>

        <div className="mt-3">
          <label htmlFor="goal-motivation" className="block text-sm font-extrabold text-ink">
            {s.agency.motivationLabel}
          </label>
          <textarea
            id="goal-motivation"
            rows={2}
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            placeholder={s.agency.motivationPlaceholder}
            className="mt-1.5 w-full resize-none rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
        </div>

        <div className="mt-3.5">
          <label htmlFor="goal-strengths" className="block text-sm font-extrabold text-ink">
            {s.agency.strengthsLabel}
          </label>
          <textarea
            id="goal-strengths"
            rows={2}
            value={strengths}
            onChange={(e) => setStrengths(e.target.value)}
            placeholder={s.agency.strengthsPlaceholder}
            className="mt-1.5 w-full resize-none rounded-2xl border-2 border-ink/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
        </div>
      </section>

      <button
        type="submit"
        className="h-12 w-full rounded-2xl border-2 border-ink bg-lavender-500 px-5 font-display text-base font-semibold text-white shadow-[0_4px_0_0_#1E1B3A] transition hover:bg-lavender-600 active:translate-y-[2px]"
      >
        {GROWTH_UI.saveGoal}
      </button>
    </form>
  );
};
