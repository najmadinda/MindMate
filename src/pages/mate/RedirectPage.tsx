import React from 'react';
import { ArrowRight, Feather, Pause, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MateHeader } from '../../components/MateHeader';
import { REDIRECT_OPTIONS, REDIRECT_UI } from '../../content';
import { useAppStore } from '../../store';
import type { ChoiceType } from '../../types';

const CARD_STYLE: Record<
  'mint' | 'sky' | 'peach',
  { card: string; iconBg: string }
> = {
  mint: { card: 'bg-mint-100 hover:bg-mint-200/80', iconBg: 'bg-white text-emerald-700' },
  sky: { card: 'bg-sky-100 hover:bg-sky-200/80', iconBg: 'bg-white text-sky-700' },
  peach: { card: 'bg-peach-100 hover:bg-peach-200/80', iconBg: 'bg-white text-orange-700' },
};

const ICONS: Record<ChoiceType, React.FC<{ className?: string; strokeWidth?: number }>> = {
  GROW: Sprout,
  PAUSE: Pause,
  LETGO: Feather,
};

export const RedirectPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateDraft } = useAppStore();

  const handleChoose = (choice: ChoiceType, route: string) => {
    updateDraft({ choice });
    navigate(route);
  };

  return (
    <div className="flex min-h-full flex-col pb-6">
      <MateHeader currentStage="Redirect" onBack={() => navigate('/mate/insight')} />

      <div className="animate-pop-in flex flex-1 flex-col gap-4 px-4 pt-5">
        <div>
          <h1 className="font-display text-2xl font-semibold leading-tight text-ink">
            {REDIRECT_UI.title}
          </h1>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-ink-soft">
            {REDIRECT_UI.subtitle}
          </p>
        </div>

        {/* Three strictly equal choice cards — no recommended label, no pre-selection */}
        <div className="flex flex-col gap-3">
          {REDIRECT_OPTIONS.map((option) => {
            const Icon = ICONS[option.key];
            const style = CARD_STYLE[option.tone];
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => handleChoose(option.key, option.route)}
                className={`group flex w-full items-center gap-4 rounded-3xl border-[3px] border-ink p-4 text-left shadow-[0_4px_0_0_rgba(30,27,58,0.14)] transition active:translate-y-[2px] ${style.card}`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink ${style.iconBg}`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.5} />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-semibold tracking-tight text-ink">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-sm font-bold leading-snug text-ink-soft">
                    {option.description}
                  </span>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-ink transition group-hover:translate-x-0.5"
                  strokeWidth={2.6}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
