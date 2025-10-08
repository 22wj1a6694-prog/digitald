import { useState } from 'react';
import { GameHeader } from '@/components/game/GameHeader';
import { ChipCounter } from '@/components/game/ChipCounter';
import { ProgressBar } from '@/components/game/ProgressBar';
import { QuestionCard } from '@/components/game/QuestionCard';
import { BettingControls } from '@/components/game/BettingControls';
import { AvatarReflection } from '@/components/game/AvatarReflection';
import { mockQuestions } from '@/data/mockQuestions';
import { BettingAction, GameState } from '@/types/game';
import { toast } from 'sonner';

const INITIAL_CHIPS = 100;
const QUESTIONS_PER_HAND = 6;
const NORMAL_TIME_PER_QUESTION = 30; // seconds

export default function Game() {
  const [gameState, setGameState] = useState<GameState>({
    currentHandIndex: 0,
    currentQuestionIndex: 0,
    chips: INITIAL_CHIPS,
    totalHands: 1,
    score: 0,
    history: [],
  });

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showReflection, setShowReflection] = useState(false);
  const [lastChipChange, setLastChipChange] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [handActions, setHandActions] = useState({ allIn: 0, show: 0, fold: 0 });

  const currentQuestion = mockQuestions[gameState.currentQuestionIndex];
  const isHandComplete = gameState.currentQuestionIndex >= QUESTIONS_PER_HAND;

  const handleBet = (action: BettingAction) => {
    if (revealed || (selectedAnswer === null && action !== 'fold')) return;

    const timeElapsed = (Date.now() - questionStartTime) / 1000;
    const isFastAnswer = timeElapsed < NORMAL_TIME_PER_QUESTION * 0.7;
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const isCreateQuestion = currentQuestion.bloomLevel === 'create';

    let chipChange = 0;
    let shouldReveal = false;

    // Update hand actions tracking
    setHandActions(prev => ({
      ...prev,
      allIn: action === 'all-in' ? prev.allIn + 1 : prev.allIn,
      show: action === 'show' ? prev.show + 1 : prev.show,
      fold: action === 'fold' ? prev.fold + 1 : prev.fold,
    }));

    switch (action) {
      case 'all-in':
        shouldReveal = true;
        if (isCorrect) {
          // Create question bonus: +5 instead of +3
          chipChange = isCreateQuestion ? 5 : 3;
        } else {
          chipChange = -2;
          // Additional penalty for fast wrong answer
          if (isFastAnswer) {
            chipChange -= 0.5;
          }
        }
        break;
      case 'show':
        setShowHint(true);
        shouldReveal = true;
        chipChange = isCorrect ? 2 : -1;
        break;
      case 'fold':
        chipChange = 0; // No chip change for fold
        shouldReveal = true;
        break;
    }

    if (shouldReveal) {
      setRevealed(true);
      setLastChipChange(chipChange);
      
      setGameState((prev) => ({
        ...prev,
        chips: prev.chips + chipChange,
        score: prev.score + (chipChange > 0 ? 1 : 0),
      }));

      if (chipChange > 0) {
        toast.success(`Correct! +${chipChange} chips`, {
          description: currentQuestion.explanation,
        });
      } else {
        toast.error(`Wrong! ${chipChange} chips`, {
          description: currentQuestion.explanation,
        });
      }

      // Move to next question after delay
      setTimeout(() => {
        if (gameState.currentQuestionIndex + 1 >= QUESTIONS_PER_HAND) {
          setShowReflection(true);
        } else {
          nextQuestion();
        }
      }, 3000);
    }
  };

  const nextQuestion = () => {
    setGameState((prev) => ({
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex + 1,
    }));
    setSelectedAnswer(null);
    setShowHint(false);
    setRevealed(false);
    setQuestionStartTime(Date.now());
  };

  const handleReflectionComplete = (avatar: string) => {
    // Calculate metrics for this hand
    const AIR = handActions.allIn / QUESTIONS_PER_HAND;
    const SR = handActions.show / QUESTIONS_PER_HAND;
    const FR = handActions.fold / QUESTIONS_PER_HAND;

    toast.success('Hand complete! Starting next hand...', {
      description: `You selected: ${avatar}`,
    });

    setGameState((prev) => ({
      ...prev,
      currentHandIndex: prev.currentHandIndex + 1,
      currentQuestionIndex: 0,
      history: [
        ...prev.history,
        {
          handNumber: prev.currentHandIndex + 1,
          questionsAnswered: QUESTIONS_PER_HAND,
          chipsWon: lastChipChange > 0 ? lastChipChange : 0,
          chipsLost: lastChipChange < 0 ? Math.abs(lastChipChange) : 0,
          accuracy: (prev.score / QUESTIONS_PER_HAND) * 100,
          avatar,
          AIR,
          SR,
          FR,
        },
      ],
    }));

    setShowReflection(false);
    setSelectedAnswer(null);
    setShowHint(false);
    setRevealed(false);
    setQuestionStartTime(Date.now());
    setHandActions({ allIn: 0, show: 0, fold: 0 });
  };

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* HUD */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <ChipCounter chips={gameState.chips} animate={lastChipChange !== 0} />
          
          <div className="flex-1 max-w-md">
            <ProgressBar
              current={gameState.currentQuestionIndex}
              total={QUESTIONS_PER_HAND}
              label={`Hand ${gameState.currentHandIndex + 1} - Question Progress`}
            />
          </div>

          <div className="text-right">
            <div className="text-sm text-muted-foreground">Score</div>
            <div className="text-2xl font-bold text-primary">{gameState.score}</div>
          </div>
        </div>

        {/* Main Game Area */}
        {showReflection ? (
          <AvatarReflection onComplete={handleReflectionComplete} />
        ) : (
          <div className="space-y-6">
            <QuestionCard
              question={currentQuestion}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={setSelectedAnswer}
              showHint={showHint}
              revealed={revealed}
            />

            {!revealed && (
              <BettingControls
                onBet={handleBet}
                disabled={revealed}
                selectedAnswer={selectedAnswer}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
