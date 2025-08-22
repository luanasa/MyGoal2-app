export type CategoryType = 'work' | 'personal' | 'health' | 'finance' | 'learning' | 'hobby';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: string;
  completed: boolean;
  subtasks: Subtask[];
  completedAt?: string;
}

export interface GoalStats {
  total: number;
  completed: number;
  inProgress: number;
  completedToday: number;
  recentlyCompleted?: Goal;
}

export const CATEGORIES: Record<CategoryType, { label: string; color: string; icon: string }> = {
  work: { label: 'Trabalho', color: 'bg-category-work', icon: '💼' },
  personal: { label: 'Pessoal', color: 'bg-category-personal', icon: '🌟' },
  health: { label: 'Saúde', color: 'bg-category-health', icon: '💪' },
  finance: { label: 'Finanças', color: 'bg-category-finance', icon: '💰' },
  learning: { label: 'Aprendizado', color: 'bg-category-learning', icon: '📚' },
  hobby: { label: 'Hobby', color: 'bg-category-hobby', icon: '🎨' }
};

export const MOTIVATIONAL_QUOTES = [
  "Pequenos passos levam a grandes conquistas! 🚀",
  "Hoje é um ótimo dia para alcançar seus objetivos! ✨",
  "Cada meta concluída é uma vitória! 🏆",
  "Continue, você está mais próximo do que imagina! 💫",
  "O sucesso é a soma de pequenos esforços diários! 🌟"
];