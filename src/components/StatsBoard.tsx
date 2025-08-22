import React from 'react';
import { useGoals } from '@/contexts/GoalContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, CheckCircle2, Clock, Trophy, Sparkles } from 'lucide-react';
import { MOTIVATIONAL_QUOTES } from '@/types/goal';

export const StatsBoard: React.FC = () => {
  const { stats } = useGoals();
  
  const motivationalQuote = React.useMemo(() => {
    return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
  }, [stats.completed]); // Change quote when user completes goals

  const getProgressPercentage = () => {
    if (stats.total === 0) return 0;
    return Math.round((stats.completed / stats.total) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Main Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center hover-lift">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Target className="h-8 w-8 mx-auto text-primary" />
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">Total de Metas</p>
            </div>
          </CardContent>
        </Card>

        <Card className="text-center hover-lift">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <CheckCircle2 className="h-8 w-8 mx-auto text-success" />
              <div className="text-2xl font-bold text-success">{stats.completed}</div>
              <p className="text-xs text-muted-foreground">Concluídas</p>
            </div>
          </CardContent>
        </Card>

        <Card className="text-center hover-lift">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Clock className="h-8 w-8 mx-auto text-accent" />
              <div className="text-2xl font-bold text-accent">{stats.inProgress}</div>
              <p className="text-xs text-muted-foreground">Em Progresso</p>
            </div>
          </CardContent>
        </Card>

        <Card className="text-center hover-lift">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Trophy className="h-8 w-8 mx-auto text-primary-glow" />
              <div className="text-2xl font-bold text-primary-glow">{stats.completedToday}</div>
              <p className="text-xs text-muted-foreground">Hoje</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      {stats.total > 0 && (
        <Card className="gradient-primary text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Progresso Geral</h3>
                <p className="text-white/80 text-sm">
                  {stats.completed} de {stats.total} metas concluídas
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{getProgressPercentage()}%</div>
                <Sparkles className="h-6 w-6 mx-auto mt-1" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Achievement */}
      {stats.recentlyCompleted && (
        <Card className="border-success/20 bg-success/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-success flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Conquista Recente!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{stats.recentlyCompleted.title}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Concluída {new Date(stats.recentlyCompleted.completedAt!).toLocaleDateString('pt-BR')}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Motivational Quote */}
      <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
        <CardContent className="pt-6">
          <div className="text-center">
            <Sparkles className="h-6 w-6 mx-auto mb-3 text-accent" />
            <p className="text-sm font-medium text-foreground">
              {motivationalQuote}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};