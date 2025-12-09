
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { TrendingUp, ArrowRight, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Login = () => {
  const { user, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/home");
    }
  }, [user, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    await signInWithGoogle(email);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-0 left-0 w-full h-full bg-background/80 backdrop-blur-[1px]" />
      
      {/* Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-8">
           <div className="w-20 h-20 mx-auto rounded-3xl bg-white/10 flex items-center justify-center shadow-2xl shadow-primary/20 backdrop-blur-xl border border-white/20 mb-6 animate-float">
             <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-3xl" />
           </div>
           <h1 className="text-4xl font-display font-bold text-gradient mb-2">StockSim Pro</h1>
           <p className="text-muted-foreground text-lg">Master the markets, risk-free.</p>
        </div>

        <div className="bg-card/50 backdrop-blur-xl border border-border/50 p-8 rounded-3xl shadow-xl">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
               <label className="text-sm font-medium ml-1">Email Address</label>
               <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input 
                    type="email" 
                    placeholder="Enter your Gmail ID" 
                    className="pl-10 h-12 rounded-xl bg-background/50"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
               </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 font-bold rounded-xl text-md shadow-lg shadow-primary/25"
            >
              {isLoading ? "Signing in..." : "Continue with Email"}
            </Button>
            
            <div className="relative my-6">
               <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border"></span></div>
               <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">Secure Access</span></div>
            </div>

            <div className="text-center">
               <p className="text-xs text-muted-foreground">
                  By continuing, you agree to our Terms of Service and Privacy Policy.
               </p>
            </div>
          </form>
        </div>

        <div className="mt-8 flex items-center justify-between text-sm text-muted-foreground px-4">
           <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span>Market Open</span>
           </div>
           <span>{format(new Date(), "MMM d, yyyy")}</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
