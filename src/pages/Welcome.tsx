
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, ArrowRight, LineChart, ShieldCheck, Wallet } from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("user_name", name);
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/50 to-background flex items-center justify-center p-4">
      <div className={`transition-all duration-1000 transform ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} max-w-5xl w-full grid md:grid-cols-2 gap-8 items-center`}>
        
        {/* Left Side: Form */}
        <div className="space-y-6 order-2 md:order-1">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
              Master the Market
            </h1>
            <p className="text-muted-foreground text-lg">
              Experience real-time trading simulation without the risk. 
              Build your portfolio and test your strategies today.
            </p>
          </div>

          <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>Enter your details to begin your trading journey</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-11"
                  />
                </div>
                <Button type="submit" className="w-full h-11 text-base group">
                  Start Trading
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Visuals */}
        <div className="order-1 md:order-2 hidden md:grid gap-6">
          <div className="grid gap-6">
            <Card className="bg-primary/5 border-primary/10 transform hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <LineChart className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Real-time Data</h3>
                  <p className="text-sm text-muted-foreground">Live market simulation</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-500/5 border-blue-500/10 transform hover:scale-105 transition-transform duration-300 translate-x-4">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">$25,000 Starting Cash</h3>
                  <p className="text-sm text-muted-foreground">Practice with virtual money</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-500/5 border-green-500/10 transform hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">Risk Free</h3>
                  <p className="text-sm text-muted-foreground">Learn without losing real money</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
