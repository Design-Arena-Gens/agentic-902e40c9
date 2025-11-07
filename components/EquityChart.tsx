"use client";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import { Line } from 'react-chartjs-2';
import { useBotStore } from '../lib/store';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, TimeScale);

export function EquityChart() {
  const series = useBotStore(s => s.equitySeries);
  const data = {
    labels: series.map(p => p.t),
    datasets: [
      {
        label: 'Equity',
        data: series.map(p => p.v),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.15)',
        fill: true,
        pointRadius: 0,
        tension: 0.25,
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { type: 'time' as const, grid: { color: '#1c2436' }, ticks: { color: '#9fb3c8' } },
      y: { grid: { color: '#1c2436' }, ticks: { color: '#9fb3c8' } },
    },
    plugins: { legend: { labels: { color: '#c9d6e4' } } },
  };
  return <div style={{ height: 320 }}><Line options={options} data={data} /></div>;
}
