import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Goal, Subtask } from '@/types/goal';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

interface GoalContextType {
  goals: Goal[];
  filteredGoals: Goal[];
  loading: boolean;
  addGoal: (goal: Omit<Goal, 'id'>) => Promise<void>;
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  toggleGoal: (id: string) => Promise<void>;
  addSubtask: (goalId: string, subtask: Omit<Subtask, 'id'>) => Promise<void>;
  toggleSubtask: (goalId: string, subtaskId: string) => Promise<void>;
  deleteSubtask: (goalId: string, subtaskId: string) => Promise<void>;
  filter: {
    status: 'all' | 'active' | 'completed';
    category: string;
  };
  setFilter: (filter: Partial<{ status: 'all' | 'active' | 'completed'; category: string }>) => void;
  stats: {
    total: number;
    completed: number;
    inProgress: number;
    completedToday: number;
    recentlyCompleted?: Goal;
  };
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

export const GoalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<{
    status: 'all' | 'active' | 'completed';
    category: string;
  }>({
    status: 'all',
    category: 'all'
  });

  const { user } = useAuth();
  const { toast } = useToast();

  // Load goals from Supabase when user is authenticated
  useEffect(() => {
    if (user) {
      fetchGoals();
    } else {
      setGoals([]);
    }
  }, [user]);

  const fetchGoals = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data: goalsData, error: goalsError } = await supabase
        .from('goals')
        .select(`
          *,
          subtasks (*)
        `)
        .order('created_at', { ascending: false });

      if (goalsError) throw goalsError;

      const formattedGoals: Goal[] = goalsData?.map((goal) => ({
        id: goal.id,
        title: goal.title,
        description: goal.description || '',
        category: goal.category,
        completed: goal.completed,
        completedAt: goal.completed_at,
        subtasks: goal.subtasks?.map((subtask: any) => ({
          id: subtask.id,
          title: subtask.title,
          completed: subtask.completed,
        })) || []
      })) || [];

      setGoals(formattedGoals);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao carregar metas",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const addGoal = async (newGoal: Omit<Goal, 'id'>) => {
    if (!user) return;

    try {
      const { data: goalData, error: goalError } = await supabase
        .from('goals')
        .insert({
          user_id: user.id,
          title: newGoal.title,
          description: newGoal.description,
          category: newGoal.category,
        })
        .select()
        .single();

      if (goalError) throw goalError;

      // Add subtasks if any
      if (newGoal.subtasks && newGoal.subtasks.length > 0) {
        const { error: subtaskError } = await supabase
          .from('subtasks')
          .insert(
            newGoal.subtasks.map(subtask => ({
              goal_id: goalData.id,
              title: subtask.title,
              completed: subtask.completed,
            }))
          );

        if (subtaskError) throw subtaskError;
      }

      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao adicionar meta",
        description: error.message,
      });
    }
  };

  const updateGoal = async (id: string, updates: Partial<Goal>) => {
    if (!user) return;

    try {
      const goalUpdates: any = {};
      if (updates.title !== undefined) goalUpdates.title = updates.title;
      if (updates.description !== undefined) goalUpdates.description = updates.description;
      if (updates.category !== undefined) goalUpdates.category = updates.category;
      if (updates.completed !== undefined) {
        goalUpdates.completed = updates.completed;
        goalUpdates.completed_at = updates.completed ? new Date().toISOString() : null;
      }

      const { error: goalError } = await supabase
        .from('goals')
        .update(goalUpdates)
        .eq('id', id)
        .eq('user_id', user.id);

      if (goalError) throw goalError;

      // Handle subtask updates
      if (updates.subtasks) {
        // Delete existing subtasks
        const { error: deleteError } = await supabase
          .from('subtasks')
          .delete()
          .eq('goal_id', id);

        if (deleteError) throw deleteError;

        // Insert new subtasks if any
        if (updates.subtasks.length > 0) {
          const { error: insertError } = await supabase
            .from('subtasks')
            .insert(
              updates.subtasks.map(subtask => ({
                goal_id: id,
                title: subtask.title,
                completed: subtask.completed,
              }))
            );

          if (insertError) throw insertError;
        }
      }

      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao atualizar meta",
        description: error.message,
      });
    }
  };

  const deleteGoal = async (id: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('goals')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao deletar meta",
        description: error.message,
      });
    }
  };

  const toggleGoal = async (id: string) => {
    if (!user) return;

    try {
      const goal = goals.find(g => g.id === id);
      if (!goal) return;

      const newCompleted = !goal.completed;
      const { error } = await supabase
        .from('goals')
        .update({
          completed: newCompleted,
          completed_at: newCompleted ? new Date().toISOString() : null
        })
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;
      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao atualizar meta",
        description: error.message,
      });
    }
  };

  const addSubtask = async (goalId: string, subtask: Omit<Subtask, 'id'>) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('subtasks')
        .insert({
          goal_id: goalId,
          title: subtask.title,
          completed: subtask.completed,
        });

      if (error) throw error;
      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao adicionar subtarefa",
        description: error.message,
      });
    }
  };

  const toggleSubtask = async (goalId: string, subtaskId: string) => {
    if (!user) return;

    try {
      const goal = goals.find(g => g.id === goalId);
      const subtask = goal?.subtasks.find(s => s.id === subtaskId);
      if (!subtask) return;

      const { error } = await supabase
        .from('subtasks')
        .update({ completed: !subtask.completed })
        .eq('id', subtaskId);

      if (error) throw error;
      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao atualizar subtarefa",
        description: error.message,
      });
    }
  };

  const deleteSubtask = async (goalId: string, subtaskId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('subtasks')
        .delete()
        .eq('id', subtaskId);

      if (error) throw error;
      await fetchGoals();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro ao deletar subtarefa",
        description: error.message,
      });
    }
  };

  // Filter goals based on current filters
  const filteredGoals = React.useMemo(() => {
    return goals.filter(goal => {
      const matchesStatus = 
        filter.status === 'all' ? true :
        filter.status === 'completed' ? goal.completed :
        filter.status === 'active' ? !goal.completed : true;
      
      const matchesCategory = 
        filter.category === 'all' ? true : goal.category === filter.category;

      return matchesStatus && matchesCategory;
    });
  }, [goals, filter]);

  // Calculate stats
  const stats = React.useMemo(() => {
    const total = goals.length;
    const completed = goals.filter(goal => goal.completed).length;
    const inProgress = total - completed;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const completedToday = goals.filter(goal => 
      goal.completedAt && new Date(goal.completedAt) >= today
    ).length;

    const recentlyCompleted = goals
      .filter(goal => goal.completed && goal.completedAt)
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())[0];

    return {
      total,
      completed,
      inProgress,
      completedToday,
      recentlyCompleted
    };
  }, [goals]);

  const setFilterWrapper = (newFilter: Partial<{ status: 'all' | 'active' | 'completed'; category: string }>) => {
    setFilter(prev => ({ ...prev, ...newFilter }));
  };

  return (
    <GoalContext.Provider value={{
      goals,
      filteredGoals,
      loading,
      addGoal,
      updateGoal,
      deleteGoal,
      toggleGoal,
      addSubtask,
      toggleSubtask,
      deleteSubtask,
      filter,
      setFilter: setFilterWrapper,
      stats,
    }}>
      {children}
    </GoalContext.Provider>
  );
};

export const useGoals = () => {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoals must be used within a GoalProvider');
  }
  return context;
};