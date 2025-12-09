export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: string;
  sector: string;
  priceHistory: number[];
  candles: Candle[];
}

export interface PortfolioItem {
  symbol: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  stopLoss?: number;
  takeProfit?: number;
}

export interface Transaction {
  id: string;
  type: 'BUY' | 'SELL';
  symbol: string;
  shares: number;
  price: number;
  total: number;
  date: number;
  gainLoss?: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number;
  completed: boolean;
  claimed: boolean;
  type: 'TRADE_COUNT' | 'PROFIT_GOAL' | 'DIVERSIFY' | 'SECTOR_DIVERSIFY' | 'TOTAL_VOLUME' | 'WATCHLIST_COUNT' | 'SECTOR_HOLDING';
  metadata?: string;
}

export const initialStocks: Stock[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 178.52, change: 2.34, changePercent: 1.33, volume: 52340000, marketCap: "2.8T", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "MSFT", name: "Microsoft Corporation", price: 378.91, change: -1.23, changePercent: -0.32, volume: 23450000, marketCap: "2.8T", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 141.80, change: 3.45, changePercent: 2.49, volume: 18920000, marketCap: "1.8T", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 178.25, change: 1.89, changePercent: 1.07, volume: 45670000, marketCap: "1.9T", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "NVDA", name: "NVIDIA Corporation", price: 875.38, change: 12.56, changePercent: 1.46, volume: 38900000, marketCap: "2.2T", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "META", name: "Meta Platforms Inc.", price: 505.75, change: -4.32, changePercent: -0.85, volume: 15670000, marketCap: "1.3T", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.50, change: 8.75, changePercent: 3.65, volume: 98760000, marketCap: "790B", sector: "Automotive", priceHistory: [], candles: [] },
  { symbol: "BRK.B", name: "Berkshire Hathaway", price: 408.92, change: 0.87, changePercent: 0.21, volume: 3450000, marketCap: "890B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "JPM", name: "JPMorgan Chase & Co.", price: 198.34, change: -2.15, changePercent: -1.07, volume: 8760000, marketCap: "570B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "V", name: "Visa Inc.", price: 279.65, change: 1.23, changePercent: 0.44, volume: 6540000, marketCap: "560B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "JNJ", name: "Johnson & Johnson", price: 156.78, change: -0.45, changePercent: -0.29, volume: 5430000, marketCap: "380B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "WMT", name: "Walmart Inc.", price: 165.42, change: 2.10, changePercent: 1.29, volume: 7890000, marketCap: "445B", sector: "Consumer Defensive", priceHistory: [], candles: [] },
  { symbol: "AMD", name: "Advanced Micro Devices", price: 180.50, change: 5.23, changePercent: 2.98, volume: 65430000, marketCap: "290B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "NFLX", name: "Netflix Inc.", price: 620.35, change: -3.45, changePercent: -0.55, volume: 4320000, marketCap: "260B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "DIS", name: "The Walt Disney Company", price: 112.45, change: 1.20, changePercent: 1.08, volume: 8900000, marketCap: "205B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "KO", name: "Coca-Cola Company", price: 59.80, change: 0.15, changePercent: 0.25, volume: 12300000, marketCap: "258B", sector: "Consumer Defensive", priceHistory: [], candles: [] },
  { symbol: "PEP", name: "PepsiCo, Inc.", price: 168.90, change: -0.40, changePercent: -0.24, volume: 5600000, marketCap: "232B", sector: "Consumer Defensive", priceHistory: [], candles: [] },
  { symbol: "XOM", name: "Exxon Mobil Corp.", price: 105.60, change: 1.45, changePercent: 1.39, volume: 14500000, marketCap: "420B", sector: "Energy", priceHistory: [], candles: [] },
  { symbol: "BAC", name: "Bank of America", price: 35.80, change: -0.25, changePercent: -0.69, volume: 32400000, marketCap: "285B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "NKE", name: "Nike, Inc.", price: 98.40, change: 0.85, changePercent: 0.87, volume: 6700000, marketCap: "150B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "SBUX", name: "Starbucks Corp.", price: 92.15, change: -1.10, changePercent: -1.18, volume: 7800000, marketCap: "105B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "INTC", name: "Intel Corp.", price: 43.50, change: 0.45, changePercent: 1.05, volume: 45600000, marketCap: "185B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "PFE", name: "Pfizer Inc.", price: 27.80, change: -0.15, changePercent: -0.54, volume: 23400000, marketCap: "156B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "CRM", name: "Salesforce Inc.", price: 305.20, change: 4.15, changePercent: 1.38, volume: 5600000, marketCap: "295B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ADBE", name: "Adobe Inc.", price: 495.60, change: -5.40, changePercent: -1.08, volume: 2800000, marketCap: "225B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ORCL", name: "Oracle Corporation", price: 125.40, change: 1.10, changePercent: 0.88, volume: 6700000, marketCap: "340B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "CSCO", name: "Cisco Systems", price: 48.50, change: -0.20, changePercent: -0.41, volume: 14500000, marketCap: "196B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ACN", name: "Accenture plc", price: 345.20, change: 2.30, changePercent: 0.67, volume: 2100000, marketCap: "215B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ABT", name: "Abbott Laboratories", price: 112.30, change: -0.40, changePercent: -0.35, volume: 3400000, marketCap: "195B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "TMO", name: "Thermo Fisher Scientific", price: 560.40, change: 5.60, changePercent: 1.01, volume: 1200000, marketCap: "215B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "MRK", name: "Merck & Co.", price: 125.60, change: 0.90, changePercent: 0.72, volume: 5600000, marketCap: "318B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "ABBV", name: "AbbVie Inc.", price: 178.50, change: 1.20, changePercent: 0.68, volume: 4500000, marketCap: "315B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "LLY", name: "Eli Lilly and Company", price: 780.40, change: 12.30, changePercent: 1.60, volume: 2300000, marketCap: "740B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "MA", name: "Mastercard Inc.", price: 475.20, change: 3.40, changePercent: 0.72, volume: 2100000, marketCap: "440B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "WFC", name: "Wells Fargo & Co", price: 56.40, change: -0.30, changePercent: -0.53, volume: 15600000, marketCap: "205B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "GS", name: "Goldman Sachs Group", price: 395.60, change: 2.10, changePercent: 0.53, volume: 1800000, marketCap: "135B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "MS", name: "Morgan Stanley", price: 92.30, change: -0.40, changePercent: -0.43, volume: 5600000, marketCap: "150B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "CVX", name: "Chevron Corporation", price: 155.40, change: 1.20, changePercent: 0.78, volume: 6700000, marketCap: "285B", sector: "Energy", priceHistory: [], candles: [] },
  { symbol: "SHEL", name: "Shell plc", price: 68.50, change: 0.40, changePercent: 0.59, volume: 4500000, marketCap: "220B", sector: "Energy", priceHistory: [], candles: [] },
  { symbol: "TTE", name: "TotalEnergies", price: 65.40, change: 0.30, changePercent: 0.46, volume: 2300000, marketCap: "160B", sector: "Energy", priceHistory: [], candles: [] },
  { symbol: "HD", name: "Home Depot", price: 375.20, change: 2.40, changePercent: 0.64, volume: 3400000, marketCap: "370B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "MCD", name: "McDonald's Corp", price: 290.50, change: -1.20, changePercent: -0.41, volume: 2800000, marketCap: "210B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "TM", name: "Toyota Motor Corp", price: 235.60, change: 1.50, changePercent: 0.64, volume: 2100000, marketCap: "320B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "COST", name: "Costco Wholesale", price: 745.30, change: 5.40, changePercent: 0.73, volume: 1900000, marketCap: "330B", sector: "Consumer Defensive", priceHistory: [], candles: [] },
  { symbol: "PG", name: "Procter & Gamble", price: 162.40, change: 0.80, changePercent: 0.49, volume: 5600000, marketCap: "385B", sector: "Consumer Defensive", priceHistory: [], candles: [] },
  { symbol: "PM", name: "Philip Morris", price: 92.50, change: -0.20, changePercent: -0.22, volume: 3400000, marketCap: "145B", sector: "Consumer Defensive", priceHistory: [], candles: [] },
  { symbol: "T", name: "AT&T Inc.", price: 17.20, change: 0.10, changePercent: 0.58, volume: 34500000, marketCap: "125B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "VZ", name: "Verizon Communications", price: 40.50, change: 0.15, changePercent: 0.37, volume: 18900000, marketCap: "170B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "CMCSA", name: "Comcast Corp", price: 42.30, change: -0.30, changePercent: -0.70, volume: 15600000, marketCap: "165B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "UNH", name: "UnitedHealth Group", price: 485.60, change: -2.40, changePercent: -0.49, volume: 2300000, marketCap: "450B", sector: "Healthcare", priceHistory: [], candles: [] },
  { symbol: "CAT", name: "Caterpillar Inc.", price: 340.20, change: 4.50, changePercent: 1.34, volume: 2100000, marketCap: "165B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "DE", name: "Deere & Company", price: 395.40, change: 3.20, changePercent: 0.82, volume: 1500000, marketCap: "110B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "BA", name: "Boeing Company", price: 185.60, change: -1.40, changePercent: -0.75, volume: 6700000, marketCap: "115B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "GE", name: "General Electric", price: 165.30, change: 2.10, changePercent: 1.29, volume: 4500000, marketCap: "180B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "HON", name: "Honeywell", price: 198.50, change: 0.50, changePercent: 0.25, volume: 2300000, marketCap: "130B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "UPS", name: "United Parcel Service", price: 152.40, change: -0.60, changePercent: -0.39, volume: 3400000, marketCap: "130B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "NEE", name: "NextEra Energy", price: 62.30, change: 0.40, changePercent: 0.65, volume: 5600000, marketCap: "128B", sector: "Utilities", priceHistory: [], candles: [] },
  { symbol: "DUK", name: "Duke Energy", price: 95.40, change: 0.30, changePercent: 0.32, volume: 2300000, marketCap: "74B", sector: "Utilities", priceHistory: [], candles: [] },
  { symbol: "SO", name: "Southern Company", price: 68.20, change: 0.20, changePercent: 0.29, volume: 3400000, marketCap: "75B", sector: "Utilities", priceHistory: [], candles: [] },
  { symbol: "PLD", name: "Prologis", price: 125.60, change: 1.20, changePercent: 0.96, volume: 2100000, marketCap: "116B", sector: "Real Estate", priceHistory: [], candles: [] },
  { symbol: "AMT", name: "American Tower", price: 195.40, change: 1.50, changePercent: 0.77, volume: 1800000, marketCap: "91B", sector: "Real Estate", priceHistory: [], candles: [] },
  { symbol: "LIN", name: "Linde plc", price: 445.20, change: 2.30, changePercent: 0.52, volume: 1200000, marketCap: "215B", sector: "Materials", priceHistory: [], candles: [] },
  { symbol: "APD", name: "Air Products", price: 235.60, change: 1.10, changePercent: 0.47, volume: 900000, marketCap: "52B", sector: "Materials", priceHistory: [], candles: [] },
  { symbol: "IBM", name: "IBM", price: 192.40, change: 1.40, changePercent: 0.73, volume: 3400000, marketCap: "176B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "NOW", name: "ServiceNow", price: 765.20, change: 8.50, changePercent: 1.12, volume: 1200000, marketCap: "155B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "UBER", name: "Uber Technologies", price: 76.50, change: 1.20, changePercent: 1.59, volume: 12300000, marketCap: "160B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ABNB", name: "Airbnb", price: 156.40, change: 2.30, changePercent: 1.49, volume: 4500000, marketCap: "98B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "BKNG", name: "Booking Holdings", price: 3650.20, change: 25.40, changePercent: 0.70, volume: 300000, marketCap: "128B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "LMT", name: "Lockheed Martin", price: 435.60, change: 2.10, changePercent: 0.48, volume: 1200000, marketCap: "105B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "RTX", name: "RTX Corporation", price: 92.40, change: 0.50, changePercent: 0.54, volume: 4500000, marketCap: "125B", sector: "Industrials", priceHistory: [], candles: [] },
  { symbol: "BLK", name: "BlackRock", price: 825.40, change: 6.50, changePercent: 0.79, volume: 600000, marketCap: "122B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "C", name: "Citigroup", price: 58.20, change: 0.40, changePercent: 0.69, volume: 11200000, marketCap: "112B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "AXP", name: "American Express", price: 218.50, change: 1.50, changePercent: 0.69, volume: 2300000, marketCap: "156B", sector: "Financial", priceHistory: [], candles: [] },
  // Adding more small-mid caps or diverse names to reach higher count
  { symbol: "PLTR", name: "Palantir", price: 24.50, change: 0.80, changePercent: 3.38, volume: 45000000, marketCap: "54B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "SNOW", name: "Snowflake", price: 165.20, change: 2.40, changePercent: 1.47, volume: 3400000, marketCap: "55B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "SQ", name: "Block Inc", price: 78.40, change: 1.20, changePercent: 1.55, volume: 6700000, marketCap: "48B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "COIN", name: "Coinbase", price: 245.60, change: 8.50, changePercent: 3.58, volume: 12300000, marketCap: "58B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "SHOP", name: "Shopify", price: 76.50, change: 1.50, changePercent: 2.00, volume: 5600000, marketCap: "98B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "RBLX", name: "Roblox", price: 38.20, change: 0.90, changePercent: 2.41, volume: 7800000, marketCap: "24B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "DASH", name: "DoorDash", price: 128.40, change: 2.10, changePercent: 1.66, volume: 2300000, marketCap: "52B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "HOOD", name: "Robinhood", price: 18.50, change: 0.40, changePercent: 2.21, volume: 8900000, marketCap: "16B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "DKNG", name: "DraftKings", price: 42.60, change: 1.20, changePercent: 2.90, volume: 5600000, marketCap: "20B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "NET", name: "Cloudflare", price: 92.40, change: 1.80, changePercent: 1.99, volume: 2300000, marketCap: "31B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "CRWD", name: "CrowdStrike", price: 325.60, change: 4.50, changePercent: 1.40, volume: 2100000, marketCap: "78B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "PANW", name: "Palo Alto Networks", price: 285.40, change: 3.20, changePercent: 1.13, volume: 2500000, marketCap: "92B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ZS", name: "Zscaler", price: 185.20, change: 2.40, changePercent: 1.31, volume: 1800000, marketCap: "28B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "MDB", name: "MongoDB", price: 365.40, change: 5.20, changePercent: 1.44, volume: 1200000, marketCap: "26B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "DDOG", name: "Datadog", price: 124.50, change: 1.80, changePercent: 1.47, volume: 2300000, marketCap: "42B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "TTD", name: "The Trade Desk", price: 86.40, change: 1.20, changePercent: 1.41, volume: 2800000, marketCap: "42B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "ROKU", name: "Roku", price: 62.50, change: 1.10, changePercent: 1.79, volume: 4500000, marketCap: "9B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "SNAP", name: "Snap Inc.", price: 11.20, change: 0.30, changePercent: 2.75, volume: 23000000, marketCap: "18B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "PINS", name: "Pinterest", price: 34.50, change: 0.80, changePercent: 2.37, volume: 5600000, marketCap: "23B", sector: "Communication", priceHistory: [], candles: [] },
  { symbol: "TWLO", name: "Twilio", price: 60.50, change: 0.90, changePercent: 1.51, volume: 2300000, marketCap: "11B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "U", name: "Unity Software", price: 26.40, change: 0.50, changePercent: 1.93, volume: 3400000, marketCap: "10B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "AFRM", name: "Affirm", price: 34.20, change: 1.10, changePercent: 3.32, volume: 4500000, marketCap: "10B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "SOFI", name: "SoFi Technologies", price: 7.40, change: 0.20, changePercent: 2.78, volume: 23400000, marketCap: "7B", sector: "Financial", priceHistory: [], candles: [] },
  { symbol: "LCID", name: "Lucid Group", price: 2.85, change: 0.05, changePercent: 1.79, volume: 15600000, marketCap: "6B", sector: "Automotive", priceHistory: [], candles: [] },
  { symbol: "RIVN", name: "Rivian", price: 10.50, change: 0.30, changePercent: 2.94, volume: 12300000, marketCap: "10B", sector: "Automotive", priceHistory: [], candles: [] },
  { symbol: "NIO", name: "NIO Inc.", price: 4.50, change: 0.15, changePercent: 3.45, volume: 34000000, marketCap: "9B", sector: "Automotive", priceHistory: [], candles: [] },
  { symbol: "XPEV", name: "XPeng", price: 8.20, change: 0.25, changePercent: 3.14, volume: 8900000, marketCap: "7B", sector: "Automotive", priceHistory: [], candles: [] },
  { symbol: "LI", name: "Li Auto", price: 28.40, change: 0.80, changePercent: 2.90, volume: 5600000, marketCap: "29B", sector: "Automotive", priceHistory: [], candles: [] },
  { symbol: "BABA", name: "Alibaba", price: 72.50, change: 1.20, changePercent: 1.68, volume: 14500000, marketCap: "185B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "JD", name: "JD.com", price: 26.40, change: 0.60, changePercent: 2.33, volume: 8900000, marketCap: "40B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "PDD", name: "PDD Holdings", price: 115.60, change: 2.40, changePercent: 2.12, volume: 6700000, marketCap: "160B", sector: "Consumer Cyclical", priceHistory: [], candles: [] },
  { symbol: "BIDU", name: "Baidu", price: 98.40, change: 1.50, changePercent: 1.55, volume: 2300000, marketCap: "34B", sector: "Technology", priceHistory: [], candles: [] },
  { symbol: "TSM", name: "Taiwan Semi", price: 142.50, change: 3.40, changePercent: 2.44, volume: 18900000, marketCap: "740B", sector: "Technology", priceHistory: [], candles: [] },
];

export const generatePriceHistory = (basePrice: number, points: number = 100): number[] => {
  const history: number[] = [];
  let price = basePrice * 0.9;
  
  for (let i = 0; i < points; i++) {
    const volatility = 0.02;
    const change = (Math.random() - 0.48) * volatility * price;
    price = Math.max(price + change, price * 0.5);
    history.push(Number(price.toFixed(2)));
  }
  
  history[history.length - 1] = basePrice;
  return history;
};

export const generateCandles = (basePrice: number, points: number = 100, intervalMinutes: number = 5): Candle[] => {
  const candles: Candle[] = [];
  let currentPrice = basePrice * 0.9; // Start a bit lower to simulate history reaching current
  const now = new Date().getTime();

  for (let i = points; i > 0; i--) {
     const volatility = 0.015;
     const change = (Math.random() - 0.5) * volatility * currentPrice;
     const close = currentPrice + change;
     const high = Math.max(currentPrice, close) + (Math.random() * volatility * currentPrice * 0.5);
     const low = Math.min(currentPrice, close) - (Math.random() * volatility * currentPrice * 0.5);
     const volume = Math.floor(Math.random() * 50000 + 10000);

     candles.push({
       time: now - (i * intervalMinutes * 60 * 1000),
       open: Number(currentPrice.toFixed(2)),
       high: Number(high.toFixed(2)),
       low: Number(low.toFixed(2)),
       close: Number(close.toFixed(2)),
       volume
     });
     
     currentPrice = close;
  }
  
  // Align last candle close with basePrice somewhat
  const lastCandle = candles[candles.length - 1];
  lastCandle.close = basePrice;
  lastCandle.high = Math.max(lastCandle.high, basePrice);
  lastCandle.low = Math.min(lastCandle.low, basePrice);

  return candles;
};

export const simulatePriceChange = (stock: Stock): Stock => {
  const volatility = stock.sector === "Technology" ? 0.015 : 0.008;
  const randomChange = (Math.random() - 0.5) * 2 * volatility * stock.price;
  const newPrice = Math.max(stock.price + randomChange, 1);
  const priceChange = newPrice - (stock.price - stock.change);
  const changePercent = (priceChange / (stock.price - stock.change)) * 100;
  
  const newHistory = [...stock.priceHistory.slice(-99), newPrice];
  
  // Simulate new candle update
  // For simplicity in this simulation, we'll append to the last candle or create a new one purely visually
  // but simpler logic: just update the last candle's close, high, low if its "live"
  // or push a new one if enough ticks passed. For high-freq sim, let's just push a new 1-minute candle every X updates?
  // Let's stick to simple: shift candles, add new one.
  
  const lastCandle = stock.candles[stock.candles.length - 1] || { 
      time: Date.now(), 
      open: stock.price, 
      high: stock.price, 
      low: stock.price, 
      close: stock.price,
      volume: 0 
  };

  const newCandle: Candle = {
      time: lastCandle.time + 60000, 
      open: stock.price,
      high: Math.max(stock.price, newPrice),
      low: Math.min(stock.price, newPrice),
      close: Number(newPrice.toFixed(2)),
      volume: Math.floor(Math.random() * 1000 + 100)
  };

  const newCandles = [...stock.candles.slice(-99), newCandle];

  return {
    ...stock,
    price: Number(newPrice.toFixed(2)),
    change: Number(priceChange.toFixed(2)),
    changePercent: Number(changePercent.toFixed(2)),
    volume: stock.volume + Math.floor(Math.random() * 100000),
    priceHistory: newHistory,
    candles: newCandles,
  };
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('en-US').format(value);
};

export const formatVolume = (volume: number): string => {
  if (volume >= 1000000000) {
    return (volume / 1000000000).toFixed(2) + 'B';
  }
  if (volume >= 1000000) {
    return (volume / 1000000).toFixed(2) + 'M';
  }
  if (volume >= 1000) {
    return (volume / 1000).toFixed(2) + 'K';
  }
  return volume.toString();
};
