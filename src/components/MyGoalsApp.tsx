import React, { useState } from 'react';
import { GoalProvider, useGoals } from '@/contexts/GoalContext';
import { Goal } from '@/types/goal';
import { Button } from '@/components/ui/button';
import { GoalCard } from '@/components/GoalCard';
import { StatsBoard } from '@/components/StatsBoard';
import { AddGoalForm } from '@/components/AddGoalForm';
import { GoalFilters } from '@/components/GoalFilters';
import { EmptyState } from '@/components/EmptyState';
import { FocusTimer } from '@/components/FocusTimer';
import { Plus, Target, Download, LogOut, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

const MyGoalsContent: React.FC = () => {
  const { filteredGoals, goals, loading } = useGoals();
  const { toast } = useToast();
  const { user, signOut } = useAuth();
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [timerGoal, setTimerGoal] = useState<Goal | null>(null);

  const handleStartTimer = (goal: Goal) => {
    setTimerGoal(goal);
    toast({
      title: "Timer iniciado! 🎯",
      description: `Sessão de foco de 25 minutos para: ${goal.title}`,
    });
  };

  const handleExportGoals = () => {
    const goalText = goals.map(goal => {
      let text = `• ${goal.title}`;
      if (goal.completed) text += ' ✅';
      if (goal.description) text += `\n  ${goal.description}`;
      if (goal.subtasks.length > 0) {
        text += '\n  Subtarefas:';
        goal.subtasks.forEach(subtask => {
          text += `\n    - ${subtask.title} ${subtask.completed ? '✅' : '⏳'}`;
        });
      }
      return text;
    }).join('\n\n');
    
    const blob = new Blob([`Minhas Metas\n===========\n\n${goalText}`], { 
      type: 'text/plain' 
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'minhas-metas.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Metas exportadas! 📄",
      description: "Suas metas foram salvas em um arquivo de texto.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                MyGoals
              </h1>
              <p className="text-muted-foreground mt-1">
                Olá, {user?.user_metadata?.full_name || 'usuário'}! Transforme seus objetivos em conquistas reais
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {goals.length > 0 && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleExportGoals}
                  className="hidden md:flex"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              )}

              <Button 
                variant="outline" 
                size="sm" 
                onClick={signOut}
                className="hidden md:flex"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
              
              <Button 
                onClick={() => setShowAddForm(true)} 
                className="gradient-primary shadow-md hover:shadow-lg transition-shadow"
              >
                <Plus className="h-4 w-4 mr-2" />
                Nova Meta
              </Button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Carregando suas metas...</p>
          </div>
        ) : goals.length === 0 ? (
          /* Empty State */
          <EmptyState onAddGoal={() => setShowAddForm(true)} />
        ) : (
          /* Main Content */
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Sidebar - Stats & Filters */}
            <div className="lg:col-span-4 space-y-4">
              <StatsBoard />
              <GoalFilters />
            </div>

            {/* Main Content - Goals */}
            <div className="lg:col-span-8 space-y-4">
              {filteredGoals.length === 0 ? (
                <div className="text-center py-12">
                  <Target className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-muted-foreground mb-2">
                    Nenhuma meta encontrada
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Tente ajustar os filtros ou criar uma nova meta.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredGoals.map((goal) => (
                    <GoalCard 
                      key={goal.id} 
                      goal={goal} 
                      onStartTimer={handleStartTimer}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Add Goal Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <AddGoalForm onClose={() => setShowAddForm(false)} />
            </div>
          </div>
        )}

        {/* Focus Timer Modal */}
        <FocusTimer 
          goal={timerGoal} 
          onClose={() => setTimerGoal(null)} 
        />
      </div>
    </div>
  );
};

export const MyGoalsApp: React.FC = () => {
  return (
    <GoalProvider>
      <MyGoalsContent />
    </GoalProvider>
  );
};