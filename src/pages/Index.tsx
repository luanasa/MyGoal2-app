import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { MyGoalsApp } from "@/components/MyGoalsApp";
import { Button } from '@/components/ui/button';
import { LogIn } from 'lucide-react';

export default function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            MyGoals
          </h1>
          <p className="text-muted-foreground mb-6">
            Transforme seus objetivos em conquistas reais. Entre na sua conta para começar a organizar suas metas.
          </p>
          <Button 
            onClick={() => navigate('/auth')}
            className="gradient-primary"
          >
            <LogIn className="h-4 w-4 mr-2" />
            Entrar ou Cadastrar
          </Button>
        </div>
      </div>
    );
  }

  return <MyGoalsApp />;
}