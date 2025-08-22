import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Plus, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  onAddGoal: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onAddGoal }) => {
  return (
    <Card className="border-dashed border-2 border-muted-foreground/25 bg-muted/20">
      <CardContent className="pt-12 pb-12 text-center">
        <div className="animate-bounce-in space-y-6">
          {/* Icon */}
          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse"></div>
            <div className="absolute inset-2 bg-primary/20 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
            <div className="absolute inset-4 bg-primary/30 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <Target className="absolute inset-6 w-12 h-12 text-primary" />
          </div>

          {/* Content */}
          <div className="space-y-3">
            <h3 className="text-xl font-semibold text-foreground">
              Qual é o seu objetivo hoje?
            </h3>
            
            <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
              Transforme seus sonhos em realidade! Comece criando sua primeira meta 
              e acompanhe seu progresso de forma visual e motivadora.
            </p>
          </div>

          {/* Call to Action */}
          <div className="space-y-3">
            <Button 
              onClick={onAddGoal} 
              size="lg" 
              className="gradient-primary shadow-lg hover:shadow-xl transition-shadow"
            >
              <Plus className="h-5 w-5 mr-2" />
              Criar Primeira Meta
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3" />
              <span>Sua jornada de conquistas começa aqui!</span>
              <Sparkles className="h-3 w-3" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};