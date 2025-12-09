import { useState } from 'react';
import { X, TrendingUp, TrendingDown, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Stock, PortfolioItem, formatCurrency } from '@/lib/stockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TradeModalProps {
  stock: Stock;
  portfolio: PortfolioItem[];
  cash: number;
  onClose: () => void;
  onBuy: (symbol: string, shares: number, stopLoss?: number, takeProfit?: number) => boolean;
  onSell: (symbol: string, shares: number) => boolean;
}

export const TradeModal = ({ stock, portfolio, cash, onClose, onBuy, onSell }: TradeModalProps) => {
  const [mode, setMode] = useState<'buy' | 'sell'>('buy');
  const [shares, setShares] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [error, setError] = useState('');

  const portfolioItem = portfolio.find(p => p.symbol === stock.symbol);
  const buyingPower = cash * 2;
  const maxBuyShares = Math.floor(buyingPower / stock.price);
  const maxSellShares = portfolioItem?.shares || 0;
  const sharesNum = parseInt(shares) || 0;
  const totalCost = sharesNum * stock.price;

  const handleTrade = () => {
    setError('');
    
    if (sharesNum <= 0) {
      setError('Please enter a valid number of shares');
      return;
    }

    if (mode === 'buy') {
      if (totalCost > buyingPower) {
        setError('Insufficient buying power');
        return;
      }
      const sl = stopLoss ? parseFloat(stopLoss) : undefined;
      const tp = takeProfit ? parseFloat(takeProfit) : undefined;

      if (sl && sl >= stock.price) { setError('Stop Loss must be below buy price'); return; }
      if (tp && tp <= stock.price) { setError('Take Profit must be above buy price'); return; }

      const success = onBuy(stock.symbol, sharesNum, sl, tp);
      if (success) {
        onClose();
      }
    } else {
      if (sharesNum > maxSellShares) {
        setError(`You only own ${maxSellShares} shares`);
        return;
      }
      const success = onSell(stock.symbol, sharesNum);
      if (success) {
        onClose();
      }
    }
  };

  const setPercent = (pct: number) => {
    const max = mode === 'buy' ? maxBuyShares : maxSellShares;
    setShares(Math.floor(max * pct).toString());
  };

  const isPositive = stock.changePercent >= 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative game-card rounded-3xl p-6 w-full max-w-md animate-scale-in border-glow max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 hover:bg-muted rounded-xl transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center border border-primary/20">
              <span className="font-display font-bold text-xl">{stock.symbol.slice(0, 2)}</span>
            </div>
            <div>
              <h2 className="text-xl font-display font-bold">{stock.symbol}</h2>
              <span className="text-sm text-muted-foreground">{stock.name}</span>
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="number-display text-3xl font-bold">{formatCurrency(stock.price)}</span>
            <div className={`badge-pill ${isPositive ? 'badge-success' : 'badge-destructive'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
            </div>
          </div>
        </div>

        <div className="flex gap-2 bg-muted rounded-2xl p-1.5 mb-6">
          <button
            onClick={() => setMode('buy')}
            className={`flex-1 py-3 font-bold rounded-xl transition-all ${
              mode === 'buy' 
                ? 'bg-success text-success-foreground shadow-lg' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setMode('sell')}
            className={`flex-1 py-3 font-bold rounded-xl transition-all ${
              mode === 'sell' 
                ? 'bg-destructive text-destructive-foreground shadow-lg' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Sell
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block font-semibold">Number of Shares</label>
            <div className="flex gap-2 mb-2">
               <Input
                 type="number"
                 value={shares}
                 onChange={(e) => setShares(e.target.value)}
                 placeholder="0"
                 className="font-display text-xl h-12 rounded-xl bg-muted border-border flex-1"
                 min="1"
               />
            </div>
            {/* Position Sizing Buttons */}
            <div className="grid grid-cols-4 gap-2">
               <button onClick={() => setPercent(0.25)} className="py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-xs font-bold text-muted-foreground">25%</button>
               <button onClick={() => setPercent(0.50)} className="py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-xs font-bold text-muted-foreground">50%</button>
               <button onClick={() => setPercent(0.75)} className="py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-xs font-bold text-muted-foreground">75%</button>
               <button onClick={() => setPercent(1.0)} className="py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-xs font-bold text-primary">MAX</button>
            </div>
          </div>

          {/* Advanced Orders */}
          {mode === 'buy' && (
             <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-xs font-bold text-muted-foreground mb-1.5 block flex items-center gap-1">
                     <AlertCircle className="w-3 h-3" /> Stop Loss ($)
                  </label>
                  <Input 
                     type="number" 
                     placeholder="Optional" 
                     className="h-10 text-sm bg-muted/30"
                     value={stopLoss}
                     onChange={(e) => setStopLoss(e.target.value)}
                  />
               </div>
               <div>
                  <label className="text-xs font-bold text-muted-foreground mb-1.5 block flex items-center gap-1">
                     <Sparkles className="w-3 h-3" /> Take Profit ($)
                  </label>
                  <Input 
                     type="number" 
                     placeholder="Optional" 
                     className="h-10 text-sm bg-muted/30"
                     value={takeProfit}
                     onChange={(e) => setTakeProfit(e.target.value)}
                  />
               </div>
             </div>
          )}

          <div className="p-4 bg-muted/50 rounded-2xl space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Price per share</span>
              <span className="number-display font-semibold">{formatCurrency(stock.price)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shares</span>
              <span className="number-display font-semibold">{sharesNum}</span>
            </div>
            <div className="border-t border-border pt-3 mt-3">
              <div className="flex justify-between font-bold text-lg">
                <span>{mode === 'buy' ? 'Total Cost' : 'Total Value'}</span>
                <span className="number-display">{formatCurrency(totalCost)}</span>
              </div>
            </div>
          </div>

          {mode === 'buy' && (
            <div className="text-sm text-muted-foreground font-medium bg-muted/30 p-3 rounded-xl flex justify-between items-center">
              <span>Buying Power (2x):</span>
              <span className="number-display text-primary font-bold">{formatCurrency(buyingPower)}</span>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-destructive text-sm font-semibold bg-destructive/10 p-3 rounded-xl">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <Button
            onClick={handleTrade}
            disabled={sharesNum <= 0}
            className={`w-full h-14 text-lg font-bold rounded-2xl group ${
              mode === 'buy' 
                ? 'bg-success hover:bg-success/90 text-success-foreground' 
                : 'bg-destructive hover:bg-destructive/90 text-destructive-foreground'
            }`}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            {mode === 'buy' ? 'Buy' : 'Sell'} {stock.symbol}
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};
