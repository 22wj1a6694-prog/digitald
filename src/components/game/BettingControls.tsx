import { Button } from '@/components/ui/button';
import { BettingAction } from '@/types/game';
import { Zap, Eye, X, Coins } from 'lucide-react';

interface BettingControlsProps {
  onBet: (action: BettingAction) => void;
  disabled: boolean;
  selectedAnswer: number | null;
}

export const BettingControls = ({ onBet, disabled, selectedAnswer }: BettingControlsProps) => {
  const isAnswerSelected = selectedAnswer !== null;

  return (
    <div className="flex flex-col gap-4 w-full max-w-3xl mx-auto">
      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-center">Place Your Bet</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            onClick={() => onBet('all-in')}
            disabled={disabled || !isAnswerSelected}
            className="bg-chip-gold hover:bg-chip-gold/90 text-primary-foreground h-20 text-lg font-bold shadow-lg hover:scale-105 transition-transform"
          >
            <Zap className="w-6 h-6 mr-2" />
            <div className="flex flex-col items-start">
              <span>All-In</span>
              <span className="text-xs font-normal opacity-80">Max confidence!</span>
            </div>
          </Button>

          <Button
            onClick={() => onBet('show')}
            disabled={disabled || !isAnswerSelected}
            className="bg-chip-blue hover:bg-chip-blue/90 text-foreground h-20 text-lg font-bold shadow-lg hover:scale-105 transition-transform"
          >
            <Eye className="w-6 h-6 mr-2" />
            <div className="flex flex-col items-start">
              <span>Show</span>
              <span className="text-xs font-normal opacity-80">Get a hint</span>
            </div>
          </Button>

          <Button
            onClick={() => onBet('fold')}
            disabled={disabled}
            variant="destructive"
            className="h-20 text-lg font-bold shadow-lg hover:scale-105 transition-transform"
          >
            <X className="w-6 h-6 mr-2" />
            <div className="flex flex-col items-start">
              <span>Fold</span>
              <span className="text-xs font-normal opacity-80">Skip question</span>
            </div>
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 text-xs text-muted-foreground pt-2">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-chip-gold" />
            <span>+3/-2 chips</span>
          </div>
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-chip-blue" />
            <span>+2/-1 chips</span>
          </div>
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-chip-red" />
            <span>0 chips</span>
          </div>
        </div>
      </div>

      {!isAnswerSelected && !disabled && (
        <p className="text-center text-sm text-muted-foreground animate-pulse">
          Select an answer before placing your bet
        </p>
      )}
    </div>
  );
};
