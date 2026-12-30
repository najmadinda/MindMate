import React, { useEffect } from 'react';
import { Mascot } from './Mascot';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  body: string;
  primaryLabel: string;
  secondaryLabel: string;
  equalWeight?: boolean;
  secondaryTone?: 'default' | 'danger';
  showMascot?: boolean;
  onPrimary: () => void;
  onSecondary: () => void;
  onClose: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  body,
  primaryLabel,
  secondaryLabel,
  equalWeight = false,
  secondaryTone = 'default',
  showMascot = false,
  onPrimary,
  onSecondary,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-pop-in w-full max-w-[342px] rounded-3xl border-[3px] border-ink bg-cream-50 p-5 shadow-[0_8px_0_0_rgba(30,27,58,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        {showMascot && (
          <div className="mb-2 flex justify-center">
            <Mascot mood="listen" size={82} />
          </div>
        )}
        <h2
          id="confirm-modal-title"
          className="text-center font-display text-xl font-semibold text-ink"
        >
          {title}
        </h2>
        <p className="mt-2 text-center text-sm leading-relaxed text-ink-soft">{body}</p>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onPrimary}
            className={
              equalWeight
                ? 'w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-50 active:translate-y-[2px]'
                : 'w-full rounded-2xl border-2 border-ink bg-lavender-500 px-4 py-3 text-sm font-extrabold text-white shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-600 active:translate-y-[2px]'
            }
          >
            {primaryLabel}
          </button>
          <button
            type="button"
            onClick={onSecondary}
            className={
              equalWeight
                ? 'w-full rounded-2xl border-2 border-ink bg-white px-4 py-3 text-sm font-extrabold text-ink shadow-[0_3px_0_0_#1E1B3A] transition hover:bg-lavender-50 active:translate-y-[2px]'
                : secondaryTone === 'danger'
                  ? 'w-full rounded-2xl border-2 border-rose-300 bg-blush-100 px-4 py-3 text-sm font-extrabold text-rose-900 transition hover:bg-blush-200 active:translate-y-[1px]'
                  : 'w-full rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 text-sm font-bold text-ink-soft transition hover:border-ink/30 active:translate-y-[1px]'
            }
          >
            {secondaryLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
