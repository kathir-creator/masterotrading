import { ShoppingCart, TrendingUp, TrendingDown, Zap, ArrowRight } from 'lucide-react';
import { Stock, formatCurrency } from '@/lib/stockData';
import { Button } from '@/components/ui/button';

interface TradingPanelProps {
  stock: Stock | null;
  onTrade: () => void;
}

export const TradingPanel = ({ stock, onTrade }: TradingPanelProps) => {
  if (!stock) {
    return (
      <div className="game-card rounded-3xl p-6 text-center glow-card">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
          <ShoppingCart className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground font-medium">
          Select a stock to start trading
        </p>
      </div>
    );
  }

  const isPositive = stock.changePercent >= 0;

  return (
    <div className="game-card rounded-3xl p-5 glow-card">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          <h3 className="font-display font-bold text-lg">Quick Trade</h3>
        </div>
        <div className={`badge-pill ${isPositive ? 'badge-success' : 'badge-destructive'}`}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </div>
      </div>

      <div className="text-center mb-5 p-4 rounded-2xl bg-muted/30">
        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center border border-primary/20">
          <span className="font-display font-bold text-xl">{stock.symbol.slice(0, 2)}</span>
        </div>
        <div className="font-display text-2xl font-bold mb-1">{stock.symbol}</div>
        <div className="text-muted-foreground text-sm mb-3">{stock.name}</div>
        <div className="number-display text-3xl font-bold">{formatCurrency(stock.price)}</div>
      </div>

      <Button 
        onClick={onTrade}
        className="w-full h-14 btn-accent-gradient text-lg rounded-2xl group"
      >
        <ShoppingCart className="w-5 h-5 mr-2" />
        Trade {stock.symbol}
        <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
};
