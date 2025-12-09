import { Shield, BookOpen, Skull, Check } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface DifficultyModalProps {
  onSelect: (level: 'easy' | 'medium' | 'hard') => void;
}

export const DifficultyModal = ({ onSelect }: DifficultyModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-display font-bold text-gradient">Choose Your Challenge</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select how much guidance you want from the AI Advisor. You can't change this later for this session!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* EASY MODE */}
          <Card 
            onClick={() => onSelect('easy')}
            className="group relative overflow-hidden cursor-pointer hover:border-success/50 transition-all duration-300 hover:shadow-2xl hover:shadow-success/20 hover:-translate-y-2 border-2 border-transparent bg-card/50"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-8 text-center space-y-6 relative z-10">
              <div className="w-20 h-20 mx-auto rounded-full bg-success/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-10 h-10 text-success" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Rookie (Easy)</h3>
                <p className="text-muted-foreground text-sm">
                  "I'm new to this. Teach me everything."
                </p>
              </div>
              <ul className="text-sm text-left space-y-3 bg-background/50 p-4 rounded-xl">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-success mt-0.5" />
                  <span>Outcomes explained after every move</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-success mt-0.5" />
                  <span>Full guidance on what decisions mean</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* MEDIUM MODE */}
          <Card 
            onClick={() => onSelect('medium')}
            className="group relative overflow-hidden cursor-pointer hover:border-warning/50 transition-all duration-300 hover:shadow-2xl hover:shadow-warning/20 hover:-translate-y-2 border-2 border-transparent bg-card/50"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-warning/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-8 text-center space-y-6 relative z-10">
              <div className="w-20 h-20 mx-auto rounded-full bg-warning/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield className="w-10 h-10 text-warning" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Trader (Medium)</h3>
                <p className="text-muted-foreground text-sm">
                  "I know the basics. Just warn me if I mess up."
                </p>
              </div>
              <ul className="text-sm text-left space-y-3 bg-background/50 p-4 rounded-xl">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-warning mt-0.5" />
                  <span>Warnings for high-risk trades</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-warning mt-0.5" />
                  <span>Alerts on poor diversification</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* HARD MODE */}
          <Card 
            onClick={() => onSelect('hard')}
            className="group relative overflow-hidden cursor-pointer hover:border-destructive/50 transition-all duration-300 hover:shadow-2xl hover:shadow-destructive/20 hover:-translate-y-2 border-2 border-transparent bg-card/50"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-destructive/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="p-8 text-center space-y-6 relative z-10">
              <div className="w-20 h-20 mx-auto rounded-full bg-destructive/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Skull className="w-10 h-10 text-destructive" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Pro (Hard)</h3>
                <p className="text-muted-foreground text-sm">
                  "Silence. I know what I'm doing."
                </p>
              </div>
              <ul className="text-sm text-left space-y-3 bg-background/50 p-4 rounded-xl">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-destructive mt-0.5" />
                  <span>No feedback</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-destructive mt-0.5" />
                  <span>Real market experience</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
