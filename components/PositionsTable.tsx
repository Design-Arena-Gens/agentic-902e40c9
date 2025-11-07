"use client";
import { useBotStore } from "../lib/store";

export function PositionsTable() {
  const positions = useBotStore(s => s.positions);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Qty</th>
            <th>Avg Price</th>
            <th>PnL</th>
          </tr>
        </thead>
        <tbody>
          {positions.length === 0 && (
            <tr>
              <td colSpan={4} style={{ color: 'var(--muted)' }}>No open positions</td>
            </tr>
          )}
          {positions.map((p) => (
            <tr key={p.symbol}>
              <td>{p.symbol}</td>
              <td>{p.qty}</td>
              <td>${p.avgPrice.toFixed(2)}</td>
              <td style={{ color: p.pnl >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                {p.pnl >= 0 ? '+' : ''}${p.pnl.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
