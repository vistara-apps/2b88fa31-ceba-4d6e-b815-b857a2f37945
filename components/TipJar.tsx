'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useB402Payment } from '@/hooks/useB402Payment';
import { TransactionStatusNotification } from '@/components/TransactionStatusNotification';
import { CurrencyDollarIcon, UserCircleIcon } from '@heroicons/react/24/solid';

interface TipJarProps {
  streamerId: string;
}

const SUPPORTED_TOKENS = [
  { symbol: 'USDT', address: '0x55d398326f99059fF775485246999027B3197955', decimals: 18 },
  { symbol: 'USDC', address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d', decimals: 18 },
  { symbol: 'USD1', address: '0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d', decimals: 18 },
];

const PRESET_AMOUNTS = ['0.50', '1.00', '5.00', '10.00'];

export function TipJar({ streamerId }: TipJarProps) {
  const { isConnected } = useAccount();
  const { pay, isLoading } = useB402Payment();
  
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [selectedToken, setSelectedToken] = useState(SUPPORTED_TOKENS[2]); // USD1 default
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>('idle');
  const [txHash, setTxHash] = useState('');

  // Mock streamer data - in production, fetch from backend
  const streamerData = {
    displayName: 'Demo Streamer',
    address: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7',
  };

  const handleTip = async () => {
    if (!amount || parseFloat(amount) < 0.01) {
      alert('Minimum tip amount is $0.01');
      return;
    }

    try {
      setTxStatus('pending');
      const result = await pay({
        amount,
        recipientAddress: streamerData.address,
      });
      
      setTxHash(result.txHash);
      setTxStatus('confirmed');
      
      // Reset form
      setTimeout(() => {
        setAmount('');
        setMessage('');
        setTxStatus('idle');
      }, 3000);
    } catch (error) {
      console.error('Tip failed:', error);
      setTxStatus('failed');
      setTimeout(() => setTxStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <Card>
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <UserCircleIcon className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-text-light mb-1">
              {streamerData.displayName}
            </h1>
            <p className="text-text-dark text-sm">Send a tip to support this streamer</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-light mb-2">
                Tip Amount (USD)
              </label>
              <div className="relative">
                <CurrencyDollarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-dark" />
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-10"
                  min="0.01"
                  step="0.01"
                />
              </div>
              <div className="grid grid-cols-4 gap-2 mt-3">
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset)}
                    className="px-3 py-2 bg-surface text-text-light text-sm rounded-lg border border-primary/20 hover:border-primary hover:bg-primary/10"
                  >
                    ${preset}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-light mb-2">
                Token
              </label>
              <select
                value={selectedToken.symbol}
                onChange={(e) => {
                  const token = SUPPORTED_TOKENS.find(t => t.symbol === e.target.value);
                  if (token) setSelectedToken(token);
                }}
                className="w-full bg-surface border border-primary/20 rounded-lg px-4 py-3 text-text-light focus:outline-none focus:border-primary"
              >
                {SUPPORTED_TOKENS.map((token) => (
                  <option key={token.symbol} value={token.symbol}>
                    {token.symbol}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-light mb-2">
                Message (Optional)
              </label>
              <textarea
                placeholder="Leave a message for the streamer..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full bg-surface border border-primary/20 rounded-lg px-4 py-3 text-text-light placeholder-text-dark focus:outline-none focus:border-primary resize-none"
              />
            </div>

            <div className="bg-surface rounded-lg p-4 border border-primary/20">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-dark">Tip Amount</span>
                <span className="text-text-light">${amount || '0.00'}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-dark">Platform Fee (1.5%)</span>
                <span className="text-text-light">
                  ${amount ? (parseFloat(amount) * 0.015).toFixed(2) : '0.00'}
                </span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-dark">Gas Fee</span>
                <span className="text-success">$0.00 (B402)</span>
              </div>
              <div className="border-t border-primary/20 pt-2 mt-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-text-light">Total</span>
                  <span className="text-text-light">${amount || '0.00'}</span>
                </div>
              </div>
            </div>

            {!isConnected ? (
              <div className="text-center py-4">
                <p className="text-text-dark text-sm mb-4">Connect your wallet to send a tip</p>
              </div>
            ) : (
              <Button
                variant="primary"
                onClick={handleTip}
                disabled={!amount || parseFloat(amount) < 0.01 || isLoading}
                className="w-full"
              >
                {isLoading ? 'Processing...' : 'Send Tip'}
              </Button>
            )}
          </div>
        </Card>

        {txStatus !== 'idle' && (
          <TransactionStatusNotification
            status={txStatus}
            txHash={txHash}
          />
        )}
      </div>
    </div>
  );
}
