"use client";
import { useEffect, useState } from 'react';
import { Sidebar } from '../../components/Sidebar';
import { HeaderBar } from '../../components/HeaderBar';
import { saveSettings, loadSettings, Settings } from '../../lib/storage';

export default function SettingsPage() {
  const [form, setForm] = useState<Settings>({ maxPositionSize: 1, stopLossPct: 1, takeProfitPct: 2 });
  useEffect(() => {
    const s = loadSettings();
    if (s) setForm(s);
  }, []);

  return (
    <div className="a">
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <main className="main">
        <div className="header">
          <HeaderBar />
        </div>
        <div className="content">
          <section className="card" style={{ gridColumn: 'span 6' }}>
            <h3>Risk Parameters</h3>
            <div className="grid1">
              <label className="label">Max Position Size (contracts)</label>
              <input className="input" type="number" value={form.maxPositionSize}
                onChange={e => setForm({ ...form, maxPositionSize: Number(e.target.value) })} />
              <label className="label">Stop Loss (%)</label>
              <input className="input" type="number" value={form.stopLossPct}
                onChange={e => setForm({ ...form, stopLossPct: Number(e.target.value) })} />
              <label className="label">Take Profit (%)</label>
              <input className="input" type="number" value={form.takeProfitPct}
                onChange={e => setForm({ ...form, takeProfitPct: Number(e.target.value) })} />
              <div className="controls">
                <button className="button" onClick={() => setForm(loadSettings() ?? form)}>Reset</button>
                <button className="button primary" onClick={() => saveSettings(form)}>Save</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
