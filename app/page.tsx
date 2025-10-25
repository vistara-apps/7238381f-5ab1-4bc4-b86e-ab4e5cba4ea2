'use client';

import { useState, useEffect } from 'react';
import { Send, Users, Gift, Wallet, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';
import { ConnectWallet } from './components/ConnectWallet';
import { P2PSendCard } from './components/P2PSendCard';
import { GroupPaymentCard } from './components/GroupPaymentCard';
import { RewardsCard } from './components/RewardsCard';

type Tab = 'send' | 'group' | 'rewards';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('send');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-pulse text-fg">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg circuit-pattern">
      {/* Header */}
      <header className="border-b border-white/10 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-button">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-fg">Onchain Social Pay</h1>
                <p className="text-sm text-fg/60">Powered by Base</p>
              </div>
            </div>
            <ConnectWallet />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold text-fg mb-4">
            Social Payments Made Simple
          </h2>
          <p className="text-lg text-fg/70 leading-relaxed">
            Send tokens to Farcaster friends, split bills with groups, and earn rewards for engagement—all on Base.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <FeatureCard
            icon={<Send className="w-6 h-6" />}
            title="P2P Payments"
            description="Send tokens instantly to any Farcaster FID or Basename"
          />
          <FeatureCard
            icon={<Users className="w-6 h-6" />}
            title="Group Splits"
            description="Create payment pools and split expenses with friends"
          />
          <FeatureCard
            icon={<Gift className="w-6 h-6" />}
            title="Earn Rewards"
            description="Get tokens for engaging with content and actions"
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 bg-surface/50 p-2 rounded-lg backdrop-blur-sm">
          <TabButton
            active={activeTab === 'send'}
            onClick={() => setActiveTab('send')}
            icon={<Send className="w-4 h-4" />}
            label="Send"
          />
          <TabButton
            active={activeTab === 'group'}
            onClick={() => setActiveTab('group')}
            icon={<Users className="w-4 h-4" />}
            label="Group Pay"
          />
          <TabButton
            active={activeTab === 'rewards'}
            onClick={() => setActiveTab('rewards')}
            icon={<Gift className="w-4 h-4" />}
            label="Rewards"
          />
        </div>

        {/* Tab Content */}
        <div className="transition-smooth">
          {activeTab === 'send' && <P2PSendCard />}
          {activeTab === 'group' && <GroupPaymentCard />}
          {activeTab === 'rewards' && <RewardsCard />}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-8 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard
              icon={<TrendingUp className="w-6 h-6 text-success" />}
              value="$2.4M"
              label="Total Volume"
            />
            <StatCard
              icon={<Users className="w-6 h-6 text-accent" />}
              value="12.5K"
              label="Active Users"
            />
            <StatCard
              icon={<CheckCircle2 className="w-6 h-6 text-primary" />}
              value="45K+"
              label="Transactions"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-surface/50 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-fg/60">
              © 2024 Onchain Social Pay. Built on Base.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-fg/60 hover:text-primary transition-smooth">
                Docs
              </a>
              <a href="#" className="text-sm text-fg/60 hover:text-primary transition-smooth">
                Support
              </a>
              <a href="#" className="text-sm text-fg/60 hover:text-primary transition-smooth">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-6 border border-white/10 hover:border-primary/50 transition-smooth group">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
        <div className="text-primary">{icon}</div>
      </div>
      <h3 className="text-lg font-semibold text-fg mb-2">{title}</h3>
      <p className="text-sm text-fg/70">{description}</p>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium transition-smooth ${
        active
          ? 'bg-primary text-white shadow-button'
          : 'text-fg/70 hover:text-fg hover:bg-white/5'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-3">{icon}</div>
      <div className="text-3xl font-bold text-fg mb-1">{value}</div>
      <div className="text-sm text-fg/60">{label}</div>
    </div>
  );
}
