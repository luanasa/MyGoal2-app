import React, { useState, useEffect } from 'react';
import { Goal } from '@/types/goal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Timer, Play, Pause, RotateCcw, X, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FocusTimerProps {
  goal: Goal | null;
  onClose: () => void;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({ goal, onClose }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const TOTAL_TIME = 25 * 60; // 25 minutes

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTimeLeft(TOTAL_TIME);
    setIsRunning(false);
    setIsCompleted(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    return ((TOTAL_TIME - timeLeft) / TOTAL_TIME) * 100;
  };

  const getTimerColor = () => {
    if (isCompleted) return 'text-success';
    if (isRunning) return 'text-primary';
    return 'text-muted-foreground';
  };

  if (!goal) return null;

  return (
    <Dialog open={!!goal} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Timer className="h-5 w-5 text-primary" />
            Foco - Pomodoro
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Goal Info */}
          <Card className="bg-muted/30">
            <CardContent className="pt-4">
              <h3 className="font-medium mb-2">{goal.title}</h3>
              {goal.description && (
                <p className="text-sm text-muted-foreground">{goal.description}</p>
              )}
            </CardContent>
          </Card>

          {/* Timer Display */}
          <div className="text-center space-y-4">
            <div className="relative">
              {/* Circular Progress Background */}
              <div className="w-48 h-48 mx-auto relative">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-muted/20"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    strokeDashoffset={`${2 * Math.PI * 45 * (1 - getProgress() / 100)}`}
                    className={cn(
                      "timer-circle transition-all duration-1000 ease-linear",
                      isCompleted ? "text-success" : "text-primary"
                    )}
                    strokeLinecap="round"
                  />
                </svg>
                
                {/* Time Display */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className={cn("text-4xl font-mono font-bold", getTimerColor())}>
                      {formatTime(timeLeft)}
                    </div>
                    {isCompleted && (
                      <div className="text-success mt-2 animate-bounce-in">
                        <CheckCircle2 className="h-8 w-8 mx-auto" />
                        <p className="text-sm font-medium">Parabéns! 🎉</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="space-y-2">
              {isCompleted ? (
                <Badge className="gradient-success">
                  ✨ Sessão Concluída!
                </Badge>
              ) : isRunning ? (
                <Badge className="gradient-primary animate-pulse">
                  ⏰ Focando...
                </Badge>
              ) : (
                <Badge variant="secondary">
                  ⏸️ Pausado
                </Badge>
              )}
              
              <p className="text-sm text-muted-foreground">
                Sessão de foco de 25 minutos
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-2 justify-center">
            {!isCompleted ? (
              <>
                <Button
                  onClick={toggleTimer}
                  className={isRunning ? "gradient-primary" : "gradient-success"}
                  size="lg"
                >
                  {isRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                  {isRunning ? 'Pausar' : 'Iniciar'}
                </Button>
                
                <Button variant="outline" onClick={resetTimer} size="lg">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </>
            ) : (
              <Button onClick={resetTimer} className="gradient-primary" size="lg">
                <RotateCcw className="h-4 w-4 mr-2" />
                Nova Sessão
              </Button>
            )}
            
            <Button variant="ghost" onClick={onClose} size="lg">
              <X className="h-4 w-4 mr-2" />
              Fechar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};