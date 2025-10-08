import { Coins } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ChipCounterProps {
  chips: number;
  animate?: boolean;
}

export const ChipCounter = ({ chips, animate = false }: ChipCounterProps) => {
  const [displayChips, setDisplayChips] = useState(chips);

  useEffect(() => {
    if (animate) {
      const duration = 500;
      const steps = 20;
      const stepValue = (chips - displayChips) / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        if (currentStep >= steps) {
          setDisplayChips(chips);
          clearInterval(interval);
        } else {
          setDisplayChips(prev => Math.round(prev + stepValue));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    } else {
      setDisplayChips(chips);
    }
  }, [chips, animate, displayChips]);

  return (
    <div className="flex items-center gap-3 bg-card border-2 border-chip-gold rounded-lg px-4 py-2 shadow-lg">
      <Coins className="w-6 h-6 text-chip-gold animate-pulse-glow" />
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground">Chips</span>
        <span className="text-2xl font-bold text-chip-gold">{displayChips.toLocaleString()}</span>
      </div>
    </div>
  );
};
