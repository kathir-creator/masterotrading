
import { Candle } from "./stockData";

export const calculateSMA = (data: Candle[], period: number) => {
  if (data.length < period) return [];
  const sma = [];
  for (let i = period - 1; i < data.length; i++) {
    const sum = data.slice(i - period + 1, i + 1).reduce((acc, curr) => acc + curr.close, 0);
    sma.push({ time: data[i].time, value: sum / period });
  }
  return sma;
};

export const calculateRSI = (data: Candle[], period: number = 14) => {
  if (data.length < period + 1) return [];
  
  let gains = 0;
  let losses = 0;
  
  // First RSI
  for (let i = 1; i <= period; i++) {
    const diff = data[i].close - data[i - 1].close;
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  
  let avgGain = gains / period;
  let avgLoss = losses / period;
  
  const rsi = [];
  rsi.push({ time: data[period].time, value: 100 - (100 / (1 + avgGain / avgLoss)) });
  
  // Subsequent RSI
  for (let i = period + 1; i < data.length; i++) {
    const diff = data[i].close - data[i - 1].close;
    const gain = diff >= 0 ? diff : 0;
    const loss = diff < 0 ? -diff : 0;
    
    avgGain = ((avgGain * (period - 1)) + gain) / period;
    avgLoss = ((avgLoss * (period - 1)) + loss) / period;
    
    const rs = avgGain / avgLoss;
    rsi.push({ time: data[i].time, value: avgLoss === 0 ? 100 : 100 - (100 / (1 + rs)) });
  }
  
  return rsi;
};

export const calculateMACD = (data: Candle[], fastPeriod: number = 12, slowPeriod: number = 26, signalPeriod: number = 9) => {
  if (data.length < slowPeriod) return [];

  const getEMA = (values: number[], period: number) => {
    const k = 2 / (period + 1);
    const ema = [values[0]];
    for (let i = 1; i < values.length; i++) {
      ema.push(values[i] * k + ema[i - 1] * (1 - k));
    }
    return ema;
  };

  const closes = data.map(d => d.close);
  const fastEMA = getEMA(closes, fastPeriod);
  const slowEMA = getEMA(closes, slowPeriod);

  const macdLine = [];
  const macdData = [];

  for (let i = 0; i < closes.length; i++) {
    if (i >= slowPeriod - 1) {
      macdLine.push(fastEMA[i] - slowEMA[i]);
    } else {
        macdLine.push(0); // padding
    }
  }
  
  // Calculate Signal Line (EMA of MACD Line)
  // We only start calculating signal after we have enough MACD points
  const validMacdLine = macdLine.slice(slowPeriod - 1);
  const signalLineValues = getEMA(validMacdLine, signalPeriod);
  
  // Re-align everything by time
  // macdLine has full length (with 0 padding at start)
  // signalLineValues corresponds to indices starting from slowPeriod-1
  
  for (let i = slowPeriod - 1 + signalPeriod - 1; i < data.length; i++) {
      const macdVal = macdLine[i];
      // signalLine index: i - (slowPeriod - 1)
      const signalVal = signalLineValues[i - (slowPeriod - 1)] || 0;
      
      macdData.push({
          time: data[i].time,
          macd: macdVal,
          signal: signalVal,
          histogram: macdVal - signalVal
      });
  }

  return macdData;
};
