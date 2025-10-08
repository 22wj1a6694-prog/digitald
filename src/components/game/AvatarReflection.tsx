import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, Sparkles, Shield, Brain, Eye } from 'lucide-react';

interface AvatarReflectionProps {
  onComplete: (avatar: string) => void;
}

const avatars = [
  { id: 'Lion', icon: Zap, label: '🦁 Lion', description: 'Risk-taker / Aggressive', color: 'text-chip-red' },
  { id: 'Fox', icon: Sparkles, label: '🦊 Fox', description: 'Strategic / Hint-user', color: 'text-primary' },
  { id: 'Turtle', icon: Shield, label: '🐢 Turtle', description: 'Cautious / Avoider', color: 'text-chip-green' },
  { id: 'Owl', icon: Brain, label: '🦉 Owl', description: 'Thoughtful / Balanced', color: 'text-chip-blue' },
  { id: 'Mirror', icon: Eye, label: '🔮 Mirror', description: 'Self-aware', color: 'text-accent' },
];

export const AvatarReflection = ({ onComplete }: AvatarReflectionProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (avatarId: string) => {
    setSelected(avatarId);
  };

  const handleSubmit = () => {
    if (selected) {
      onComplete(selected);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl border-2 animate-fade-in">
      <CardHeader>
        <CardTitle className="text-2xl text-center">How are you feeling about this hand?</CardTitle>
        <p className="text-center text-muted-foreground mt-2">
          Select an avatar that represents your current state of learning
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {avatars.map((avatar) => {
            const Icon = avatar.icon;
            return (
              <button
                key={avatar.id}
                onClick={() => handleSelect(avatar.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                  selected === avatar.id
                    ? 'border-primary bg-primary/10 shadow-lg'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <Icon className={`w-10 h-10 ${avatar.color}`} />
                <span className="font-medium text-lg">{avatar.label}</span>
                <span className="text-xs text-muted-foreground text-center">{avatar.description}</span>
              </button>
            );
          })}
        </div>

        <Button
          onClick={handleSubmit}
          disabled={!selected}
          className="w-full h-12 text-lg bg-primary hover:bg-primary/90"
        >
          Continue to Next Hand
        </Button>
      </CardContent>
    </Card>
  );
};
