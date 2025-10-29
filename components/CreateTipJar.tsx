'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SparklesIcon } from '@heroicons/react/24/solid';

interface CreateTipJarProps {
  onCreated: (url: string) => void;
}

export function CreateTipJar({ onCreated }: CreateTipJarProps) {
  const { address } = useAccount();
  const [displayName, setDisplayName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!displayName.trim() || !address) return;

    setIsCreating(true);
    
    // Simulate creation delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const streamerId = address.slice(0, 8);
    const url = `${window.location.origin}/tip/${streamerId}`;
    
    // In production, this would save to backend/blockchain
    localStorage.setItem(`streamer_${address}`, JSON.stringify({
      displayName,
      address,
      streamerId,
      createdAt: Date.now(),
    }));
    
    setIsCreating(false);
    onCreated(url);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <SparklesIcon className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text-light mb-2">Create Your Tip Jar</h2>
          <p className="text-text-dark">Set up your profile to start receiving tips</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-light mb-2">
              Display Name
            </label>
            <Input
              type="text"
              placeholder="Enter your streamer name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
            />
            <p className="text-xs text-text-dark mt-1">
              This name will be shown to your viewers
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-light mb-2">
              Wallet Address
            </label>
            <Input
              type="text"
              value={address || ''}
              readOnly
              disabled
            />
            <p className="text-xs text-text-dark mt-1">
              Tips will be sent to this address
            </p>
          </div>

          <div className="bg-surface rounded-lg p-4 border border-primary/20">
            <h3 className="text-sm font-semibold text-text-light mb-2">Fee Structure</h3>
            <ul className="space-y-1 text-sm text-text-dark">
              <li>• Platform fee: 1-2% per tip</li>
              <li>• Gas fees: $0 (covered by B402)</li>
              <li>• Minimum tip: $0.01 USD</li>
            </ul>
          </div>

          <Button
            variant="primary"
            onClick={handleCreate}
            disabled={!displayName.trim() || isCreating}
            className="w-full"
          >
            {isCreating ? 'Creating...' : 'Create Tip Jar'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
