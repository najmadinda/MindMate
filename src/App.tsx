import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { GoalDetailPage } from './pages/GoalDetailPage';
import { GoalFormPage } from './pages/GoalFormPage';
import { GrowthPage } from './pages/GrowthPage';
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReflectionDetailPage } from './pages/ReflectionDetailPage';
import { ReflectionsPage } from './pages/ReflectionsPage';
import { SupportPage } from './pages/SupportPage';
import { GrowPage } from './pages/mate/GrowPage';
import { InsightPage } from './pages/mate/InsightPage';
import { LetGoPage } from './pages/mate/LetGoPage';
import { NoticePage } from './pages/mate/NoticePage';
import { PausePage } from './pages/mate/PausePage';
import { RedirectPage } from './pages/mate/RedirectPage';
import { ReframePage } from './pages/mate/ReframePage';
import { ValidatePage } from './pages/mate/ValidatePage';
import { AppProvider, useAppStore } from './store';

const AppRoutes: React.FC = () => {
  const { onboardingDone } = useAppStore();

  return (
    <AppShell>
      <Routes>
        <Route
          path="/onboarding"
          element={onboardingDone ? <Navigate to="/" replace /> : <OnboardingPage />}
        />
        <Route
          path="/"
          element={onboardingDone ? <HomePage /> : <Navigate to="/onboarding" replace />}
        />
        <Route path="/mate/notice" element={<NoticePage />} />
        <Route path="/mate/validate" element={<ValidatePage />} />
        <Route path="/mate/reframe" element={<ReframePage />} />
        <Route path="/mate/insight" element={<InsightPage />} />
        <Route path="/mate/redirect" element={<RedirectPage />} />
        <Route path="/mate/grow" element={<GrowPage />} />
        <Route path="/mate/pause" element={<PausePage />} />
        <Route path="/mate/letgo" element={<LetGoPage />} />
        <Route path="/reflections" element={<ReflectionsPage />} />
        <Route path="/reflections/:id" element={<ReflectionDetailPage />} />
        <Route path="/growth" element={<GrowthPage />} />
        <Route path="/growth/new" element={<GoalFormPage />} />
        <Route path="/growth/:id/edit" element={<GoalFormPage />} />
        <Route path="/growth/:id" element={<GoalDetailPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<Navigate to={onboardingDone ? '/' : '/onboarding'} replace />} />
      </Routes>
    </AppShell>
  );
};

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
}

export default App;
