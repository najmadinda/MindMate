import React from 'react';
import { BookHeart, Home, LifeBuoy, Sprout } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { APP_META } from '../content';
import { useAppStore } from '../store';

interface AppShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  headerBg?: string;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  hideBottomNav = false,
  headerBg = 'bg-cream-50/90',
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { storageAvailable, onboardingDone } = useAppStore();

  const isMateRoute = location.pathname.startsWith('/mate');
  const isOnboarding = location.pathname.startsWith('/onboarding');
  const isSupport = location.pathname.startsWith('/support');
  const showBottomNav = !hideBottomNav && !isMateRoute && !isOnboarding && onboardingDone;

  const navItems = [
    { to: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
    {
      to: '/reflections',
      label: 'My Reflection',
      icon: BookHeart,
      match: (p: string) => p.startsWith('/reflections'),
    },
    {
      to: '/growth',
      label: 'My Growth',
      icon: Sprout,
      match: (p: string) => p.startsWith('/growth'),
    },
  ];

  const handleSupportClick = () => {
    if (isSupport) {
      navigate(-1);
    } else {
      navigate('/support');
    }
  };

  return (
    <div className="desktop-stage flex min-h-screen w-full items-start justify-center sm:items-center sm:py-6">
      <div
        className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-cream-50 sm:h-[844px] sm:min-h-0 sm:w-[390px] sm:overflow-hidden sm:rounded-[2.75rem] sm:border-[6px] sm:border-ink sm:shadow-[0_24px_60px_-15px_rgba(30,27,58,0.28)]"
        data-app-frame="mindmate"
      >
        {/* Top Header (always shows Need More Support? on every screen) */}
        <header
          className={`sticky top-0 z-30 flex shrink-0 items-center justify-between border-b border-ink/5 px-4 py-3 backdrop-blur-md ${headerBg}`}
        >
          <button
            type="button"
            onClick={() => navigate(isOnboarding ? '/onboarding' : '/')}
            className="flex items-center gap-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500"
            aria-label={APP_META.name}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-ink bg-lavender-200 shadow-[0_2px_0_0_#1E1B3A]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 6C12 4 12.6 2.5 14 2"
                  stroke="#2E9E70"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M6.5 17.5C4.5 16.5 3.5 14 4.5 11.8C4.8 9.2 7 7.5 9.8 7.8C11.2 6.8 13.2 6.8 14.5 8C17.2 7.8 19.5 9.5 19.5 12.2C20.5 14.4 19.2 17 17 17.8C15.4 19.4 8.5 19.4 6.5 17.5Z"
                  fill="#A78BFA"
                  stroke="#1E1B3A"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="9.8" cy="13" r="1.1" fill="#1E1B3A" />
                <circle cx="14.2" cy="13" r="1.1" fill="#1E1B3A" />
              </svg>
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-ink">
              {APP_META.name}
            </span>
          </button>

          <button
            type="button"
            onClick={handleSupportClick}
            aria-current={isSupport ? 'page' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition active:translate-y-[1px] ${
              isSupport
                ? 'border-ink bg-blush-200 text-ink shadow-[0_2px_0_0_#1E1B3A]'
                : 'border-ink/15 bg-blush-50 text-ink hover:border-ink/40 hover:bg-blush-100'
            }`}
          >
            <LifeBuoy className="h-3.5 w-3.5 shrink-0 text-rose-600" strokeWidth={2.4} />
            <span className="whitespace-nowrap">{APP_META.supportButtonLabel}</span>
          </button>
        </header>

        {!storageAvailable && (
          <div
            role="status"
            className="mx-4 mt-2 rounded-2xl border border-amber-300 bg-butter-50 px-3 py-2 text-xs font-semibold text-ink-soft"
          >
            Penyimpanan lokal browser tidak tersedia. Sesi ini tetap berjalan sementara selama tab terbuka.
          </div>
        )}

        {/* Scrollable main content */}
        <main className="phone-scroll flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>

        {/* Bottom Navigation (hidden during My Mate session & Onboarding) */}
        {showBottomNav && (
          <nav
            aria-label="Navigasi utama"
            className="sticky bottom-0 z-30 shrink-0 border-t-2 border-ink/5 bg-white/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md"
          >
            <ul className="grid grid-cols-3 gap-1.5">
              {navItems.map(({ to, label, icon: Icon, match }) => {
                const active = match(location.pathname);
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      aria-current={active ? 'page' : undefined}
                      className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 text-[11px] font-bold transition ${
                        active
                          ? 'border-2 border-ink bg-lavender-100 text-ink shadow-[0_2px_0_0_#1E1B3A]'
                          : 'border-2 border-transparent text-ink-muted hover:bg-cream-100 hover:text-ink'
                      }`}
                    >
                      <Icon size={19} strokeWidth={active ? 2.6 : 2.1} />
                      <span className="leading-tight">{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
};
