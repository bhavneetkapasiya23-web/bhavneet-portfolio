import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wifi,
  WifiOff,
  ExternalLink,
  Github,
} from 'lucide-react';

interface StockDataPoint {
  time: string;
  price: number;
  volume: number;
}

const STOCK_LIST = [
  { symbol: 'NVDA', name: 'NVIDIA Corp', basePrice: 128.5, volatility: 0.8 },
  { symbol: 'AAPL', name: 'Apple Inc.', basePrice: 224.2, volatility: 0.4 },
  { symbol: 'TSLA', name: 'Tesla Inc.', basePrice: 215.8, volatility: 1.2 },
  { symbol: 'MSFT', name: 'Microsoft Corp', basePrice: 418.1, volatility: 0.5 },
];

export const StockDashboardWidget: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState(STOCK_LIST[0]);
  const [priceHistory, setPriceHistory] = useState<StockDataPoint[]>([]);
  const [currentPrice, setCurrentPrice] = useState(STOCK_LIST[0].basePrice);
  const [change24h, setChange24h] = useState(2.45);
  const [isConnected, setIsConnected] = useState(true);
  const [updateIntervalMs, setUpdateIntervalMs] = useState(1000);
  const [tradeLogs, setTradeLogs] = useState<
    { id: string; type: 'BUY' | 'SELL'; price: number; time: string; qty: number }[]
  >([]);
  const [portfolioBalance, setPortfolioBalance] = useState(10000);
  const [holdingShares, setHoldingShares] = useState(15);
  const [latency, setLatency] = useState(18);

  useEffect(() => {
    let price = selectedStock.basePrice;
    const initialHistory: StockDataPoint[] = [];
    const now = Date.now();

    for (let i = 20; i >= 0; i--) {
      const delta = (Math.random() - 0.48) * selectedStock.volatility;
      price = Math.max(10, +(price + delta).toFixed(2));
      const t = new Date(now - i * 2000);
      initialHistory.push({
        time: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        price,
        volume: Math.floor(Math.random() * 800) + 200,
      });
    }

    setPriceHistory(initialHistory);
    setCurrentPrice(price);
    setChange24h(+(((price - selectedStock.basePrice) / selectedStock.basePrice) * 100).toFixed(2));
  }, [selectedStock]);

  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(() => {
      const delta = (Math.random() - 0.48) * selectedStock.volatility;
      setCurrentPrice((prev) => {
        const nextPrice = Math.max(10, +(prev + delta).toFixed(2));
        const timeStr = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });

        setPriceHistory((prevHist) => {
          const nextHist = [
            ...prevHist,
            {
              time: timeStr,
              price: nextPrice,
              volume: Math.floor(Math.random() * 1200) + 100,
            },
          ];
          if (nextHist.length > 25) nextHist.shift();
          return nextHist;
        });

        setChange24h(
          +(((nextPrice - selectedStock.basePrice) / selectedStock.basePrice) * 100).toFixed(2)
        );
        setLatency(Math.floor(Math.random() * 12) + 12);
        return nextPrice;
      });
    }, updateIntervalMs);

    return () => clearInterval(interval);
  }, [isConnected, selectedStock, updateIntervalMs]);

  const handleBuy = () => {
    if (portfolioBalance < currentPrice) return;
    setPortfolioBalance((prev) => +(prev - currentPrice).toFixed(2));
    setHoldingShares((prev) => prev + 1);
    setTradeLogs((prev) => [
      {
        id: Math.random().toString(36).substring(7),
        type: 'BUY',
        price: currentPrice,
        time: new Date().toLocaleTimeString(),
        qty: 1,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const handleSell = () => {
    if (holdingShares <= 0) return;
    setPortfolioBalance((prev) => +(prev + currentPrice).toFixed(2));
    setHoldingShares((prev) => prev - 1);
    setTradeLogs((prev) => [
      {
        id: Math.random().toString(36).substring(7),
        type: 'SELL',
        price: currentPrice,
        time: new Date().toLocaleTimeString(),
        qty: 1,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const minPrice = Math.min(...priceHistory.map((p) => p.price), currentPrice) * 0.998;
  const maxPrice = Math.max(...priceHistory.map((p) => p.price), currentPrice) * 1.002;
  const range = maxPrice - minPrice || 1;
  const svgWidth = 600;
  const svgHeight = 180;

  const points = priceHistory
    .map((pt, idx) => {
      const x = (idx / Math.max(1, priceHistory.length - 1)) * svgWidth;
      const y = svgHeight - ((pt.price - minPrice) / range) * (svgHeight - 20) - 10;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = points ? `${points} ${svgWidth},${svgHeight} 0,${svgHeight}` : '';
  const isPositive = change24h >= 0;

  return (
    <div className="bg-[#FBF9F6] border border-[#E5E0D8] rounded-[24px] p-5 sm:p-6 space-y-6 text-[#1F1E1C]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono text-[#4F5D75]">
            <span>WebSocket Stream Simulator</span>
            <span aria-hidden="true" className="text-[#C8C0B4]">·</span>
            <span className="text-[#6B6760]">
              {isConnected ? `Connected (${latency}ms)` : 'Paused'}
            </span>
          </div>
          <h3 className="text-[20px] font-semibold text-[#1F1E1C] mt-1 tracking-[-0.01em]">
            Real-Time Stock Dashboard
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://live-stock-dashboard-tau.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Website</span>
          </a>
          <a
            href="https://github.com/bhavneetkapasiya23-web/live-stock-dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>
          <button
            type="button"
            onClick={() => setIsConnected(!isConnected)}
            className="px-3.5 py-2 rounded-full text-[13px] font-medium border border-[#E5E0D8] bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {isConnected ? (
              <Wifi className="w-3.5 h-3.5 text-[#3B6B56]" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 text-[#8F4D3F]" />
            )}
            <span>{isConnected ? 'Pause' : 'Resume'}</span>
          </button>

          <select
            aria-label="Stream interval"
            value={updateIntervalMs}
            onChange={(e) => setUpdateIntervalMs(Number(e.target.value))}
            className="bg-[#F6F3EE] text-[#1F1E1C] text-[13px] px-3 py-2 rounded-full border border-[#E5E0D8] focus:outline-none focus:border-[#4F5D75] cursor-pointer"
          >
            <option value={500}>500ms</option>
            <option value={1000}>1s</option>
            <option value={2000}>2s</option>
          </select>
        </div>
      </div>

      {/* Tickers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {STOCK_LIST.map((stock) => {
          const isSelected = selectedStock.symbol === stock.symbol;
          return (
            <button
              type="button"
              key={stock.symbol}
              onClick={() => setSelectedStock(stock)}
              className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#4F5D75]/[0.08] border-[#4F5D75]'
                  : 'bg-[#F6F3EE] border-[#E5E0D8] hover:border-[#C8C0B4]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[13px] font-semibold text-[#1F1E1C]">
                  {stock.symbol}
                </span>
                <span className="text-[11px] text-[#6B6760] truncate">
                  {stock.name.split(' ')[0]}
                </span>
              </div>
              <p className="text-[13px] font-mono text-[#6B6760] mt-1 tabular-nums">
                ${stock.basePrice.toFixed(2)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Chart Card */}
      <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[12px] font-mono text-[#6B6760]">
              {selectedStock.name} ({selectedStock.symbol})
            </div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-[#1F1E1C] font-mono tracking-tight tabular-nums flex items-baseline gap-3 mt-0.5">
              ${currentPrice.toFixed(2)}
              <span
                className={`text-[14px] font-medium inline-flex items-center gap-0.5 font-mono ${
                  isPositive ? 'text-[#3B6B56]' : 'text-[#8F4D3F]'
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {isPositive ? '+' : ''}
                {change24h}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-5 text-[12px] font-mono text-[#6B6760] tabular-nums">
            <div>
              <span className="block text-[10px] uppercase tracking-wider">High</span>
              <span className="text-[#1F1E1C] font-medium">${(maxPrice * 0.999).toFixed(2)}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider">Low</span>
              <span className="text-[#1F1E1C] font-medium">${(minPrice * 1.001).toFixed(2)}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider">Vol</span>
              <span className="text-[#1F1E1C] font-medium">14.2M</span>
            </div>
          </div>
        </div>

        <div className="relative w-full h-[180px] bg-[#FBF9F6] rounded-xl overflow-hidden border border-[#E5E0D8] p-2">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none p-3">
            <div className="border-b border-[#E5E0D8] border-dashed w-full" />
            <div className="border-b border-[#E5E0D8] border-dashed w-full" />
            <div className="border-b border-[#E5E0D8] border-dashed w-full" />
          </div>

          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-full relative"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="stockWarmGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={isPositive ? '#3B6B56' : '#8F4D3F'}
                  stopOpacity="0.18"
                />
                <stop
                  offset="100%"
                  stopColor={isPositive ? '#3B6B56' : '#8F4D3F'}
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            {areaPoints && <polygon points={areaPoints} fill="url(#stockWarmGrad)" />}
            {points && (
              <polyline
                fill="none"
                stroke={isPositive ? '#3B6B56' : '#8F4D3F'}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />
            )}
          </svg>

          <div className="absolute bottom-2 right-3 text-[11px] font-mono text-[#6B6760] bg-[#FBF9F6]/90 px-2 py-0.5 rounded border border-[#E5E0D8]">
            {priceHistory[priceHistory.length - 1]?.time || 'Now'}
          </div>
        </div>
      </div>

      {/* Paper Trading & Order Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#6B6760]">Paper Portfolio</span>
            <span className="text-[#1F1E1C] font-mono font-semibold tabular-nums">
              ${portfolioBalance.toFixed(2)} USD
            </span>
          </div>

          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#6B6760]">Holding {selectedStock.symbol}</span>
            <span className="text-[#4F5D75] font-mono font-medium tabular-nums">
              {holdingShares} sh (~${(holdingShares * currentPrice).toFixed(2)})
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleBuy}
              className="py-2.5 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white font-medium text-[13px] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Buy 1</span>
            </button>
            <button
              type="button"
              onClick={handleSell}
              disabled={holdingShares <= 0}
              className="py-2.5 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] disabled:opacity-40 text-[#1F1E1C] border border-[#E5E0D8] font-medium text-[13px] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <TrendingDown className="w-3.5 h-3.5" />
              <span>Sell 1</span>
            </button>
          </div>
        </div>

        <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#1F1E1C] font-medium">Order Book Stream</span>
            <span className="text-[11px] font-mono text-[#6B6760]">Recent</span>
          </div>

          <div className="space-y-1.5 max-h-[92px] overflow-y-auto">
            {tradeLogs.length === 0 ? (
              <p className="text-[13px] text-[#6B6760] pt-2 text-center">
                Click Buy or Sell to simulate instant order routing.
              </p>
            ) : (
              tradeLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between text-[12px] font-mono bg-[#FBF9F6] px-3 py-1.5 rounded-lg border border-[#E5E0D8] tabular-nums"
                >
                  <span
                    className={
                      log.type === 'BUY'
                        ? 'text-[#3B6B56] font-semibold'
                        : 'text-[#8F4D3F] font-semibold'
                    }
                  >
                    {log.type} {log.qty} {selectedStock.symbol}
                  </span>
                  <span className="text-[#1F1E1C]">${log.price.toFixed(2)}</span>
                  <span className="text-[#6B6760] text-[11px]">{log.time}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
