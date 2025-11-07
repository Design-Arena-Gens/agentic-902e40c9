import Link from 'next/link';
import { Sidebar } from '../components/Sidebar';
import { HeaderBar } from '../components/HeaderBar';
import { MetricsCards } from '../components/MetricsCards';
import { EquityChart } from '../components/EquityChart';
import { OrdersTable } from '../components/OrdersTable';
import { PositionsTable } from '../components/PositionsTable';
import { StrategyControls } from '../components/StrategyControls';

export default function Page() {
  return (
    <div className="a">
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <main className="main">
        <div className="header">
          <HeaderBar />
          <nav>
            <Link className="link" href="/settings">Settings</Link>
          </nav>
        </div>
        <div className="content">
          <section className="metrics card">
            <MetricsCards />
          </section>
          <section className="chart card">
            <h3>Equity Curve</h3>
            <EquityChart />
          </section>
          <section className="sidecol">
            <div className="card">
              <h3>Strategy Controls</h3>
              <StrategyControls />
            </div>
            <div className="card">
              <h3>Open Positions</h3>
              <PositionsTable />
            </div>
          </section>
          <section className="card" style={{ gridColumn: 'span 12' }}>
            <h3>Recent Orders</h3>
            <OrdersTable />
          </section>
        </div>
      </main>
    </div>
  );
}
