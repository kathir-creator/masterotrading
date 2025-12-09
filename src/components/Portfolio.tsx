import { TrendingUp, TrendingDown, Briefcase, ArrowRight } from 'lucide-react';
import { PortfolioItem, Stock, formatCurrency } from '@/lib/stockData';

interface PortfolioProps {
  portfolio: PortfolioItem[];
  stocks: Stock[];
  onSelectStock: (stock: Stock) => void;
}

export const Portfolio = ({ portfolio, stocks, onSelectStock }: PortfolioProps) => {
  return (
    <div className="game-card rounded-3xl overflow-hidden glow-card">
      <div className="p-5 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-bold text-lg">Your Holdings</h3>
        </div>
        {portfolio.length > 0 && (
          <span className="badge-primary text-xs">
            {portfolio.length} positions
          </span>
        )}
      </div>

      {portfolio.length === 0 ? (
        <div className="p-12 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-muted flex items-center justify-center">
            <Briefcase className="w-10 h-10 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground font-semibold mb-2">No holdings yet</p>
          <p className="text-sm text-muted-foreground">Start trading to build your portfolio!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="text-xs text-muted-foreground border-b border-border/30">
              <tr>
                <th className="text-left p-4 font-semibold">Stock</th>
                <th className="text-right p-4 font-semibold">Shares</th>
                <th className="text-right p-4 font-semibold hidden sm:table-cell">Avg Cost</th>
                <th className="text-right p-4 font-semibold">Current</th>
                <th className="text-right p-4 font-semibold hidden sm:table-cell">Value</th>
                <th className="text-right p-4 font-semibold">P&L</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((item, index) => {
                const stock = stocks.find(s => s.symbol === item.symbol);
                const currentValue = item.currentPrice * item.shares;
                const costBasis = item.avgPrice * item.shares;
                const pnl = currentValue - costBasis;
                const pnlPercent = (pnl / costBasis) * 100;
                const isPositive = pnl >= 0;

                return (
                  <tr
                    key={item.symbol}
                    onClick={() => stock && onSelectStock(stock)}
                    className="stock-row border-b border-border/20 animate-fade-in group"
                    style={{ animationDelay: `${index * 80}ms` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border/50">
                          <span className="font-display font-bold text-xs">{item.symbol.slice(0, 2)}</span>
                        </div>
                        <div>
                          <div className="font-display font-bold text-sm group-hover:text-primary transition-colors">{item.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right number-display font-semibold">{item.shares}</td>
                    <td className="p-4 text-right number-display text-muted-foreground hidden sm:table-cell">
                      {formatCurrency(item.avgPrice)}
                    </td>
                    <td className="p-4 text-right number-display font-semibold">{formatCurrency(item.currentPrice)}</td>
                    <td className="p-4 text-right number-display font-bold hidden sm:table-cell">
                      {formatCurrency(currentValue)}
                    </td>
                    <td className={`p-4 text-right`}>
                      <div className={`inline-flex flex-col items-end ${isPositive ? 'text-success' : 'text-destructive'}`}>
                        <div className="flex items-center gap-1 font-bold number-display">
                          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                          {isPositive ? '+' : ''}{formatCurrency(pnl)}
                        </div>
                        <div className="text-xs font-semibold">{isPositive ? '+' : ''}{pnlPercent.toFixed(2)}%</div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
