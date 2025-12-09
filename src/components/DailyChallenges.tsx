
import { Challenge, formatCurrency } from "@/lib/stockData";
import { Trophy, CheckCircle, Circle, ArrowRight } from "lucide-react";

interface DailyChallengesProps {
  challenges: Challenge[];
  onClaim: (id: string) => void;
}

export const DailyChallenges = ({ challenges, onClaim }: DailyChallengesProps) => {
  const completedCount = challenges.filter(c => c.completed).length;
  const progressPercentage = (completedCount / challenges.length) * 100;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" /> Daily Challenges
          </h2>
          <p className="text-muted-foreground">Complete tasks to earn bonus cash</p>
        </div>
        <div className="text-right">
          <span className="text-sm font-medium text-muted-foreground">Progress</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-yellow-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <span className="text-sm font-bold">{completedCount}/{challenges.length}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((challenge) => (
          <div 
            key={challenge.id} 
            className={`relative p-6 rounded-2xl border transition-all ${
              challenge.completed 
                ? 'bg-yellow-500/10 border-yellow-500/50' 
                : 'bg-card border-border/50 hover:border-border'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                challenge.completed ? 'bg-yellow-500 text-black' : 'bg-muted text-muted-foreground'
              }`}>
                {challenge.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
              </div>
              <div className="px-3 py-1 rounded-full bg-background border border-border/50 text-xs font-bold font-mono">
                +{formatCurrency(challenge.reward)}
              </div>
            </div>
            
            <h3 className="font-bold text-lg mb-1">{challenge.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{challenge.description}</p>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Progress</span>
                <span>{Math.floor(challenge.progress)} / {challenge.target}</span>
              </div>
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${challenge.completed ? 'bg-yellow-500' : 'bg-primary'}`}
                  style={{ width: `${Math.min((challenge.progress / challenge.target) * 100, 100)}%` }}
                />
              </div>
            </div>

            {challenge.completed && !challenge.claimed && (
              <button 
                onClick={() => onClaim(challenge.id)}
                className="mt-4 w-full py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl transition-colors flex items-center justify-center gap-2 animate-bounce-subtle"
              >
                Claim Reward <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {challenge.claimed && (
              <div className="mt-4 w-full py-2 text-center text-yellow-600 font-bold text-sm bg-yellow-500/20 rounded-xl">
                Reward Claimed
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
``