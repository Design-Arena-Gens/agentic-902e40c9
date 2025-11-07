"use client";
import { useBotStore } from "../lib/store";

export function OrdersTable() {
  const orders = useBotStore(s => s.orders);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Symbol</th>
            <th>Side</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{new Date(o.time).toLocaleTimeString()}</td>
              <td>{o.symbol}</td>
              <td>{o.side}</td>
              <td>{o.qty}</td>
              <td>${o.price.toFixed(2)}</td>
              <td><span className={`badge ${o.status==='FILLED'?'success':o.status==='NEW'?'warn':'danger'}`}>{o.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
