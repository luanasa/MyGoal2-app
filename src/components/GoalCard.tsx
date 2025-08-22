import React, { useState } from 'react';
import { Goal, CATEGORIES, CategoryType } from '@/types/goal';
import { useGoals } from '@/contexts/GoalContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  MoreVertical, 
  CheckCircle2, 
  Circle, 
  Plus, 
  Timer, 
  Edit3, 
  Trash2,
  Target,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

interface GoalCardProps {
  goal: Goal;
  onStartTimer?: (goal: Goal) => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal, onStartTimer }) => {
  const { toggleGoal, updateGoal, deleteGoal, addSubtask, toggleSubtask, deleteSubtask } = useGoals();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(goal.title);
  const [editDescription, setEditDescription] = useState(goal.description || '');
  const [newSubtask, setNewSubtask] = useState('');
  const [showSubtasks, setShowSubtasks] = useState(false);

  const category = CATEGORIES[goal.category as CategoryType] || CATEGORIES.personal;
  const hasSubtasks = goal.subtasks.length > 0;
  const completedSubtasks = goal.subtasks.filter(s => s.completed).length;
  const progress = hasSubtasks ? Math.round((completedSubtasks / goal.subtasks.length) * 100) : (goal.completed ? 100 : 0);

  const handleSaveEdit = () => {
    updateGoal(goal.id, {
      title: editTitle.trim(),
      description: editDescription.trim() || undefined,
    });
    setIsEditing(false);
  };

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      addSubtask(goal.id, {
        title: newSubtask.trim(),
        completed: false
      });
      setNewSubtask('');
    }
  };

  const handleToggleComplete = () => {
    toggleGoal(goal.id);
  };

  return (
    <Card className={cn(
      "goal-card hover-lift",
      "border-l-4",
      `border-l-${goal.category}`,
      goal.completed && "opacity-75 goal-completed"
    )}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleComplete}
              className={cn(
                "p-0 h-auto hover:bg-transparent",
                goal.completed && "text-success"
              )}
            >
              {goal.completed ? (
                <CheckCircle2 className="h-6 w-6 animate-confetti" />
              ) : (
                <Circle className="h-6 w-6 hover:text-primary transition-colors" />
              )}
            </Button>
            
            <div className="flex-1 space-y-2">
              {isEditing ? (
                <div className="space-y-2">
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="font-semibold"
                    placeholder="Título da meta..."
                  />
                  <Textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Descrição (opcional)..."
                    rows={2}
                  />
                </div>
              ) : (
                <div>
                  <h3 className={cn(
                    "font-semibold text-lg leading-tight",
                    goal.completed && "line-through text-muted-foreground"
                  )}>
                    {goal.title}
                  </h3>
                  {goal.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {goal.description}
                    </p>
                  )}
                </div>
              )}
              
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className={cn("text-white", category.color)}>
                  {category.icon} {category.label}
                </Badge>
                
                {goal.completedAt && (
                  <Badge variant="secondary" className="text-success">
                    ✅ Concluída
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {!goal.completed && onStartTimer && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onStartTimer(goal)}
                className="text-muted-foreground hover:text-primary"
              >
                <Timer className="h-4 w-4" />
              </Button>
            )}
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditing(!isEditing)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  {isEditing ? 'Cancelar' : 'Editar'}
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => deleteGoal(goal.id)}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Excluir
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {isEditing && (
          <div className="flex gap-2 pt-2">
            <Button size="sm" onClick={handleSaveEdit} className="gradient-primary">
              Salvar
            </Button>
            <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
              Cancelar
            </Button>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Progresso</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="progress-bar" />
          {hasSubtasks && (
            <p className="text-xs text-muted-foreground">
              {completedSubtasks} de {goal.subtasks.length} subtarefas concluídas
            </p>
          )}
        </div>

        {/* Subtasks Section */}
        <div className="space-y-2">
          <Collapsible open={showSubtasks} onOpenChange={setShowSubtasks}>
            <div className="flex items-center justify-between">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground p-0">
                  <div className="flex items-center gap-2">
                    {showSubtasks ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    <Target className="h-4 w-4" />
                    <span>Subtarefas ({goal.subtasks.length})</span>
                  </div>
                </Button>
              </CollapsibleTrigger>
            </div>

            <CollapsibleContent className="space-y-2 pt-2">
              {/* Existing Subtasks */}
              <div className="space-y-2">
                {goal.subtasks.map(subtask => (
                  <div key={subtask.id} className="flex items-center gap-2 group">
                    <Checkbox
                      checked={subtask.completed}
                      onCheckedChange={() => toggleSubtask(goal.id, subtask.id)}
                      className="data-[state=checked]:bg-success data-[state=checked]:border-success"
                    />
                    <span className={cn(
                      "flex-1 text-sm",
                      subtask.completed && "line-through text-muted-foreground"
                    )}>
                      {subtask.title}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteSubtask(goal.id, subtask.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Add New Subtask */}
              <div className="flex gap-2">
                <Input
                  placeholder="Nova subtarefa..."
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSubtask()}
                  className="text-sm"
                />
                <Button size="sm" onClick={handleAddSubtask} disabled={!newSubtask.trim()}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </CardContent>
    </Card>
  );
};
