"use client";
import { useBotStore } from "../lib/store";

export function StrategyControls() {
  const { connected, connect, disconnect } = useBotStore(s => ({
    connected: s.connected,
    connect: s.connect,
    disconnect: s.disconnect,
  }));
  return (
    <div className="controls">
      {!connected ? (
        <button className="button primary" onClick={connect}>Start Strategy</button>
      ) : (
        <button className="button" onClick={disconnect}>Stop Strategy</button>
      )}
    </div>
  );
}
