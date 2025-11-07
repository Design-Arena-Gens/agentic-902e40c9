"use client";
import { useBotStore } from "../lib/store";

export function MetricsCards() {
  const { metrics } = useBotStore();
  const items = [
    { label: 'Equity', value: `$${metrics.equity.toLocaleString()}` },
    { label: 'Daily P&L', value: `${metrics.dailyPnL >= 0 ? '+' : ''}$${metrics.dailyPnL.toLocaleString()}` },
    { label: 'Win Rate', value: `${metrics.winRate.toFixed(1)}%` },
    { label: 'Sharpe', value: metrics.sharpe.toFixed(2) },
  ];
  return (
    <div className="grid2">
      {items.map((it) => (
        <div className="card" key={it.label}>
          <h3>{it.label}</h3>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{it.value}</div>
        </div>
      ))}
    </div>
  );
}
