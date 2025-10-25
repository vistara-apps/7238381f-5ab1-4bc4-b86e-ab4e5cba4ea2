'use client';

import { useState } from 'react';
import { Wallet, ChevronDown } from 'lucide-react';

export function ConnectWallet() {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');

  const handleConnect = () => {
    // Simulate wallet connection
    setIsConnected(true);
    setAddress('0x1234...5678');
  };

  if (!isConnected) {
    return (
      <button
        onClick={handleConnect}
        className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-smooth shadow-button"
      >
        <Wallet className="w-4 h-4" />
        <span>Connect Wallet</span>
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 px-4 py-2 bg-surface rounded-lg border border-white/10">
        <div className="w-2 h-2 rounded-full bg-success animate-pulse-slow"></div>
        <span className="text-sm font-medium text-fg">{address}</span>
        <ChevronDown className="w-4 h-4 text-fg/60" />
      </div>
    </div>
  );
}
