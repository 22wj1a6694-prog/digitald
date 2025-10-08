import { Question, BloomLevel } from '@/types/game';
import { bloomLevelInfo } from '@/data/mockQuestions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Circle } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  showHint: boolean;
  revealed: boolean;
}

export const QuestionCard = ({
  question,
  selectedAnswer,
  onSelectAnswer,
  showHint,
  revealed,
}: QuestionCardProps) => {
  const bloomInfo = bloomLevelInfo[question.bloomLevel];

  const getOptionStyle = (index: number) => {
    if (!revealed) {
      return selectedAnswer === index
        ? 'border-primary bg-primary/10'
        : 'border-border hover:border-primary/50';
    }

    if (index === question.correctAnswer) {
      return 'border-chip-green bg-chip-green/10';
    }

    if (selectedAnswer === index && index !== question.correctAnswer) {
      return 'border-chip-red bg-chip-red/10';
    }

    return 'border-border opacity-60';
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-xl border-2 animate-fade-in">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between">
          <Badge className={`bg-${bloomInfo.color} text-foreground`}>
            {bloomInfo.label}
          </Badge>
          <span className="text-sm text-muted-foreground">{bloomInfo.description}</span>
        </div>
        <CardTitle className="text-2xl leading-relaxed">{question.text}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant="outline"
              className={`w-full justify-start text-left h-auto py-4 px-4 transition-all ${getOptionStyle(
                index
              )}`}
              onClick={() => !revealed && onSelectAnswer(index)}
              disabled={revealed}
            >
              <span className="flex items-center gap-3 w-full">
                {revealed && index === question.correctAnswer ? (
                  <CheckCircle2 className="w-5 h-5 text-chip-green flex-shrink-0" />
                ) : (
                  <Circle
                    className={`w-5 h-5 flex-shrink-0 ${
                      selectedAnswer === index ? 'fill-primary' : ''
                    }`}
                  />
                )}
                <span className="flex-1">{option}</span>
              </span>
            </Button>
          ))}
        </div>

        {showHint && !revealed && (
          <div className="bg-accent/20 border border-accent rounded-lg p-4 animate-slide-in">
            <p className="text-sm">
              <strong className="text-accent">Hint:</strong> {question.hint}
            </p>
          </div>
        )}

        {revealed && (
          <div className="bg-secondary/20 border border-secondary rounded-lg p-4 animate-slide-in">
            <p className="text-sm">
              <strong className="text-secondary">Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
