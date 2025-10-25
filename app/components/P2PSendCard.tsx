'use client';

import { useState } from 'react';
import { Send, User, DollarSign, MessageSquare, ArrowRight } from 'lucide-react';

export function P2PSendCard() {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState('USDC');

  const handleSend = () => {
    console.log('Sending:', { recipient, amount, token, message });
    // Transaction logic here
  };

  return (
    <div className="bg-surface/50 backdrop-blur-sm rounded-lg border border-white/10 overflow-hidden">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Send className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-fg">Send Tokens</h3>
            <p className="text-sm text-fg/60">Send to any Farcaster FID or Basename</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Recipient Input */}
        <div>
          <label className="block text-sm font-medium text-fg mb-2">
            Recipient
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-fg/40" />
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="@username or basename.eth"
              className="w-full pl-11 pr-4 py-3 bg-bg border border-white/10 rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:border-primary transition-smooth"
            />
          </div>
        </div>

        {/* Amount and Token */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              Amount
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-fg/40" />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-11 pr-4 py-3 bg-bg border border-white/10 rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:border-primary transition-smooth"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-fg mb-2">
              Token
            </label>
            <select
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="w-full px-4 py-3 bg-bg border border-white/10 rounded-lg text-fg focus:outline-none focus:border-primary transition-smooth"
            >
              <option value="USDC">USDC</option>
              <option value="ETH">ETH</option>
              <option value="DAI">DAI</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-fg mb-2">
            Message (Optional)
          </label>
          <div className="relative">
            <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-fg/40" />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a note..."
              rows={3}
              className="w-full pl-11 pr-4 py-3 bg-bg border border-white/10 rounded-lg text-fg placeholder:text-fg/40 focus:outline-none focus:border-primary transition-smooth resize-none"
            />
          </div>
        </div>

        {/* Transaction Summary */}
        {amount && recipient && (
          <div className="bg-bg/50 rounded-lg p-4 border border-white/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-fg/60">You send</span>
              <span className="text-sm font-medium text-fg">{amount} {token}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-fg/60">Network fee</span>
              <span className="text-sm font-medium text-success">Sponsored ✨</span>
            </div>
            <div className="border-t border-white/10 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-fg">Recipient gets</span>
                <span className="text-base font-semibold text-fg">{amount} {token}</span>
              </div>
            </div>
          </div>
        )}

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!recipient || !amount}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-accent transition-smooth shadow-button disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Send Payment</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
