import React from 'react';
import { useGoals } from '@/contexts/GoalContext';
import { CategoryType, CATEGORIES } from '@/types/goal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Filter, Target, CheckCircle2, Clock, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const GoalFilters: React.FC = () => {
  const { filter, setFilter, stats } = useGoals();

  const statusFilters = [
    { key: 'all' as const, label: 'Todas', icon: Target, count: stats.total },
    { key: 'active' as const, label: 'Ativas', icon: Clock, count: stats.inProgress },
    { key: 'completed' as const, label: 'Concluídas', icon: CheckCircle2, count: stats.completed }
  ];

  return (
    <Card>
      <CardContent className="pt-4 space-y-4">
        {/* Status Filters */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Status</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {statusFilters.map(({ key, label, icon: Icon, count }) => (
              <Button
                key={key}
                variant={filter.status === key ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter({ status: key })}
                className={cn(
                  "flex items-center gap-2",
                  filter.status === key && "shadow-md"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                <Badge variant="secondary" className="text-xs">
                  {count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Categorias</span>
            {filter.category !== 'all' && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setFilter({ category: 'all' })}
                className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3 mr-1" />
                Limpar
              </Button>
            )}
          </div>
          
          <div className="flex flex-wrap gap-2">
            {Object.entries(CATEGORIES).map(([key, category]) => (
              <Badge
                key={key}
                variant={filter.category === key ? "default" : "secondary"}
                className={cn(
                  "cursor-pointer hover:opacity-80 transition-opacity",
                  filter.category === key ? category.color + " text-white shadow-md" : ""
                )}
                onClick={() => setFilter({
                  category: filter.category === key ? 'all' : key
                })}
              >
                <span className="mr-1">{category.icon}</span>
                {category.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Active Filters Summary */}
        {(filter.status !== 'all' || filter.category !== 'all') && (
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-muted-foreground">
              Filtros ativos: {filter.status !== 'all' && statusFilters.find(f => f.key === filter.status)?.label}
              {filter.status !== 'all' && filter.category !== 'all' && ', '}
              {filter.category !== 'all' && CATEGORIES[filter.category as CategoryType]?.label}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFilter({ status: 'all', category: 'all' })}
              className="h-6 px-2 text-xs"
            >
              Limpar Tudo
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};