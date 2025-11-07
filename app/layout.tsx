import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Trading Bot Dashboard',
  description: 'Real-time dashboard for trading strategies',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
