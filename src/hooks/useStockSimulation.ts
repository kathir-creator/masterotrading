
import { useState, useEffect, useCallback, useRef } from 'react';
import { Stock, PortfolioItem, initialStocks, generatePriceHistory, simulatePriceChange, generateCandles, Transaction, Challenge, formatCurrency } from '@/lib/stockData';
import { fetchQuote, fetchCandles } from '@/lib/finnhub';
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";

const INITIAL_CHALLENGES: Challenge[] = [
  { id: '1', title: 'Market Mover', description: 'Execute 5 trades', progress: 0, target: 5, reward: 500, completed: false, claimed: false, type: 'TRADE_COUNT' },
  { id: '2', title: 'Profit Hunter', description: 'Realize $1,000 in gains', progress: 0, target: 1000, reward: 1000, completed: false, claimed: false, type: 'PROFIT_GOAL' },
  { id: '3', title: 'Diversify', description: 'Own 3 different stocks', progress: 0, target: 3, reward: 750, completed: false, claimed: false, type: 'DIVERSIFY' },
  { id: '4', title: 'Sector Strategist', description: 'Invest in 3 different sectors', progress: 0, target: 3, reward: 1200, completed: false, claimed: false, type: 'SECTOR_DIVERSIFY' },
  { id: '5', title: 'Big Mover', description: 'Trade $10,000 Volume', progress: 0, target: 10000, reward: 1500, completed: false, claimed: false, type: 'TOTAL_VOLUME' },
  { id: '6', title: 'Market Analyst', description: 'Build a watchlist of 5 stocks', progress: 0, target: 5, reward: 300, completed: false, claimed: false, type: 'WATCHLIST_COUNT' },
  { id: '7', title: 'Tech Bull', description: 'Hold 3 Technology stocks', progress: 0, target: 3, reward: 800, completed: false, claimed: false, type: 'SECTOR_HOLDING', metadata: 'Technology' },
];

export const useStockSimulation = () => {
  const [stocks, setStocks] = useState<Stock[]>(() => 
    initialStocks.map(stock => ({
      ...stock,
      priceHistory: generatePriceHistory(stock.price),
      candles: generateCandles(stock.price),
    }))
  );
  
  // States initialized empty, will load from storage
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  
  const [watchlist, setWatchlist] = useState<string[]>(["GOOGL", "TSLA", "META", "AMZN"]);
  const [realizedGains, setRealizedGains] = useState(0);
  const [cash, setCash] = useState(25000);
  const [isMarketOpen, setIsMarketOpen] = useState(true);
  const [totalVolume, setTotalVolume] = useState(0);
  
  const { user } = useAuth();
  const { toast } = useToast();
  const [isLoaded, setIsLoaded] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);
  
  // Real Data Settings
  const [apiKey, setApiKey] = useState<string>("");
  const [useRealData, setUseRealData] = useState<boolean>(false);

  // Load Settings
  useEffect(() => {
    const savedKey = localStorage.getItem("stocksim_apikey");
    const savedUseReal = localStorage.getItem("stocksim_userealdata");
    if (savedKey) setApiKey(savedKey);
    if (savedUseReal) setUseRealData(savedUseReal === "true");
  }, []);

  // Save Settings
  useEffect(() => {
    localStorage.setItem("stocksim_apikey", apiKey);
    localStorage.setItem("stocksim_userealdata", String(useRealData));
  }, [apiKey, useRealData]);


  // Load Difficulty
  useEffect(() => {
    if (!user) return;
    const key = `stocksim_pref_difficulty_${user.email}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      setDifficulty(stored as 'easy' | 'medium' | 'hard');
    }
  }, [user]);

  // Save Difficulty
  useEffect(() => {
    if (!user || !difficulty) return;
    const key = `stocksim_pref_difficulty_${user.email}`;
    localStorage.setItem(key, difficulty);
  }, [difficulty, user]);

  const analyzeTrade = useCallback((img_type: 'BUY' | 'SELL', symbol: string, shares: number, totalValue: number) => {
    if (!difficulty || difficulty === 'hard') return;

    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock) return;

    // EASY MODE: EDUCATIONAL FEEDBACK
    if (difficulty === 'easy') {
      if (img_type === 'BUY') {
        toast({
          title: "🎓 Advisor (Education)",
          description: `You bought ${shares} shares of ${symbol}. This increases your market exposure. Watch out for volatility!`,
          className: "bg-primary/20 border-primary text-foreground"
        });
      } else {
        toast({
          title: "🎓 Advisor (Education)",
          description: `You sold ${symbol}. You've converted stock back to cash. Use this cash to buy safe assets or take new risks.`,
          className: "bg-primary/20 border-primary text-foreground"
        });
      }
      return;
    }

    // MEDIUM MODE: RISK CHECKS
    if (difficulty === 'medium' && img_type === 'BUY') {
      // Recalculate portfolio value locally to avoid dependency issues
      const currentPortVal = portfolio.reduce((sum, item) => sum + item.currentPrice * item.shares, 0);

      // Risk 1: High Concentration
      const currentHoldings = portfolio.find(p => p.symbol === symbol);
      const currentVal = (currentHoldings?.shares || 0) * (currentHoldings?.currentPrice || 0);
      const newExp = currentVal + totalValue;
      const totalPortVal = currentPortVal + totalValue; 
      
      if (newExp > totalPortVal * 0.5) {
         toast({
          title: "⚠️ Risk Warning",
          description: "High Concentration! This stock now makes up over 50% of your portfolio. Consider diversifying.",
          variant: "destructive"
        });
      }

      const buyingPower = cash * 2;
      if (totalValue > buyingPower * 0.9) {
        toast({
          title: "⚠️ Risk Warning",
          description: "You're using almost all your available buying power on one trade. This is risky!",
          variant: "destructive"
        });
      }
    }
  }, [difficulty, stocks, portfolio, cash]);
  
  // Load User Data
  useEffect(() => {
    if (!user) return;
    
    const key = `stocksim_data_${user.email}`;
    const stored = localStorage.getItem(key);
    
    if (stored) {
      try {
        const data = JSON.parse(stored);
        if (data.portfolio) setPortfolio(data.portfolio);
        if (data.transactions) setTransactions(data.transactions);
        if (data.challenges) setChallenges(data.challenges);
        if (data.watchlist) setWatchlist(data.watchlist);
        if (data.cash !== undefined) setCash(data.cash);
        if (data.realizedGains !== undefined) setRealizedGains(data.realizedGains);
        if (data.totalVolume !== undefined) setTotalVolume(data.totalVolume);
      } catch (e) {
        console.error("Failed to parse user data", e);
      }
    }
    setIsLoaded(true);
  }, [user]);

  // Save User Data (Debounced)
  useEffect(() => {
    if (!user || !isLoaded) return;

    const data = {
      portfolio,
      transactions,
      challenges,
      watchlist,
      cash,
      realizedGains,
      totalVolume
    };

    const key = `stocksim_data_${user.email}`;
    localStorage.setItem(key, JSON.stringify(data));
  }, [portfolio, transactions, challenges, watchlist, cash, realizedGains, totalVolume, user, isLoaded]);


  useEffect(() => {
    setChallenges(prev => prev.map(challenge => {
      if (challenge.completed) return challenge;

      let newProgress = challenge.progress;
      let isCompleted = false;

      switch (challenge.type) {
        case 'PROFIT_GOAL':
          newProgress = realizedGains;
          break;
        case 'DIVERSIFY':
          newProgress = portfolio.length;
          break;
        case 'SECTOR_DIVERSIFY':
          {
            const sectors = new Set(portfolio.map(item => {
              const stock = stocks.find(s => s.symbol === item.symbol);
              return stock?.sector;
            }).filter(Boolean));
            newProgress = sectors.size;
          }
          break;
        case 'TOTAL_VOLUME':
          newProgress = totalVolume;
          break;
        case 'WATCHLIST_COUNT':
          newProgress = watchlist.length;
          break;
        case 'SECTOR_HOLDING':
          if (challenge.metadata) {
            const count = portfolio.filter(item => {
               const stock = stocks.find(s => s.symbol === item.symbol);
               return stock?.sector === challenge.metadata;
            }).length;
            newProgress = count;
          }
          break;
        // TRADE_COUNT is handled in buy/sell functions
      }

      if (newProgress >= challenge.target) {
        newProgress = challenge.target;
        isCompleted = true;
      }

      if (newProgress !== challenge.progress || isCompleted) {
        return { ...challenge, progress: newProgress, completed: isCompleted };
      }
      return challenge;
    }));
  }, [realizedGains, portfolio, stocks, totalVolume, watchlist]);


  const generateNextChallenge = (prev: Challenge): Challenge => {
    const multiplier = 1.5;
    const rewardMultiplier = 1.25;
    
    let newTarget = Math.ceil(prev.target * multiplier);
    let newReward = Math.ceil(prev.reward * rewardMultiplier);
    // Round reward to nearest 50
    newReward = Math.round(newReward / 50) * 50;

    let newTitle = prev.title;
    const lvlMatch = newTitle.match(/ \(Lvl (\d+)\)$/);
    if (lvlMatch) {
      const nextLvl = parseInt(lvlMatch[1]) + 1;
      newTitle = newTitle.replace(/ \(Lvl \d+\)$/, ` (Lvl ${nextLvl})`);
    } else {
      newTitle = `${newTitle} (Lvl 2)`;
    }
    
    let newDescription = prev.description.replace(
      /\d+|[\d,]+/, 
      (match) => {
         // Attempt to find the number in description to replace it
         // This is a bit fragile if description doesn't exactly match numbers.
         // Better to reconstruct description based on type.
         return ""; // Placeholder
      }
    );

    // Reconstruct description based on type for safety
    switch (prev.type) {
      case 'TRADE_COUNT': newDescription = `Execute ${newTarget} trades`; break;
      case 'PROFIT_GOAL': newDescription = `Realize ${formatCurrency(newTarget)} in gains`; break;
      case 'DIVERSIFY': newDescription = `Own ${newTarget} different stocks`; break;
      case 'SECTOR_DIVERSIFY': newDescription = `Invest in ${newTarget} different sectors`; break;
      case 'TOTAL_VOLUME': newDescription = `Trade ${formatCurrency(newTarget)} Volume`; break;
      case 'WATCHLIST_COUNT': newDescription = `Build a watchlist of ${newTarget} stocks`; break;
      case 'SECTOR_HOLDING': 
          if (prev.metadata) newDescription = `Hold ${newTarget} ${prev.metadata} stocks`; 
          else newDescription = `Hold ${newTarget} sector stocks`;
          break;
      default: newDescription = prev.description; // Fallback
    }

    return {
      ...prev,
      id: Math.random().toString(36).substr(2, 9),
      target: newTarget,
      reward: newReward,
      progress: 0,
      completed: false,
      claimed: false,
      description: newDescription
    };
  };

  const claimReward = useCallback((challengeId: string) => {
    setChallenges(prev => {
      const challengeIndex = prev.findIndex(c => c.id === challengeId);
      if (challengeIndex === -1) return prev;
      
      const challenge = prev[challengeIndex];
      if (!challenge.completed || challenge.claimed) return prev;

      // Add Reward
      setCash(currentCash => currentCash + challenge.reward);
      
      toast({
        title: "Challenge Completed! 🏆",
        description: `You earned ${formatCurrency(challenge.reward)}! New challenge unlocked.`,
        className: "bg-yellow-500/10 border-yellow-500 text-yellow-600"
      });

      // Generate Progression
      const nextChallenge = generateNextChallenge(challenge);
      
      // Replace old with new
      const newChallenges = [...prev];
      newChallenges[challengeIndex] = nextChallenge;
      return newChallenges;
    });
  }, [toast]);

  useEffect(() => {
    if (!isMarketOpen || useRealData) return;

    const interval = setInterval(() => {
      setStocks(prevStocks => 
        prevStocks.map(stock => simulatePriceChange(stock))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [isMarketOpen]);

  useEffect(() => {
    setPortfolio(prev => 
      prev.map(item => {
        const stock = stocks.find(s => s.symbol === item.symbol);
        return stock ? { ...item, currentPrice: stock.price } : item;
      })
    );
  }, [stocks]);

  const updateTradeCountChallenge = useCallback(() => {
    setChallenges(prev => prev.map(c => {
      if (c.type === 'TRADE_COUNT' && !c.completed) {
        const newProgress = c.progress + 1;
        return { 
          ...c, 
          progress: newProgress, 
          completed: newProgress >= c.target 
        };
      }
      return c;
    }));
  }, []);

  const buyStock = useCallback((symbol: string, shares: number, stopLoss?: number, takeProfit?: number) => {
    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock) return false;

    const totalCost = stock.price * shares;
    const buyingPower = cash * 2;
    
    if (totalCost > buyingPower) {
      toast({ title: "Insufficient Buying Power", description: `You need ${formatCurrency(totalCost)} but have ${formatCurrency(buyingPower)} (incl. margin)`, variant: "destructive" });
      return false;
    }

    setCash(prev => prev - totalCost);
    setTotalVolume(prev => prev + totalCost);
    
    // Record Transaction
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'BUY',
      symbol: stock.symbol,
      shares: shares,
      price: stock.price,
      total: totalCost,
      date: Date.now()
    };
    setTransactions(prev => [newTransaction, ...prev]);
    updateTradeCountChallenge();
    
    setPortfolio(prev => {
      const existing = prev.find(p => p.symbol === symbol);
      if (existing) {
        const totalShares = existing.shares + shares;
        const newAvgPrice = ((existing.avgPrice * existing.shares) + (stock.price * shares)) / totalShares;
        return prev.map(p => 
          p.symbol === symbol 
            ? { 
                ...p, 
                shares: totalShares, 
                avgPrice: newAvgPrice,
                stopLoss: stopLoss || p.stopLoss,
                takeProfit: takeProfit || p.takeProfit
              }
            : p
        );
      }
      return [...prev, { 
        symbol, 
        shares, 
        avgPrice: stock.price, 
        currentPrice: stock.price,
        stopLoss,
        takeProfit
      }];
    });

    toast({
      title: "Order Executed",
      description: `Bought ${shares} shares of ${stock.symbol} ${stopLoss ? `(SL: $${stopLoss})` : ''}`
    });
    
    analyzeTrade('BUY', symbol, shares, totalCost);

    return true;
  }, [stocks, cash, updateTradeCountChallenge, analyzeTrade]);

  const sellStock = useCallback((symbol: string, shares: number) => {
    const portfolioItem = portfolio.find(p => p.symbol === symbol);
    if (!portfolioItem || portfolioItem.shares < shares) return false;

    const stock = stocks.find(s => s.symbol === symbol);
    if (!stock) return false;

    const totalValue = stock.price * shares;
    const gainLoss = (stock.price - portfolioItem.avgPrice) * shares;
    
    setCash(prev => prev + totalValue);
    setRealizedGains(prev => prev + gainLoss);
    setTotalVolume(prev => prev + totalValue);

    // Record Transaction
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'SELL',
      symbol: stock.symbol,
      shares: shares,
      price: stock.price,
      total: totalValue,
      date: Date.now(),
      gainLoss: gainLoss
    };
    setTransactions(prev => [newTransaction, ...prev]);
    updateTradeCountChallenge();

    setPortfolio(prev => {
      const remaining = portfolioItem.shares - shares;
      if (remaining === 0) {
        return prev.filter(p => p.symbol !== symbol);
      }
      return prev.map(p => 
        p.symbol === symbol ? { ...p, shares: remaining } : p
      );
    });

    analyzeTrade('SELL', symbol, shares, totalValue);

    return true;
  }, [portfolio, stocks, updateTradeCountChallenge, analyzeTrade]);

  const addToWatchlist = useCallback((symbol: string) => {
    setWatchlist(prev => 
      prev.includes(symbol) ? prev : [...prev, symbol]
    );
  }, []);

  const removeFromWatchlist = useCallback((symbol: string) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
  }, []);

  const refreshRealData = useCallback(async (selectedSymbol?: string) => {
    if (!useRealData || !apiKey) return;

    // Prioritize Portfolio and Watchlist + Selected
    const symbolsToFetch = new Set([...portfolio.map(p => p.symbol), ...watchlist]);
    if (selectedSymbol) symbolsToFetch.add(selectedSymbol);

    // Rate limit safeguard: Take only first 30 if too many
    const safeSymbols = Array.from(symbolsToFetch).slice(0, 30);

    for (const symbol of safeSymbols) {
       const quote = await fetchQuote(symbol, apiKey);
       if (quote) {
          setStocks(prev => prev.map(s => {
             if (s.symbol === symbol) {
               return {
                 ...s,
                 price: quote.c,
                 change: quote.d,
                 changePercent: quote.dp,
                 // For candles, we only update if it's the selected one to save bandwidth/API calls
                 // OR we rely on a separate fetchCandles call
               };
             }
             return s;
          }));
       }
    }

    if (selectedSymbol) {
       const candles = await fetchCandles(selectedSymbol, 'D', apiKey);
       if (candles && candles.s === 'ok') {
          setStocks(prev => prev.map(s => {
             if (s.symbol === selectedSymbol) {
                // Map Finnhub candles to our format
                const newCandles = candles.t.map((time, i) => ({
                   time: time * 1000,
                   open: candles.o[i],
                   high: candles.h[i],
                   low: candles.l[i],
                   close: candles.c[i],
                   volume: candles.v[i]
                }));
                
                // Update price history (line chart) from close prices
                return {
                   ...s,
                   candles: newCandles,
                   priceHistory: candles.c
                };
             }
             return s;
          }));
       }
    }
  }, [useRealData, apiKey, portfolio, watchlist]);

  // Effect to refresh data periodically if Real Data is ON
  useEffect(() => {
    if (!useRealData || !apiKey || !isMarketOpen) return;

    const interval = setInterval(() => {
       refreshRealData(); // Refresh visible stocks
    }, 60000); // Every 60 seconds to respect ~60 calls/min limit roughly

    return () => clearInterval(interval);
  }, [useRealData, apiKey, isMarketOpen, refreshRealData]);

  const toggleMarket = useCallback(() => {
    setIsMarketOpen(prev => !prev);
  }, []);

  const portfolioValue = portfolio.reduce(
    (sum, item) => sum + item.currentPrice * item.shares, 
    0
  );

  const portfolioCost = portfolio.reduce(
    (sum, item) => sum + item.avgPrice * item.shares, 
    0
  );

  const totalPnL = portfolioValue - portfolioCost;
  const totalPnLPercent = portfolioCost > 0 ? (totalPnL / portfolioCost) * 100 : 0;

  return {
    stocks,
    portfolio,
    watchlist,
    cash,
    isMarketOpen,
    portfolioValue,
    totalPnL,
    totalPnLPercent,
    buyStock,
    sellStock,
    addToWatchlist,
    removeFromWatchlist,
    toggleMarket,
    realizedGains,
    transactions,
    challenges, // New export
    claimReward,
    buyingPower: cash * 2,
    difficulty,
    setDifficulty,
    apiKey,
    setApiKey,
    useRealData,
    setUseRealData,
    refreshRealData,
  };
};
