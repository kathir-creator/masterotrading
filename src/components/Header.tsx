import { TrendingUp, TrendingDown, Trophy, Zap, LogOut } from 'lucide-react';
import { Stock } from '@/lib/stockData';
import { useAuth } from '@/contexts/AuthContext';

interface HeaderProps {
  stocks: Stock[];
  isMarketOpen: boolean;
}

export const Header = ({ stocks, isMarketOpen }: HeaderProps) => {
  const { logout } = useAuth();
  const marketStats = {
    gainers: stocks.filter(s => s.changePercent > 0).length,
    losers: stocks.filter(s => s.changePercent < 0).length,
  };

  return (
    <header className="border-b border-border/50 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
      {/* Ticker Strip */}
      <div className="border-b border-border/30 overflow-hidden bg-muted/20">
        <div className="flex ticker-scroll">
          {[...stocks, ...stocks].map((stock, i) => (
            <div 
              key={`${stock.symbol}-${i}`}
              className="flex items-center gap-2 px-5 py-2 border-r border-border/20 whitespace-nowrap"
            >
              <span className="font-display text-sm font-semibold">{stock.symbol}</span>
              <span className="font-display text-sm text-muted-foreground">${stock.price.toFixed(2)}</span>
              <span className={`font-display text-xs flex items-center gap-0.5 ${stock.changePercent >= 0 ? 'text-success' : 'text-destructive'}`}>
                {stock.changePercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shadow-lg shadow-primary/25 animate-float overflow-hidden border border-white/20">
             <img src="/logo.png" alt="App Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-primary">MasterOTrading</h1>
            <p className="text-xs text-muted-foreground font-medium">Learn Trading Risk-Free</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-5">
            <div className="flex items-center gap-2 bg-success/10 px-3 py-1.5 rounded-full">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm font-semibold text-success">{marketStats.gainers} Up</span>
            </div>
            <div className="flex items-center gap-2 bg-destructive/10 px-3 py-1.5 rounded-full">
              <TrendingDown className="w-4 h-4 text-destructive" />
              <span className="text-sm font-semibold text-destructive">{marketStats.losers} Down</span>
            </div>
          </div>

          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
            isMarketOpen 
              ? 'bg-success/20 text-success border border-success/30' 
              : 'bg-destructive/20 text-destructive border border-destructive/30'
          }`}>
            <span className={`w-2.5 h-2.5 rounded-full ${isMarketOpen ? 'bg-success animate-pulse' : 'bg-destructive'}`} />
            {isMarketOpen ? 'LIVE' : 'CLOSED'}
          </div>

          <button 
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold bg-muted hover:bg-muted/80 text-muted-foreground transition-all ml-2"
          >
             <LogOut className="w-4 h-4" />
             <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
