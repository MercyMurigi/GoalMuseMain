
export interface Milestone {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Task {
  id: string;
  goalId: string;
  title: string;
  isCompleted: boolean;
  impact: 'low' | 'medium' | 'high';
  createdAt: number;
}

export interface JournalAnalysis {
  linkedGoalId?: string;
  accomplishments: string[];
  suggestions: {
    title: string;
    description: string;
    goalId: string;
  }[];
  insight: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  progress: number;
  milestones: Milestone[];
  createdAt: number;
}

export interface AISuggestion {
  type: 'task' | 'synergy' | 'insight';
  title: string;
  description: string;
  actionable?: string;
  relatedGoalIds?: string[];
}
