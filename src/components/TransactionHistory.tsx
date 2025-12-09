
import { Transaction, formatCurrency } from "@/lib/stockData";
import { format } from "date-fns";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export const TransactionHistory = ({ transactions }: TransactionHistoryProps) => {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-card rounded-xl border border-border/50">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <span className="text-2xl">📜</span>
        </div>
        <h3 className="text-lg font-medium">No transactions yet</h3>
        <p className="text-muted-foreground mt-2">
          Your trading activity will appear here once you make your first trade.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 overflow-hidden bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border/50">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Symbol</th>
              <th className="px-4 py-3 text-right">Shares</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3 text-right">Total Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                   {format(tx.date, "MMM d, yyyy HH:mm:ss")}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                    tx.type === 'BUY' 
                      ? 'bg-blue-500/10 text-blue-500' 
                      : 'bg-green-500/10 text-green-500'
                  }`}>
                    {tx.type === 'BUY' ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                    {tx.type}
                  </span>
                </td>
                <td className="px-4 py-3 font-bold">{tx.symbol}</td>
                <td className="px-4 py-3 text-right">{tx.shares}</td>
                <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                  {formatCurrency(tx.price)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex flex-col items-end">
                    <span className="font-bold font-mono">{formatCurrency(tx.total)}</span>
                    {tx.gainLoss !== undefined && (
                      <span className={`text-xs font-mono font-medium ${
                        tx.gainLoss >= 0 ? 'text-success' : 'text-destructive'
                      }`}>
                        {tx.gainLoss >= 0 ? '+' : ''}{formatCurrency(tx.gainLoss)}
                        {tx.gainLoss >= 0 ? ' Profit' : ' Loss'}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
