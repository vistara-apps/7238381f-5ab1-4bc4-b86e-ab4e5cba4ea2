'use client';

import { useState } from 'react';
import { Users, Plus, TrendingUp } from 'lucide-react';

interface GroupPool {
  id: string;
  title: string;
  target: number;
  current: number;
  contributors: number;
  token: string;
}

export function GroupPaymentCard() {
  const [pools] = useState<GroupPool[]>([
    {
      id: '1',
      title: 'Team Lunch Fund',
      target: 500,
      current: 325,
      contributors: 8,
      token: 'USDC'
    },
    {
      id: '2',
      title: 'Birthday Gift Pool',
      target: 200,
      current: 180,
      contributors: 12,
      token: 'USDC'
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Create New Pool Button */}
      <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-accent transition-smooth shadow-button">
        <Plus className="w-5 h-5" />
        <span>Create New Pool</span>
      </button>

      {/* Active Pools */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-fg">Active Pools</h3>
        {pools.map((pool) => (
          <PoolCard key={pool.id} pool={pool} />
        ))}
      </div>
    </div>
  );
}

function PoolCard({ pool }: { pool: GroupPool }) {
  const progress = (pool.current / pool.target) * 100;

  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-lg border border-white/10 p-6 hover:border-primary/50 transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-fg">{pool.title}</h4>
            <p className="text-sm text-fg/60">{pool.contributors} contributors</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-fg">{pool.current} {pool.token}</div>
          <div className="text-sm text-fg/60">of {pool.target}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="h-2 bg-bg rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-smooth"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-fg/60">{progress.toFixed(0)}% funded</span>
          <span className="text-xs text-fg/60">{pool.target - pool.current} {pool.token} to go</span>
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary/20 transition-smooth">
        <TrendingUp className="w-4 h-4" />
        <span>Contribute</span>
      </button>
    </div>
  );
}
