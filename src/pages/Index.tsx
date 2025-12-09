import { useState, useEffect } from 'react';
import { useStockSimulation } from '@/hooks/useStockSimulation';
import { Header } from '@/components/Header';
import { PortfolioSummary } from '@/components/PortfolioSummary';
import { StockChart } from '@/components/StockChart';
import { StockList } from '@/components/StockList';
import { Portfolio } from '@/components/Portfolio';
import { TradeModal } from '@/components/TradeModal';
import { MarketMovers } from '@/components/MarketMovers';
import { TradingPanel } from '@/components/TradingPanel';
import { Tutorials } from '@/components/Tutorials';
import { TransactionHistory } from '@/components/TransactionHistory';
import { DailyChallenges } from '@/components/DailyChallenges';
import { Settings } from 'lucide-react';
import { SettingsModal } from '@/components/SettingsModal';
import { DifficultyModal } from '@/components/DifficultyModal'; // Added import

import { Stock, formatCurrency } from '@/lib/stockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, LayoutDashboard, User, BookOpen, ArrowRight, History, Trophy } from "lucide-react";

const Index = () => {
  const {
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
    realizedGains,
    transactions,
    challenges,
    claimReward,
    difficulty,
    setDifficulty,
    apiKey, setApiKey,
    useRealData, setUseRealData, refreshRealData
  } = useStockSimulation();

  const [showSettings, setShowSettings] = useState(false);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(stocks[0]);
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  /*
  useEffect(() => {
    if (useRealData && activeTab === 'trade' && selectedStock) {
       refreshRealData(selectedStock.symbol);
    }
  }, [selectedStock, activeTab, useRealData, refreshRealData]);
  */



  const handleSelectStock = (stock: Stock) => {
    setSelectedStock(stock);
  };

  const handleToggleWatchlist = (symbol: string) => {
    if (watchlist.includes(symbol)) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }
  };

  const currentStock = selectedStock 
    ? stocks.find(s => s.symbol === selectedStock.symbol) || selectedStock
    : null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header stocks={stocks} isMarketOpen={isMarketOpen} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-display font-bold">Market Dashboard</h1>
              {/* <button onClick={() => setShowSettings(true)} className="p-2 hover:bg-muted rounded-full transition-colors">
                 <Settings className="w-5 h-5 text-muted-foreground" />
              </button> */}
            </div>
            <p className="text-muted-foreground">Real-time market simulation and portfolio management</p>
          <div className="flex items-center gap-4 bg-muted/50 p-2 rounded-xl">
             <div className="flex flex-col items-end px-2">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Available Cash</span>
                <span className="text-xl font-bold font-mono text-primary">{formatCurrency(cash)}</span>
             </div>
             <div className="h-8 w-px bg-border"></div>
             <div className="flex flex-col items-end px-2">
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Net Worth</span>
                <div className="flex items-center gap-2">
                   {totalPnL >= 0 ? <TrendingUp className="w-4 h-4 text-success" /> : <TrendingDown className="w-4 h-4 text-destructive" />}
                   <span className="text-xl font-bold font-mono">{formatCurrency(portfolioValue)}</span>
                </div>
             </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="trade">Trading Market</TabsTrigger>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="challenges">Challenges</TabsTrigger>
            <TabsTrigger value="tutorials">Learn</TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Welcome Card */}
              <div className="col-span-full md:col-span-2 lg:col-span-3 bg-gradient-to-r from-primary/10 to-blue-600/10 p-8 rounded-3xl border border-primary/20">
                <h2 className="text-3xl font-display font-bold mb-4">Welcome back, Trader</h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                  The market is open. You have <span className="font-bold text-foreground">{formatCurrency(cash)}</span> in available purchasing power.
                  Your portfolio is currently <span className={totalPnL >= 0 ? "text-success" : "text-destructive"}>{totalPnL >= 0 ? "up" : "down"} {totalPnLPercent.toFixed(2)}%</span>.
                </p>
                <div className="flex gap-4">
                  <button onClick={() => setActiveTab("trade")} className="btn-primary-gradient px-6 py-2.5 rounded-xl font-bold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center gap-2">
                     Start Trading <ArrowRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => setActiveTab("challenges")} className="px-6 py-2.5 rounded-xl font-bold bg-yellow-500/10 text-yellow-600 border border-yellow-500/20 hover:bg-yellow-500/20 transition-all flex items-center gap-2">
                     <Trophy className="w-4 h-4" /> Daily Challenges
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div onClick={() => setActiveTab("trade")} className="game-card p-6 rounded-3xl glow-card cursor-pointer hover:border-primary/50 transition-all group">
                 <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                    <LayoutDashboard className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Trading Market</h3>
                 <p className="text-muted-foreground text-sm">Access real-time charts, analyze stocks, and execute trades instantly.</p>
              </div>

              <div onClick={() => setActiveTab("overview")} className="game-card p-6 rounded-3xl glow-card cursor-pointer hover:border-blue-500/50 transition-all group">
                 <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 text-blue-500 group-hover:scale-110 transition-transform">
                    <User className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Portfolio Overview</h3>
                 <p className="text-muted-foreground text-sm">Track your performance, view P&L analysis, and manage your wealth.</p>
              </div>

              <div onClick={() => setActiveTab("challenges")} className="game-card p-6 rounded-3xl glow-card cursor-pointer hover:border-yellow-500/50 transition-all group">
                 <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center mb-4 text-yellow-500 group-hover:scale-110 transition-transform">
                    <Trophy className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Daily Challenges</h3>
                 <p className="text-muted-foreground text-sm">Complete daily tasks to earn bonus cash rewards and test your skills.</p>
              </div>

              <div onClick={() => setActiveTab("history")} className="game-card p-6 rounded-3xl glow-card cursor-pointer hover:border-orange-500/50 transition-all group">
                 <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4 text-orange-500 group-hover:scale-110 transition-transform">
                    <History className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Transaction History</h3>
                 <p className="text-muted-foreground text-sm">Review your past trades and analyze your strategy.</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="trade" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Main Chart */}
              <div className="lg:col-span-8">
                {currentStock && <StockChart stock={currentStock} />}
              </div>

              {/* Stock List & Trading */}
              <div className="lg:col-span-4 space-y-4">
                <TradingPanel 
                  stock={currentStock} 
                  onTrade={() => setShowTradeModal(true)} 
                />
                <div className="h-[600px]">
                  <StockList
                    stocks={stocks}
                    watchlist={watchlist}
                    selectedStock={currentStock}
                    onSelectStock={handleSelectStock}
                    onToggleWatchlist={handleToggleWatchlist}
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-8">
               <h3 className="text-xl font-semibold mb-4">Market Movers</h3>
               <MarketMovers stocks={stocks} onSelectStock={handleSelectStock} />
            </div>
          </TabsContent>

          <TabsContent value="overview" className="space-y-6">
            <PortfolioSummary
              cash={cash}
              portfolioValue={portfolioValue}
              totalPnL={totalPnL}
              totalPnLPercent={totalPnLPercent}
              realizedGains={realizedGains}
              transactions={transactions}
            />
          </TabsContent>

          <TabsContent value="holdings" className="space-y-6">
            <div className="mt-6">
              <Portfolio 
                portfolio={portfolio} 
                stocks={stocks} 
                onSelectStock={handleSelectStock}
              />
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <div className="mt-6">
               <div className="flex items-center gap-2 mb-6">
                  <h2 className="text-2xl font-bold">Transaction Log</h2>
                  <span className="px-2 py-0.5 rounded-full bg-muted text-xs font-medium text-muted-foreground">{transactions.length} records</span>
               </div>
               <TransactionHistory transactions={transactions} />
            </div>
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6">
            <DailyChallenges challenges={challenges} onClaim={claimReward} />
          </TabsContent>

          <TabsContent value="tutorials" className="space-y-6">
            <Tutorials />
          </TabsContent>
        </Tabs>
      </main>

      {showTradeModal && currentStock && (
        <TradeModal
          stock={currentStock}
          portfolio={portfolio}
          cash={cash}
          onClose={() => setShowTradeModal(false)}
          onBuy={buyStock}
          onSell={sellStock}
        />
      )}

      {!difficulty && <DifficultyModal onSelect={setDifficulty} />}
      
      {/* <SettingsModal 
        open={showSettings} 
        onOpenChange={setShowSettings}
        apiKey={apiKey}
        onSaveApiKey={setApiKey}
        useRealData={useRealData}
        onToggleRealData={setUseRealData}
      /> */}
    </div>
  );
};

export default Index;
