import { useState, useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown, Star, StarOff, Search, Filter } from 'lucide-react';
import { Stock, formatCurrency, formatVolume } from '@/lib/stockData';

interface StockListProps {
  stocks: Stock[];
  watchlist: string[];
  selectedStock: Stock | null;
  onSelectStock: (stock: Stock) => void;
  onToggleWatchlist: (symbol: string) => void;
}

export const StockList = ({ 
  stocks, 
  watchlist, 
  selectedStock, 
  onSelectStock, 
  onToggleWatchlist 
}: StockListProps) => {
  const [filter, setFilter] = useState<'all' | 'watchlist' | 'gainers' | 'losers'>('all');
  const [priceFlash, setPriceFlash] = useState<Record<string, 'up' | 'down' | null>>({});
  const prevPrices = useRef<Record<string, number>>({});

  useEffect(() => {
    const newFlash: Record<string, 'up' | 'down' | null> = {};
    
    stocks.forEach(stock => {
      const prevPrice = prevPrices.current[stock.symbol];
      if (prevPrice !== undefined && prevPrice !== stock.price) {
        newFlash[stock.symbol] = stock.price > prevPrice ? 'up' : 'down';
      }
      prevPrices.current[stock.symbol] = stock.price;
    });

    if (Object.keys(newFlash).length > 0) {
      setPriceFlash(newFlash);
      setTimeout(() => setPriceFlash({}), 600);
    }
  }, [stocks]);

  const filteredStocks = stocks.filter(stock => {
    switch (filter) {
      case 'watchlist':
        return watchlist.includes(stock.symbol);
      case 'gainers':
        return stock.changePercent > 0;
      case 'losers':
        return stock.changePercent < 0;
      default:
        return true;
    }
  });

  const filterOptions = [
    { key: 'all', label: 'All', icon: Filter },
    { key: 'watchlist', label: '⭐', icon: Star },
    { key: 'gainers', label: '📈', icon: TrendingUp },
    { key: 'losers', label: '📉', icon: TrendingDown },
  ] as const;

  return (
    <div className="game-card rounded-3xl overflow-hidden h-full flex flex-col glow-card">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-bold text-lg">Stocks</h3>
          <span className="text-xs text-muted-foreground font-semibold bg-muted px-2 py-1 rounded-full">
            {filteredStocks.length} listed
          </span>
        </div>
        <div className="flex gap-1 bg-muted rounded-xl p-1">
          {filterOptions.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex-1 px-2 py-2 text-sm font-bold rounded-lg capitalize transition-all ${
                filter === f.key 
                  ? 'btn-primary-gradient' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-2">
        <div className="space-y-1">
          {filteredStocks.map((stock, index) => {
            const isSelected = selectedStock?.symbol === stock.symbol;
            const isPositive = stock.changePercent >= 0;
            const flash = priceFlash[stock.symbol];

            return (
              <div
                key={stock.symbol}
                onClick={() => onSelectStock(stock)}
                className={`stock-row flex items-center justify-between p-3 rounded-xl ${
                  isSelected ? 'selected' : ''
                } ${flash === 'up' ? 'animate-price-flash-up' : flash === 'down' ? 'animate-price-flash-down' : ''}`}
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-border/50">
                    <span className="font-display font-bold text-xs">{stock.symbol.slice(0, 2)}</span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm">{stock.symbol}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-20">{stock.name}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="number-display font-bold text-sm">
                      {formatCurrency(stock.price)}
                    </div>
                    <div className={`number-display text-xs font-semibold flex items-center justify-end gap-0.5 ${isPositive ? 'text-success' : 'text-destructive'}`}>
                      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWatchlist(stock.symbol);
                    }}
                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                  >
                    {watchlist.includes(stock.symbol) ? (
                      <Star className="w-4 h-4 text-warning fill-warning" />
                    ) : (
                      <StarOff className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
