
import { BookOpen, TrendingUp, Shield, DollarSign, Activity, PieChart, Clock, AlertTriangle, BarChart, Target, Zap, Sparkles, Percent, LayoutDashboard, History, Trophy } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const tutorials = [
  {
    icon: BookOpen,
    title: "1. What is a Stock?",
    description: "A stock represents ownership in a company. When you buy a stock, you become a shareholder, meaning you own a tiny piece of that corporation and claim to a part of its assets and earnings."
  },
  {
    icon:  Activity,
    title: "2. How the Stock Market Works",
    description: "The stock market is like a giant supermarket for companies. It connects buyers (investors) and sellers. It allows companies to raise money by selling shares, and investors to build wealth by owning them."
  },
  {
    icon: TrendingUp,
    title: "3. Bull vs. Bear Markets",
    description: "A 'Bull Market' is when stock prices are rising and confidence is high. A 'Bear Market' is when prices are falling (usually by 20% or more) and investors are pessimistic."
  },
  {
    icon: DollarSign,
    title: "4. Understanding Price (Bid & Ask)",
    description: "The 'Bid' is the highest price a buyer is willing to pay. The 'Ask' is the lowest price a seller is willing to accept. The difference between them is called the 'Spread'."
  },
  {
    icon: BarChart,
    title: "5. What is Volume?",
    description: "Volume represents the number of shares traded during a specific period. High volume means a lot of interest in the stock, making it easier to buy or sell (liquidity)."
  },
  {
    icon: Target,
    title: "6. Market vs. Limit Orders",
    description: "A 'Market Order' buys/sells immediately at the current best price. A 'Limit Order' only executes if the stock reaches a specific price you set, giving you more control but no guarantee of execution."
  },
  {
    icon: PieChart,
    title: "7. The Importance of Diversification",
    description: "Don't put all your eggs in one basket. Spreading your investments across different sectors (tech, healthcare, energy) reduces risk. If one sector crashes, your other investments can balance it out."
  },
  {
    icon: Shield,
    title: "8. What is a Portfolio?",
    description: "Your portfolio is the collection of all financial investments you hold. This includes stocks, bonds, cash, and other assets. Managing your portfolio involves balancing risk and reward."
  },
  {
    icon: AlertTriangle,
    title: "9. Risk Management Basics",
    description: "Never invest money you can't afford to lose. Set stop-losses (a price to sell if the stock drops) to limit potential losses. Protect your capital first, then focus on profits."
  },
  {
    icon: Clock,
    title: "10. Long-Term vs. Short-Term Trading",
    description: "Long-term investing (holding for years) benefits from compound growth and is generally less risky. Short-term trading (day trading) seeks quick profits from small price moves but requires high skill."
  },
  {
    icon: Sparkles,
    title: "11. Advanced Orders: Stop Loss & Take Profit",
    description: "Automate your exits! A 'Stop Loss' automatically sells if the price drops to a certain level (limiting loss). A 'Take Profit' sells when the price hits your target gain. Set these when buying to manage trades hands-free."
  },
  {
    icon: Zap,
    title: "12. Margin Trading (Leverage)",
    description: "Margin gives you extra 'Buying Power' (2x your cash in this sim). It allows you to buy more shares than you have cash for. While it amplifies potential profits, it also doubles your risk of loss."
  },
  {
    icon: Percent,
    title: "13. Position Sizing",
    description: "Smart traders don't guess shares. Use the position sizing buttons (25%, 50%, MAX) to instantly calculate the right trade size based on your available buying power. Consistency is key."
  }
];

export const Tutorials = () => {
  return (
    <div className="space-y-8">
      {/* Platform Guide Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
           <div className="p-2 rounded-lg bg-accent/10 text-accent">
             <Target className="h-6 w-6" />
           </div>
           <h2 className="text-2xl font-bold font-display">Platform Navigation</h2>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" /> Home
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                Your main dashboard. View your daily challenges, quick actions, and market status at a glance.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <Activity className="h-4 w-4" /> Trading Market
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                Your command center. Watch real-time prices, analyze interactive charts, and execute buy/sell orders instantaneously.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <PieChart className="h-4 w-4" /> Overview
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                Your financial dashboard. Track your total net worth, realized gains, available cash, and overall performance summary.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> Holdings
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                Your asset inventory. View a detailed list of every stock you own, your average entry price, and individual position performance.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <History className="h-4 w-4" /> History
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                Your financial audit trail. Review every trade you've ever made, including date, price, and transaction type.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <Trophy className="h-4 w-4" /> Challenges
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                Your mission center. Complete daily quests to earn bonus cash rewards and test your trading skills.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 border-primary/20">
            <CardHeader className="p-4">
              <CardTitle className="text-base font-bold text-primary flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Learn
              </CardTitle>
              <CardDescription className="text-xs mt-2">
                 Your knowledge base. Access beginner-friendly tutorials and guides to master stock market concepts and trading strategies.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      <div className="border-t border-border/50 my-6"></div>

      {/* Existing Tutorials Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="md:col-span-2 bg-gradient-to-r from-primary/10 to-blue-500/10 border-none">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              Trading Academy
            </CardTitle>
            <CardDescription className="text-base">
              Master the basics with these 10 essential lessons for beginners.
            </CardDescription>
          </CardHeader>
        </Card>


        {tutorials.map((tutorial, index) => {
          const Icon = tutorial.icon;
          return (
            <Card key={index} className="hover:bg-muted/50 transition-colors duration-300 border-l-4 border-l-primary/50">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{tutorial.title}</CardTitle>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  {tutorial.description}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <div className="border-t border-border/50 my-6"></div>

      {/* Legends Section */}
      <div className="space-y-6">
         <div className="flex items-center gap-2">
           <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
             <Trophy className="h-6 w-6" />
           </div>
           <div>
             <h2 className="text-2xl font-bold font-display">Legends & Lessons</h2>
             <p className="text-muted-foreground">Real stories from the history of Wall Street and Dalal Street.</p>
           </div>
         </div>

         <div className="grid gap-6 md:grid-cols-3">
            {/* Harshad Mehta */}
            <Card className="hover:border-orange-500/50 transition-colors group">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2 group-hover:text-orange-500 transition-colors">
                  Harshad Mehta <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">The Big Bull</span>
                </CardTitle>
                <CardDescription className="italic mt-2">
                  "Risk hai toh ishq hai."
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>
                  Known for his aggressive bull run in the Indian stock market in the early 90s, he took the BSE Sensex to dizzying heights.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg border-l-2 border-orange-500 text-foreground">
                  <strong>Lesson:</strong> Unmatched ambition can move markets, but leverage is a double-edged sword. Valuation always matters eventually.
                </div>
              </CardContent>
            </Card>

            {/* Warren Buffett */}
            <Card className="hover:border-green-500/50 transition-colors group">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2 group-hover:text-green-500 transition-colors">
                  Warren Buffett <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">The Oracle</span>
                </CardTitle>
                <CardDescription className="italic mt-2">
                  "Be fearful when others are greedy."
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>
                  The chairman of Berkshire Hathaway, known for his patient, value-investing approach holding stocks for decades.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg border-l-2 border-green-500 text-foreground">
                   <strong>Lesson:</strong> Time in the market beats timing the market. Buy quality companies at fair prices and hold forever.
                </div>
              </CardContent>
            </Card>

            {/* Rakesh Jhunjhunwala */}
            <Card className="hover:border-blue-500/50 transition-colors group">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2 group-hover:text-blue-500 transition-colors">
                  Rakesh Jhunjhunwala <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">Big Whale</span>
                </CardTitle>
                <CardDescription className="italic mt-2">
                  "Respect the market. Have an open mind."
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>
                  Often called India's Warren Buffett, he turned a few thousand rupees into billions through optimism on the India growth story.
                </p>
                <div className="p-3 bg-muted/50 rounded-lg border-l-2 border-blue-500 text-foreground">
                   <strong>Lesson:</strong> Bull markets are born on pessimism, grow on skepticism, mature on optimism and die on euphoria.
                </div>
              </CardContent>
            </Card>
         </div>
      </div>

      <div className="border-t border-border/50 my-6"></div>

      {/* Common Mistakes Section */}
      <div className="space-y-6 pb-8">
         <div className="flex items-center gap-2">
           <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
             <AlertTriangle className="h-6 w-6" />
           </div>
           <div>
             <h2 className="text-2xl font-bold font-display">Common Rookie Mistakes</h2>
             <p className="text-muted-foreground">Avoid these capital-destroying traps at all costs.</p>
           </div>
         </div>

         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* FOMO */}
            <Card className="border-l-4 border-l-destructive/50 bg-destructive/5 hover:bg-destructive/10 transition-colors">
               <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
                     <Activity className="w-5 h-5" /> FOMO Buying
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-sm text-muted-foreground">
                     Buying a stock just because it's skyrocketing ("Fear Of Missing Out"). Usually, by the time you buy, the smart money is selling.
                  </p>
               </CardContent>
            </Card>

            {/* Revenge Trading */}
            <Card className="border-l-4 border-l-destructive/50 bg-destructive/5 hover:bg-destructive/10 transition-colors">
               <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
                     <Target className="w-5 h-5" /> Revenge Trading
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-sm text-muted-foreground">
                     Trying to immediately win back money after a loss by taking bigger, riskier trades. This almost always leads to blowing up your account.
                  </p>
               </CardContent>
            </Card>

            {/* No Stop Loss */}
            <Card className="border-l-4 border-l-destructive/50 bg-destructive/5 hover:bg-destructive/10 transition-colors">
               <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
                     <Shield className="w-5 h-5" /> Averaging Down Losers
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-sm text-muted-foreground">
                     Buying more of a falling stock to lower your average price, hoping it bounces back. Often, "cheap" stocks just get cheaper. Cut losers fast!
                  </p>
               </CardContent>
            </Card>

            {/* All In */}
            <Card className="border-l-4 border-l-destructive/50 bg-destructive/5 hover:bg-destructive/10 transition-colors">
               <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
                     <PieChart className="w-5 h-5" /> Going "All In"
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-sm text-muted-foreground">
                      Putting 100% of your capital into a single trade. If you're wrong, you're out of the game. Never risk more than 1-2% of your portfolio on one trade.
                  </p>
               </CardContent>
            </Card>

            {/* Tip Trading */}
            <Card className="border-l-4 border-l-destructive/50 bg-destructive/5 hover:bg-destructive/10 transition-colors">
               <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-bold flex items-center gap-2 text-destructive">
                     <Sparkles className="w-5 h-5" /> Following "Hot Tips"
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-sm text-muted-foreground">
                     Buying based on a friend's tip, a YouTube video, or a forum rumor without doing your own research. If it's in the news, it's already priced in.
                  </p>
               </CardContent>
            </Card>
         </div>
      </div>
    </div>
  );
};
