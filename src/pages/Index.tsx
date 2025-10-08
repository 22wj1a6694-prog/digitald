import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Trophy, Brain, Target, TrendingUp } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-12 h-12 text-primary" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-chip-gold bg-clip-text text-transparent">
              Digital Dronacharya
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground leading-relaxed">
            An AI-powered poker-style assessment system that transforms learning into an engaging game.
            Each hand contains 6 questions spanning Bloom's taxonomy levels. Bet chips based on your confidence!
          </p>

          <div className="flex gap-4 justify-center pt-6">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
              <Link to="/game">
                Start Playing
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6">
              <Link to="/dashboard">
                View Dashboard
              </Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-6 space-y-3">
            <Brain className="w-10 h-10 text-bloom-analyze" />
            <h3 className="text-xl font-semibold">Bloom's Taxonomy</h3>
            <p className="text-muted-foreground">
              Questions spanning all six cognitive levels: Remember, Understand, Apply, Analyze, Evaluate, and Create.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-3">
            <Target className="w-10 h-10 text-chip-gold" />
            <h3 className="text-xl font-semibold">Confidence Betting</h3>
            <p className="text-muted-foreground">
              Bet chips based on your confidence: All-in (+3/-2), Show for hints (+2/-1), or Fold (0 chips).
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-3">
            <TrendingUp className="w-10 h-10 text-chip-green" />
            <h3 className="text-xl font-semibold">Track Progress</h3>
            <p className="text-muted-foreground">
              Monitor your performance with detailed metrics and insights across multiple learning sessions.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-center">How It Works</h2>
          
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-lg">Answer Questions</h3>
                <p className="text-muted-foreground">
                  Each hand contains 6 questions spanning different Bloom's taxonomy levels.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-lg">Place Your Bet</h3>
                <p className="text-muted-foreground">
                  Choose All-in (+3/-2 chips), Show for a hint (+2/-1 chips), or Fold (0 chips).
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-lg">Reflect & Learn</h3>
                <p className="text-muted-foreground">
                  After each hand, select an avatar (Lion, Fox, Turtle, Owl, or Mirror) reflecting your play-style and see detailed feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
