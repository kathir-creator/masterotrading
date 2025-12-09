
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Key, ExternalLink } from "lucide-react";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
  useRealData: boolean;
  onToggleRealData: (enabled: boolean) => void;
}

export const SettingsModal = ({ 
  open, 
  onOpenChange, 
  apiKey: initialKey, 
  onSaveApiKey,
  useRealData,
  onToggleRealData 
}: SettingsModalProps) => {
  const [key, setKey] = useState(initialKey);

  useEffect(() => {
    setKey(initialKey);
  }, [initialKey]);

  const handleSave = () => {
    onSaveApiKey(key);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
             <Key className="w-5 h-5 text-primary" /> Data Settings
          </DialogTitle>
          <DialogDescription>
            Connect to real-world stock market data.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
           {/* Real Data Toggle */}
           <div className="flex items-center justify-between space-x-2">
             <div className="flex flex-col space-y-1">
                <Label htmlFor="real-data" className="font-bold">Real-Time Data</Label>
                <span className="text-xs text-muted-foreground">Switch from simulation to live prices</span>
             </div>
             <Switch 
                id="real-data" 
                checked={useRealData} 
                onCheckedChange={onToggleRealData} 
             />
           </div>

           {/* API Key Input */}
           <div className="space-y-2">
             <Label htmlFor="apikey">Finnhub API Key</Label>
             <div className="flex gap-2">
               <Input 
                 id="apikey" 
                 placeholder="Enter your API Key..." 
                 value={key} 
                 onChange={(e) => setKey(e.target.value)} 
                 className="font-mono"
                 type="password"
               />
             </div>
             <p className="text-xs text-muted-foreground">
               Get a free key at <a href="https://finnhub.io/" target="_blank" rel="noreferrer" className="text-primary hover:underline inline-flex items-center gap-0.5">finnhub.io <ExternalLink className="w-3 h-3"/></a>
             </p>
           </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
