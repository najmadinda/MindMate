import React, { useEffect, useState } from 'react';
import { BellOff, Check, Coffee, Pause, Play, Square, Timer, Wind } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../../components/Mascot';
import { MateHeader } from '../../components/MateHeader';
import { MATE_UI, PAUSE_OPTIONS, REDIRECT_OPTIONS } from '../../content';
import { useAppStore } from '../../store';

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const PausePage: React.FC = () => {
  const navigate = useNavigate();
  const { addReflection, resetDraft } = useAppStore();
  const pauseOption = REDIRECT_OPTIONS.find((o) => o.key === 'PAUSE')!;

  const [activeTimerId, setActiveTimerId] = useState<'breathe' | 'phone' | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [finishedId, setFinishedId] = useState<string | null>(null);
  const [checkedSimple, setCheckedSimple] = useState<Record<string, boolean>>({});

  const hasTimeLeft = remaining > 0;

  useEffect(() => {
    if (!running || activeTimerId === null || !hasTimeLeft) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, activeTimerId, hasTimeLeft]);

  useEffect(() => {
    if (running && activeTimerId !== null && remaining === 0) {
      setRunning(false);
      setFinishedId(activeTimerId);
    }
  }, [running, activeTimerId, remaining]);

  const startTimer = (id: 'breathe' | 'phone', durationSeconds: number) => {
    setFinishedId(null);
    setActiveTimerId(id);
    setRemaining(durationSeconds);
    setRunning(true);
  };

  const stopTimer = () => {
    setRunning(false);
    setActiveTimerId(null);
    setRemaining(0);
    setFinishedId(null);
  };

  const handleFinish = (save: boolean) => {
    stopTimer();
    if (save) {
      addReflection('PAUSE');
    }
    resetDraft();
    navigate(save ? '/reflections' : '/', { replace: true });
  };

  const isBreathActive = activeTimerId === 'breathe' && running;
  const breathCycleSecond = (60 - remaining) % 8;
  const breathLabel =
    breathCycleSecond < 4 ? 'Tarik napas pelan...' : 'Hembuskan perlahan...';

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Redirect" onBack={() => navigate('/mate/redirect')} subLabel="PAUSE" />

      <div className="animate-pop-in flex flex-1 flex-col gap-4 px-4 pt-5">
        {/* Header card */}
        <div className="rounded-4xl border-[3px] border-ink bg-sky-100 px-5 pb-5 pt-5 text-center shadow-[0_6px_0_0_rgba(30,27,58,0.12)]">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-display text-sm font-semibold text-ink">
            <Pause className="h-4 w-4 text-sky-700" strokeWidth={2.5} />
            PAUSE
          </span>

          <div className="mt-3 flex justify-center">
            <Mascot
              mood="breathe"
              size={112}
              className="animate-float-slow"
              bodyColor="#A5D4FF"
              shadowColor="#7DBDF7"
            />
          </div>

          <p className="mt-3 rounded-2xl border border-ink/10 bg-white/90 px-4 py-3 text-sm font-semibold leading-relaxed text-ink">
            {pauseOption.message}
          </p>
        </div>

        {/* Active Timer Panel */}
        {activeTimerId && (
          <section className="animate-pop-in rounded-3xl border-[3px] border-ink bg-white p-5 text-center shadow-soft">
            <p className="text-xs font-extrabold uppercase tracking-wide text-ink-muted">
              {activeTimerId === 'breathe' ? 'Napas pelan 1 menit' : 'Letakkan ponsel 10 menit'}
            </p>

            {activeTimerId === 'breathe' && (
              <div className="my-4 flex flex-col items-center justify-center">
                <div className="relative flex h-28 w-28 items-center justify-center">
                  <div
                    className={`h-24 w-24 rounded-full border-[3px] border-ink bg-mint-200/90 transition-transform ${
                      isBreathActive ? 'animate-breathe-orb' : ''
                    }`}
                  />
                  <span className="absolute font-display text-xl font-semibold text-ink">
                    {formatClock(remaining)}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-ink-soft">
                  {finishedId === 'breathe'
                    ? 'Selesai. Semoga napasmu terasa lebih lega.'
                    : running
                      ? breathLabel
                      : 'Jeda sementara.'}
                </p>
              </div>
            )}

            {activeTimerId === 'phone' && (
              <div className="my-4">
                <p className="font-display text-4xl font-semibold tracking-wider text-ink">
                  {formatClock(remaining)}
                </p>
                <p className="mt-2 text-xs font-semibold text-ink-soft">
                  {finishedId === 'phone'
                    ? 'Waktu jeda selesai. Kamu bisa lanjut pelan-pelan.'
                    : 'Kamu boleh meletakkan ponsel dan beristirahat sebentar.'}
                </p>
              </div>
            )}

            <div className="flex items-center justify-center gap-2.5">
              {remaining > 0 && (
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-ink bg-sky-200 px-4 py-2 text-xs font-extrabold text-ink shadow-[0_2px_0_0_#1E1B3A]"
                >
                  {running ? (
                    <>
                      <Pause className="h-3.5 w-3.5" strokeWidth={2.6} />
                      Jeda
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" strokeWidth={2.6} />
                      Lanjutkan
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={stopTimer}
                className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-ink bg-blush-100 px-4 py-2 text-xs font-extrabold text-ink shadow-[0_2px_0_0_#1E1B3A]"
              >
                <Square className="h-3.5 w-3.5" strokeWidth={2.6} />
                Hentikan timer
              </button>
            </div>
          </section>
        )}

        {/* Pause Options */}
        <div className="flex flex-col gap-2.5">
          {PAUSE_OPTIONS.map((opt) => {
            const Icon =
              opt.id === 'breathe'
                ? Wind
                : opt.id === 'phone'
                  ? Timer
                  : opt.id === 'mute'
                    ? BellOff
                    : Coffee;

            if (opt.hasTimer) {
              const isCurrent = activeTimerId === opt.id;
              return (
                <div
                  key={opt.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border-2 border-ink/15 bg-white p-3.5"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/15 bg-sky-100 text-sky-700">
                      <Icon className="h-5 w-5" strokeWidth={2.3} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-ink">{opt.title}</p>
                      <p className="text-xs font-semibold leading-snug text-ink-soft">
                        {opt.subtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      isCurrent
                        ? stopTimer()
                        : startTimer(opt.id as 'breathe' | 'phone', opt.durationSeconds)
                    }
                    className={`shrink-0 rounded-xl border-2 border-ink px-3 py-2 text-xs font-extrabold text-ink shadow-[0_2px_0_0_#1E1B3A] ${
                      isCurrent ? 'bg-blush-100' : 'bg-butter-200 hover:bg-butter-300'
                    }`}
                  >
                    {isCurrent ? 'Hentikan' : 'Mulai'}
                  </button>
                </div>
              );
            }

            const checked = Boolean(checkedSimple[opt.id]);
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={checked}
                onClick={() =>
                  setCheckedSimple((prev) => ({ ...prev, [opt.id]: !prev[opt.id] }))
                }
                className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition ${
                  checked
                    ? 'border-ink bg-mint-50'
                    : 'border-ink/15 bg-white hover:border-ink/35'
                }`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/15 bg-mint-100 text-emerald-700">
                    <Icon className="h-5 w-5" strokeWidth={2.3} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-ink">{opt.title}</p>
                    <p className="text-xs font-semibold leading-snug text-ink-soft">
                      {opt.subtitle}
                    </p>
                  </div>
                </div>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-ink ${
                    checked ? 'bg-mint-300 text-ink' : 'bg-cream-50'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Equal Save / Finish without saving buttons */}
        <div className="mt-auto grid grid-cols-1 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => handleFinish(true)}
            className="h-12 w-full rounded-2xl border-2 border-ink bg-white px-4 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-50 active:translate-y-[2px]"
          >
            {MATE_UI.saveReflection}
          </button>
          <button
            type="button"
            onClick={() => handleFinish(false)}
            className="h-12 w-full rounded-2xl border-2 border-ink bg-white px-4 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-50 active:translate-y-[2px]"
          >
            {MATE_UI.finishWithoutSaving}
          </button>
        </div>
      </div>
    </div>
  );
};
