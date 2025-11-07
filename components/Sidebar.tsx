import Link from 'next/link';

export function Sidebar() {
  return (
    <div>
      <div className="logo">algo<span style={{ color: 'var(--accent)' }}>desk</span></div>
      <div className="nav">
        <Link href="/">Dashboard</Link>
        <Link href="/settings">Settings</Link>
      </div>
      <div style={{ marginTop: 'auto', padding: 12, color: 'var(--muted)', fontSize: 12 }}>
        v1.0.0
      </div>
    </div>
  );
}
