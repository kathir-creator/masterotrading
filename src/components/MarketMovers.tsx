import { TrendingUp, TrendingDown, Flame, Trophy, Zap } from 'lucide-react';
import { Stock, formatCurrency } from '@/lib/stockData';

interface MarketMoversProps {
  stocks: Stock[];
  onSelectStock: (stock: Stock) => void;
}

const CardWrapper = ({ 
  children, 
  title, 
  icon: Icon, 
  iconColor,
  delay 
}: { 
  children: React.ReactNode; 
  title: string; 
  icon: typeof TrendingUp;
  iconColor: string;
  delay: number;
}) => (
  <div 
    className="game-card rounded-3xl p-5 glow-card"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 rounded-xl ${iconColor} flex items-center justify-center`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-display font-bold">{title}</h3>
    </div>
    {children}
  </div>
);

const StockItem = ({ 
  stock, 
  index, 
  valueContent,
  onSelectStock 
}: { 
  stock: Stock; 
  index: number; 
  valueContent: React.ReactNode;
  onSelectStock: (stock: Stock) => void;
}) => (
  <div
    onClick={() => onSelectStock(stock)}
    className="flex items-center justify-between cursor-pointer hover:bg-muted/50 p-3 rounded-xl transition-all group"
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-xs font-display font-bold border border-border/50">
        {index + 1}
      </div>
      <div>
        <div className="font-display font-bold text-sm group-hover:text-primary transition-colors">{stock.symbol}</div>
        <div className="text-xs text-muted-foreground">{formatCurrency(stock.price)}</div>
      </div>
    </div>
    {valueContent}
  </div>
);

export const MarketMovers = ({ stocks, onSelectStock }: MarketMoversProps) => {
  const topGainers = [...stocks]
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 3);

  const topLosers = [...stocks]
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 3);

  const mostActive = [...stocks]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <CardWrapper 
        title="🏆 Top Gainers" 
        icon={TrendingUp} 
        iconColor="bg-success/20 text-success"
        delay={0}
      >
        <div className="space-y-2">
          {topGainers.map((stock, i) => (
            <StockItem 
              key={stock.symbol} 
              stock={stock} 
              index={i}
              onSelectStock={onSelectStock}
              valueContent={
                <div className="badge-success text-xs">
                  <TrendingUp className="w-3 h-3" />
                  +{stock.changePercent.toFixed(2)}%
                </div>
              }
            />
          ))}
        </div>
      </CardWrapper>

      <CardWrapper 
        title="📉 Top Losers" 
        icon={TrendingDown} 
        iconColor="bg-destructive/20 text-destructive"
        delay={100}
      >
        <div className="space-y-2">
          {topLosers.map((stock, i) => (
            <StockItem 
              key={stock.symbol} 
              stock={stock} 
              index={i}
              onSelectStock={onSelectStock}
              valueContent={
                <div className="badge-destructive text-xs">
                  <TrendingDown className="w-3 h-3" />
                  {stock.changePercent.toFixed(2)}%
                </div>
              }
            />
          ))}
        </div>
      </CardWrapper>

      <CardWrapper 
        title="🔥 Most Active" 
        icon={Flame} 
        iconColor="bg-warning/20 text-warning"
        delay={200}
      >
        <div className="space-y-2">
          {mostActive.map((stock, i) => (
            <StockItem 
              key={stock.symbol} 
              stock={stock} 
              index={i}
              onSelectStock={onSelectStock}
              valueContent={
                <div className="badge-primary text-xs">
                  <Zap className="w-3 h-3" />
                  {(stock.volume / 1000000).toFixed(1)}M
                </div>
              }
            />
          ))}
        </div>
      </CardWrapper>
    </div>
  );
};
