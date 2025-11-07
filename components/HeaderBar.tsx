"use client";
import { useBotStore } from "../lib/store";

export function HeaderBar() {
  const { connected, equity } = useBotStore(s => ({ connected: s.connected, equity: s.metrics.equity }));
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <div style={{ fontWeight: 600 }}>Trading Bot Dashboard</div>
      <div className={`badge ${connected ? 'success' : 'danger'}`}>{connected ? 'Live' : 'Stopped'}</div>
      <div style={{ color: '#9fb3c8', fontSize: 14 }}>Equity: ${equity.toLocaleString()}</div>
    </div>
  );
}
