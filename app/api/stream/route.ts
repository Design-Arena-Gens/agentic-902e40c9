import { NextRequest } from 'next/server';

type Order = {
  id: string; time: number; symbol: string; side: 'BUY'|'SELL'; qty: number; price: number; status: 'NEW'|'FILLED'|'CANCELLED'
};

type Position = { symbol: string; qty: number; avgPrice: number; pnl: number };

let equity = 100000;
let seq = 0;

function randomUpdate(): { equity: number; dailyPnL: number; winRate: number; sharpe: number; orders: Order[]; positions: Position[] } {
  const drift = 0.2;
  const vol = 10;
  const shock = (Math.random() - 0.5) * vol + drift;
  equity = Math.max(50000, equity + shock);
  const dailyPnL = (equity - 100000);
  const winRate = 40 + Math.random() * 20;
  const sharpe = 0.8 + Math.random() * 0.8;

  const now = Date.now();
  const symbols = ['BTCUSD', 'ETHUSD', 'AAPL', 'NVDA', 'EURUSD'];
  const orders: Order[] = [];
  if (Math.random() < 0.4) {
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const side = Math.random() < 0.5 ? 'BUY' : 'SELL';
    const qty = Math.ceil(Math.random() * 3);
    const price = 100 + Math.random() * 100;
    orders.push({ id: `o_${seq++}`, time: now, symbol, side, qty, price, status: Math.random()<0.8?'FILLED':'NEW' });
  }

  const positions: Position[] = symbols.slice(0, 3).map((s) => ({
    symbol: s,
    qty: Math.random() < 0.5 ? 0 : Math.ceil(Math.random() * 2),
    avgPrice: 90 + Math.random() * 120,
    pnl: (Math.random() - 0.5) * 200,
  })).filter(p => p.qty > 0);

  return { equity, dailyPnL, winRate, sharpe, orders, positions };
}

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(`retry: 2000\n\n`));
      const timer = setInterval(() => {
        const payload = JSON.stringify(randomUpdate());
        controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
      }, 1000);
      const close = () => { clearInterval(timer); controller.close(); };
      // Attempt to close on client abort if supported
      (req as any).signal?.addEventListener?.('abort', close);
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
