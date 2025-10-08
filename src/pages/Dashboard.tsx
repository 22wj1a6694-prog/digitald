import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Trophy, Target, TrendingUp, Award, Brain, Zap } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-6xl space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Game
            </Link>
          </Button>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Chips</CardTitle>
              <Trophy className="h-4 w-4 text-chip-gold" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chip-gold">100</div>
              <p className="text-xs text-muted-foreground">Starting balance</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Bloom Proficiency</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">Average across all levels</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Risk Appetite</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45%</div>
              <p className="text-xs text-muted-foreground">All-in Ratio (AIR)</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Decision Quality</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">82%</div>
              <p className="text-xs text-muted-foreground">DMS Score</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Metacognitive Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Self-awareness score</span>
                <span className="text-2xl font-bold">67%</span>
              </div>
              <p className="text-sm text-muted-foreground">
                How well your avatar selections match your actual play patterns
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Hands</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="font-medium">Hand #1 - Quadratic Equations</p>
                  <p className="text-sm text-muted-foreground">Avatar: 🦊 Fox (Strategic)</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-chip-green">+12 chips</p>
                  <p className="text-sm text-muted-foreground">AIR: 50% | SR: 33% | FR: 17%</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Complete more hands to see detailed analytics and trend charts. Metrics include BPI (Bloom Proficiency Index), CCG (Confidence Calibration Gap), and PLI (Process vs. Luck Index).
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
