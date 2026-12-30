import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { createSampleData } from './content';
import type { Goal, Reflection, ReflectionDraft } from './types';

const STORAGE_KEY = 'mindmate_state_v1';

interface PersistedState {
  onboardingDone: boolean;
  reflections: Reflection[];
  goals: Goal[];
}

const DEFAULT_STATE: PersistedState = {
  onboardingDone: false,
  reflections: [],
  goals: [],
};

function readInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      onboardingDone: Boolean(parsed.onboardingDone),
      reflections: Array.isArray(parsed.reflections) ? parsed.reflections : [],
      goals: Array.isArray(parsed.goals) ? parsed.goals : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeState(state: PersistedState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

interface AppContextValue {
  onboardingDone: boolean;
  reflections: Reflection[];
  goals: Goal[];
  draft: ReflectionDraft;
  growHintPriority?: string;
  storageAvailable: boolean;
  completeOnboarding: () => void;
  updateDraft: (patch: Partial<ReflectionDraft>) => void;
  resetDraft: () => void;
  setGrowHintPriority: (value?: string) => void;
  addReflection: (choice: Reflection['choice'], extra?: Partial<ReflectionDraft>) => Reflection;
  deleteReflection: (id: string) => void;
  addGoal: (input: Omit<Goal, 'id' | 'progressNotes' | 'status'>) => Goal;
  updateGoal: (id: string, input: Omit<Goal, 'id' | 'progressNotes' | 'status'>) => void;
  toggleGoalStep: (goalId: string, stepId: string) => void;
  addProgressNote: (goalId: string, text: string) => void;
  toggleGoalStatus: (goalId: string) => void;
  deleteGoal: (goalId: string) => void;
  loadSampleData: () => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => readInitialState());
  const [draft, setDraft] = useState<ReflectionDraft>({});
  const [growHintPriority, setGrowHintPriority] = useState<string | undefined>(undefined);
  const [storageAvailable, setStorageAvailable] = useState<boolean>(() => {
    try {
      const probe = '__mindmate_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return true;
    } catch {
      return false;
    }
  });

  const commit = useCallback((updater: (prev: PersistedState) => PersistedState) => {
    setState((prev) => {
      const next = updater(prev);
      const ok = writeState(next);
      setStorageAvailable(ok);
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(() => {
    commit((prev) => ({ ...prev, onboardingDone: true }));
  }, [commit]);

  const updateDraft = useCallback((patch: Partial<ReflectionDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraft({});
  }, []);

  const addReflection = useCallback(
    (choice: Reflection['choice'], extra?: Partial<ReflectionDraft>): Reflection => {
      const merged = { ...draft, ...extra };
      const reflection: Reflection = {
        id: makeId('ref'),
        createdAt: new Date().toISOString(),
        trigger: merged.trigger || undefined,
        emotion: merged.emotion || undefined,
        note: merged.note?.trim() || undefined,
        q1: merged.q1 || undefined,
        q2: merged.q2 || undefined,
        q3: merged.q3 || undefined,
        q3Note: merged.q3Note?.trim() || undefined,
        choice,
        meaningfulNote: merged.meaningfulNote?.trim() || undefined,
      };
      commit((prev) => ({
        ...prev,
        reflections: [reflection, ...prev.reflections],
      }));
      return reflection;
    },
    [commit, draft],
  );

  const deleteReflection = useCallback(
    (id: string) => {
      commit((prev) => ({
        ...prev,
        reflections: prev.reflections.filter((item) => item.id !== id),
      }));
    },
    [commit],
  );

  const addGoal = useCallback(
    (input: Omit<Goal, 'id' | 'progressNotes' | 'status'>): Goal => {
      const goal: Goal = {
        ...input,
        id: makeId('goal'),
        progressNotes: [],
        status: 'active',
      };
      commit((prev) => ({
        ...prev,
        goals: [goal, ...prev.goals],
      }));
      return goal;
    },
    [commit],
  );

  const updateGoal = useCallback(
    (id: string, input: Omit<Goal, 'id' | 'progressNotes' | 'status'>) => {
      commit((prev) => ({
        ...prev,
        goals: prev.goals.map((g) => (g.id === id ? { ...g, ...input } : g)),
      }));
    },
    [commit],
  );

  const toggleGoalStep = useCallback(
    (goalId: string, stepId: string) => {
      commit((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === goalId
            ? {
                ...g,
                steps: g.steps.map((s) => (s.id === stepId ? { ...s, done: !s.done } : s)),
              }
            : g,
        ),
      }));
    },
    [commit],
  );

  const addProgressNote = useCallback(
    (goalId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      commit((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === goalId
            ? {
                ...g,
                progressNotes: [
                  { id: makeId('note'), date: new Date().toISOString(), text: trimmed },
                  ...g.progressNotes,
                ],
              }
            : g,
        ),
      }));
    },
    [commit],
  );

  const toggleGoalStatus = useCallback(
    (goalId: string) => {
      commit((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === goalId
            ? { ...g, status: g.status === 'active' ? 'paused' : 'active' }
            : g,
        ),
      }));
    },
    [commit],
  );

  const deleteGoal = useCallback(
    (goalId: string) => {
      commit((prev) => ({
        ...prev,
        goals: prev.goals.filter((g) => g.id !== goalId),
      }));
    },
    [commit],
  );

  const loadSampleData = useCallback(() => {
    const sample = createSampleData();
    commit((prev) => ({
      ...prev,
      reflections: [...sample.reflections, ...prev.reflections],
      goals: [sample.goal, ...prev.goals],
    }));
  }, [commit]);

  const resetAllData = useCallback(() => {
    setDraft({});
    setGrowHintPriority(undefined);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
    setState(DEFAULT_STATE);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      onboardingDone: state.onboardingDone,
      reflections: state.reflections,
      goals: state.goals,
      draft,
      growHintPriority,
      storageAvailable,
      completeOnboarding,
      updateDraft,
      resetDraft,
      setGrowHintPriority,
      addReflection,
      deleteReflection,
      addGoal,
      updateGoal,
      toggleGoalStep,
      addProgressNote,
      toggleGoalStatus,
      deleteGoal,
      loadSampleData,
      resetAllData,
    }),
    [
      state.onboardingDone,
      state.reflections,
      state.goals,
      draft,
      growHintPriority,
      storageAvailable,
      completeOnboarding,
      updateDraft,
      resetDraft,
      addReflection,
      deleteReflection,
      addGoal,
      updateGoal,
      toggleGoalStep,
      addProgressNote,
      toggleGoalStatus,
      deleteGoal,
      loadSampleData,
      resetAllData,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside AppProvider');
  }
  return ctx;
}
