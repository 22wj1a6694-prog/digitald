import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile, Meh, Frown, TrendingUp, Target, Brain } from 'lucide-react';

interface AvatarReflectionProps {
  onComplete: (avatar: string) => void;
}

const avatars = [
  { id: 'confident', icon: Smile, label: 'Confident', color: 'text-chip-green' },
  { id: 'neutral', icon: Meh, label: 'Neutral', color: 'text-chip-blue' },
  { id: 'struggling', icon: Frown, label: 'Struggling', color: 'text-chip-red' },
  { id: 'improving', icon: TrendingUp, label: 'Improving', color: 'text-primary' },
  { id: 'focused', icon: Target, label: 'Focused', color: 'text-accent' },
  { id: 'thoughtful', icon: Brain, label: 'Thoughtful', color: 'text-secondary' },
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {avatars.map((avatar) => {
            const Icon = avatar.icon;
            return (
              <button
                key={avatar.id}
                onClick={() => handleSelect(avatar.id)}
                className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all hover:scale-105 ${
                  selected === avatar.id
                    ? 'border-primary bg-primary/10 shadow-lg'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <Icon className={`w-12 h-12 ${avatar.color}`} />
                <span className="font-medium">{avatar.label}</span>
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
