import React from 'react';
import { ArrowLeft, ExternalLink, HeartHandshake, Hospital, PhoneCall } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Mascot';
import { SUPPORT_CONTENT } from '../content';

export const SupportPage: React.FC = () => {
  const navigate = useNavigate();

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

      {/* Header card */}
      <section className="rounded-4xl border-[3px] border-ink bg-blush-100 px-5 pb-5 pt-4 shadow-[0_5px_0_0_rgba(30,27,58,0.12)]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-ink-soft">
              <HeartHandshake className="h-3.5 w-3.5 text-rose-500" strokeWidth={2.4} />
              Dukungan profesional
            </span>
            <h1 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">
              {SUPPORT_CONTENT.title}
            </h1>
          </div>
          <Mascot mood="listen" size={88} bodyColor="#FFBDD2" shadowColor="#F59AB7" />
        </div>

        <p className="mt-3 rounded-2xl border border-ink/10 bg-white/90 p-3.5 text-sm font-semibold leading-relaxed text-ink">
          {SUPPORT_CONTENT.notice}
        </p>
      </section>

      {/* Primary Contact: tel:119 */}
      <a
        href={SUPPORT_CONTENT.callHref}
        className="flex items-center gap-3.5 rounded-3xl border-[3px] border-ink bg-mint-200 px-4 py-4 shadow-[0_4px_0_0_#1E1B3A] transition hover:bg-mint-300 active:translate-y-[2px]"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-white text-emerald-700">
          <PhoneCall className="h-6 w-6" strokeWidth={2.4} />
        </span>
        <span className="font-display text-base font-semibold leading-snug text-ink">
          {SUPPORT_CONTENT.callLabel}
        </span>
      </a>

      {/* Website link */}
      <a
        href={SUPPORT_CONTENT.websiteUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between gap-3 rounded-3xl border-2 border-ink bg-sky-100 px-4 py-3.5 shadow-[0_3px_0_0_rgba(30,27,58,0.14)] transition hover:bg-sky-200"
      >
        <div className="min-w-0">
          <span className="block text-xs font-bold text-ink-soft">Laman resmi layanan</span>
          <span className="block truncate font-display text-base font-semibold text-ink underline decoration-ink/30 underline-offset-2">
            {SUPPORT_CONTENT.websiteLabel}
          </span>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink">
          <ExternalLink className="h-4 w-4" strokeWidth={2.4} />
        </span>
      </a>

      {/* Other services */}
      <div className="rounded-3xl border-2 border-ink/15 bg-white p-4">
        <p className="text-sm font-semibold leading-relaxed text-ink-soft">
          {SUPPORT_CONTENT.otherServices}
        </p>
      </div>

      {/* Emergency notice */}
      <div className="flex items-start gap-3 rounded-3xl border-2 border-rose-300 bg-blush-50 p-4">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-300 bg-white text-rose-600">
          <Hospital className="h-5 w-5" strokeWidth={2.4} />
        </span>
        <p className="text-sm font-bold leading-relaxed text-ink">
          {SUPPORT_CONTENT.emergency}
        </p>
      </div>
    </div>
  );
};
