export type ChoiceType = 'GROW' | 'PAUSE' | 'LETGO';

export type Reflection = {
  id: string;
  createdAt: string;
  trigger?: string;
  emotion?: string;
  note?: string;
  q1?: string;
  q2?: string;
  q3?: string;
  q3Note?: string;
  choice: ChoiceType;
  meaningfulNote?: string;
};

export type GoalStep = {
  id: string;
  text: string;
  done: boolean;
};

export type ProgressNote = {
  id: string;
  date: string;
  text: string;
};

export type Goal = {
  id: string;
  title: string;
  why?: string;
  steps: GoalStep[];
  obstacle?: string;
  alternative?: string;
  motivation?: string;
  strengths?: string;
  progressNotes: ProgressNote[];
  status: 'active' | 'paused';
};

export type ReflectionDraft = {
  trigger?: string;
  emotion?: string;
  note?: string;
  q1?: string;
  q2?: string;
  q3?: string;
  q3Note?: string;
  choice?: ChoiceType;
  meaningfulNote?: string;
};

export type MateStage = 'Notice' | 'Validate' | 'Reframe' | 'Redirect';
