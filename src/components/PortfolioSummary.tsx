import { Wallet, TrendingUp, TrendingDown, PieChart, Sparkles, Target, Activity } from 'lucide-react';
import { formatCurrency, Transaction } from '@/lib/stockData';

interface PortfolioSummaryProps {
  cash: number;
  portfolioValue: number;
  totalPnL: number;
  totalPnLPercent: number;
  realizedGains?: number;
  transactions: Transaction[];
}

export const PortfolioSummary = ({ cash, portfolioValue, totalPnL, totalPnLPercent, realizedGains = 0, transactions = [] }: PortfolioSummaryProps) => {
  const totalValue = cash + portfolioValue;
  const isPositive = totalPnL >= 0;
  const isRealizedPositive = realizedGains >= 0;

  // Calculate Trade Stats
  const totalTrades = transactions.length;
  const profitedTrades = transactions.filter(t => t.type === 'SELL' && (t.gainLoss || 0) > 0).length;
  const lossTrades = transactions.filter(t => t.type === 'SELL' && (t.gainLoss || 0) < 0).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {/* Total Portfolio - Featured Card */}
      <div className="stat-card animate-fade-in border-glow" style={{ animationDelay: '0ms' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <PieChart className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-muted-foreground text-sm font-semibold">Total Portfolio</span>
          </div>
          <Sparkles className="w-5 h-5 text-primary animate-bounce-subtle" />
        </div>
        <div className="number-display text-3xl font-bold mb-1">{formatCurrency(totalValue)}</div>
        <div className={`text-sm font-bold flex items-center gap-1.5 ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {isPositive ? '+' : ''}{formatCurrency(totalPnL)} 
          <span className="text-xs opacity-80">({totalPnLPercent.toFixed(2)}%)</span>
        </div>
      </div>

      {/* Holdings Value */}
      <div className="stat-card animate-fade-in" style={{ animationDelay: '100ms' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-success" />
            </div>
            <span className="text-muted-foreground text-sm font-semibold">Holdings</span>
          </div>
        </div>
        <div className="number-display text-2xl font-bold mb-1">{formatCurrency(portfolioValue)}</div>
        <div className="text-xs text-muted-foreground font-medium">Invested in stocks</div>
      </div>

      {/* Available Cash */}
      <div className="stat-card animate-fade-in" style={{ animationDelay: '200ms' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-warning" />
            </div>
            <span className="text-muted-foreground text-sm font-semibold">Cash</span>
          </div>
        </div>
        <div className="number-display text-2xl font-bold mb-1">{formatCurrency(cash)}</div>
        <div className="text-xs text-muted-foreground font-medium">Ready to invest</div>
      </div>

      {/* Unrealized P&L */}
      <div className="stat-card animate-fade-in" style={{ animationDelay: '300ms' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-xl ${isPositive ? 'bg-success/20' : 'bg-destructive/20'} flex items-center justify-center`}>
              {isPositive ? <TrendingUp className="w-5 h-5 text-success" /> : <TrendingDown className="w-5 h-5 text-destructive" />}
            </div>
            <span className="text-muted-foreground text-sm font-semibold">Unrealized P&L</span>
          </div>
        </div>
        <div className={`number-display text-2xl font-bold mb-1 ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? '+' : ''}{formatCurrency(totalPnL)}
        </div>
        <div className={`text-xs font-bold ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? '+' : ''}{totalPnLPercent.toFixed(2)}%
        </div>
      </div>

      {/* Realized Gains */}
      <div className="stat-card animate-fade-in" style={{ animationDelay: '400ms' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-xl ${isRealizedPositive ? 'bg-blue-500/20' : 'bg-destructive/20'} flex items-center justify-center`}>
               <Sparkles className={`w-5 h-5 ${isRealizedPositive ? 'text-blue-500' : 'text-destructive'}`} />
            </div>
            <span className="text-muted-foreground text-sm font-semibold">Total Profit</span>
          </div>
        </div>
        <div className={`number-display text-2xl font-bold mb-1 ${isRealizedPositive ? 'text-blue-500' : 'text-destructive'}`}>
          {isRealizedPositive ? '+' : ''}{formatCurrency(realizedGains)}
        </div>
        <div className="text-xs text-muted-foreground font-medium">Realized Earnings</div>
      </div>

       {/* Trade Activity Stats (New) */}
       <div className="stat-card animate-fade-in" style={{ animationDelay: '500ms' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
               <Activity className="w-5 h-5 text-purple-500" />
            </div>
            <span className="text-muted-foreground text-sm font-semibold">Activity</span>
          </div>
        </div>
        <div className="flex justify-between items-end">
           <div>
              <div className="text-2xl font-bold mb-1">{totalTrades}</div>
              <div className="text-xs text-muted-foreground font-medium">Total Trades</div>
           </div>
           
           <div className="text-right space-y-1">
              <div className="text-xs font-medium text-success flex items-center justify-end gap-1">
                <span className="font-bold">{profitedTrades}</span> Wins
              </div>
              <div className="text-xs font-medium text-destructive flex items-center justify-end gap-1">
                <span className="font-bold">{lossTrades}</span> Losses
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
