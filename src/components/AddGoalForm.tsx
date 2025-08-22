import React, { useState } from 'react';
import { useGoals } from '@/contexts/GoalContext';
import { CategoryType, CATEGORIES } from '@/types/goal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Target, Heart, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AddGoalFormProps {
  onClose?: () => void;
}

export const AddGoalForm: React.FC<AddGoalFormProps> = ({ onClose }) => {
  const { addGoal } = useGoals();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [motivation, setMotivation] = useState('');
  const [category, setCategory] = useState<CategoryType>('personal');
  const [subtasks, setSubtasks] = useState<string[]>(['']);
  const [showMotivation, setShowMotivation] = useState(false);
  const [showSubtasks, setShowSubtasks] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    const goalSubtasks = subtasks
      .filter(task => task.trim())
      .map(task => ({
        id: crypto.randomUUID(),
        title: task.trim(),
        completed: false,
        createdAt: new Date()
      }));

    addGoal({
      title: title.trim(),
      description: description.trim() || undefined,
      category,
      completed: false,
      subtasks: goalSubtasks
    });

    // Reset form
    setTitle('');
    setDescription('');
    setMotivation('');
    setCategory('personal');
    setSubtasks(['']);
    setShowMotivation(false);
    setShowSubtasks(false);
    
    onClose?.();
  };

  const addSubtask = () => {
    setSubtasks([...subtasks, '']);
  };

  const updateSubtask = (index: number, value: string) => {
    const newSubtasks = [...subtasks];
    newSubtasks[index] = value;
    setSubtasks(newSubtasks);
  };

  const removeSubtask = (index: number) => {
    setSubtasks(subtasks.filter((_, i) => i !== index));
  };

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Nova Meta
          </CardTitle>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <Input
              placeholder="Qual é o seu objetivo?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-medium"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Textarea
              placeholder="Descrição (opcional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          {/* Category Selection */}
          <div>
            <p className="text-sm font-medium mb-3">Categoria</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <Badge
                  key={key}
                  variant={category === key ? "default" : "secondary"}
                  className={cn(
                    "cursor-pointer hover:opacity-80 transition-opacity justify-center p-3",
                    category === key ? cat.color + " text-white" : ""
                  )}
                  onClick={() => setCategory(key as CategoryType)}
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Motivation Section */}
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowMotivation(!showMotivation)}
              className="text-accent hover:text-accent p-0"
            >
              <Heart className="h-4 w-4 mr-2" />
              {showMotivation ? 'Ocultar' : 'Adicionar'} Motivação
            </Button>
            
            {showMotivation && (
              <Textarea
                placeholder="Por que essa meta é importante para você?"
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                rows={3}
                className="mt-2 bg-accent/5 border-accent/20"
              />
            )}
          </div>

          {/* Subtasks Section */}
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowSubtasks(!showSubtasks)}
              className="text-primary hover:text-primary p-0"
            >
              <Target className="h-4 w-4 mr-2" />
              {showSubtasks ? 'Ocultar' : 'Adicionar'} Subtarefas
            </Button>
            
            {showSubtasks && (
              <div className="mt-2 space-y-2">
                {subtasks.map((subtask, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder={`Subtarefa ${index + 1}`}
                      value={subtask}
                      onChange={(e) => updateSubtask(index, e.target.value)}
                      className="text-sm"
                    />
                    {subtasks.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSubtask(index)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addSubtask}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Subtarefa
                </Button>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1 gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Criar Meta
            </Button>
            {onClose && (
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};