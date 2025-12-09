
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutDashboard, BookOpen, User, ArrowRight, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/stockData";

const Home = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Trader");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem("user_name");
    if (storedName) {
      setUserName(storedName);
    }
    setIsVisible(true);
  }, []);

  const menuItems = [
    {
      title: "Trading Dashboard",
      description: "Access the live market, charts, and execute trades.",
      icon: LayoutDashboard,
      action: () => navigate("/dashboard"),
      color: "bg-primary/10 text-primary",
      delay: 100
    },
    {
      title: "My Portfolio",
      description: "View your holdings, profit/loss, and performance.",
      icon: User,
      // Navigate to dashboard but maybe we can pass a state to open specific tab later? 
      // For now, just go to dashboard, user can switch tabs.
      action: () => navigate("/dashboard"), 
      color: "bg-blue-500/10 text-blue-500",
      delay: 200
    },
    {
      title: "Learning Center",
      description: "New to trading? Master the basics here.",
      icon: BookOpen,
      action: () => navigate("/dashboard"), // Ideally this would open the 'Learn' tab
      color: "bg-green-500/10 text-green-500",
      delay: 300
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-muted/30 border-b border-border/50 py-20 px-4">
        <div className={`max-w-4xl mx-auto space-y-6 transition-all duration-1000 transform ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <TrendingUp className="h-4 w-4" />
            <span>Market Status: Live</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-display">
            Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">{userName}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            You have <span className="font-bold text-foreground">$25,000.00</span> in ready capital. 
            The market is moving. What would you like to do today?
          </p>
        </div>
      </div>

      {/* Main Menu Grid */}
      <div className="flex-1 container max-w-5xl mx-auto p-8">
        <div className="grid md:grid-cols-3 gap-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card 
                key={index}
                onClick={item.action}
                className={`group cursor-pointer hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${item.delay}ms` }}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-6">
                    {item.description}
                  </CardDescription>
                  <div className="flex items-center text-sm font-semibold text-primary">
                    Open {item.title.split(" ")[0]} 
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
