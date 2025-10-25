'use client';

import { useState } from 'react';
import { Gift, Star, Zap, CheckCircle2 } from 'lucide-react';

interface Reward {
  id: string;
  title: string;
  description: string;
  amount: number;
  token: string;
  status: 'available' | 'claimed';
  icon: React.ReactNode;
}

export function RewardsCard() {
  const [rewards] = useState<Reward[]>([
    {
      id: '1',
      title: 'First Transaction',
      description: 'Complete your first payment',
      amount: 5,
      token: 'USDC',
      status: 'claimed',
      icon: <Star className="w-5 h-5" />
    },
    {
      id: '2',
      title: 'Social Butterfly',
      description: 'Send to 5 different users',
      amount: 10,
      token: 'USDC',
      status: 'available',
      icon: <Zap className="w-5 h-5" />
    },
    {
      id: '3',
      title: 'Group Leader',
      description: 'Create your first group pool',
      amount: 15,
      token: 'USDC',
      status: 'available',
      icon: <Gift className="w-5 h-5" />
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Stats Card */}
      <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-6 border border-primary/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-fg mb-1">30 USDC</h3>
            <p className="text-sm text-fg/70">Total Rewards Earned</p>
          </div>
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <Gift className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Available Rewards */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-fg">Available Rewards</h3>
        {rewards.map((reward) => (
          <RewardCard key={reward.id} reward={reward} />
        ))}
      </div>
    </div>
  );
}

function RewardCard({ reward }: { reward: Reward }) {
  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-lg border border-white/10 p-6 hover:border-primary/50 transition-smooth">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            reward.status === 'claimed' ? 'bg-success/10' : 'bg-primary/10'
          }`}>
            <div className={reward.status === 'claimed' ? 'text-success' : 'text-primary'}>
              {reward.status === 'claimed' ? <CheckCircle2 className="w-6 h-6" /> : reward.icon}
            </div>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-fg mb-1">{reward.title}</h4>
            <p className="text-sm text-fg/60 mb-3">{reward.description}</p>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary">+{reward.amount} {reward.token}</span>
              {reward.status === 'claimed' && (
                <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded">
                  Claimed
                </span>
              )}
            </div>
          </div>
        </div>
        {reward.status === 'available' && (
          <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-smooth shadow-button">
            Claim
          </button>
        )}
      </div>
    </div>
  );
}
