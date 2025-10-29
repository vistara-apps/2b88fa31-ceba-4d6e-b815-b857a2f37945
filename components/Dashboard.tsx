'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TransactionTable } from '@/components/TransactionTable';
import { CreateTipJar } from '@/components/CreateTipJar';
import { 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  ClipboardDocumentIcon,
  CheckIcon 
} from '@heroicons/react/24/solid';

export function Dashboard() {
  const { address, isConnected } = useAccount();
  const router = useRouter();
  const [tipJarUrl, setTipJarUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [totalEarnings, setTotalEarnings] = useState('0.00');
  const [tipCount, setTipCount] = useState(0);

  useEffect(() => {
    if (!isConnected) {
      router.push('/');
    }
  }, [isConnected, router]);

  useEffect(() => {
    if (address) {
      // Generate tip jar URL based on wallet address
      const streamerId = address.slice(0, 8);
      setTipJarUrl(`${window.location.origin}/tip/${streamerId}`);
    }
  }, [address]);

  const handleCopyUrl = async () => {
    if (tipJarUrl) {
      await navigator.clipboard.writeText(tipJarUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-light mb-2">Dashboard</h1>
        <p className="text-text-dark">Manage your tip jar and track your earnings</p>
      </div>

      {!tipJarUrl ? (
        <CreateTipJar onCreated={setTipJarUrl} />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-text-dark text-sm mb-1">Total Earnings</p>
                  <p className="text-3xl font-bold text-text-light">${totalEarnings}</p>
                  <p className="text-success text-sm mt-1">+0% from last month</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <CurrencyDollarIcon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-text-dark text-sm mb-1">Total Tips</p>
                  <p className="text-3xl font-bold text-text-light">{tipCount}</p>
                  <p className="text-text-dark text-sm mt-1">All time</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <ChartBarIcon className="w-6 h-6 text-accent" />
                </div>
              </div>
            </Card>

            <Card>
              <div>
                <p className="text-text-dark text-sm mb-3">Your Tip Jar URL</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tipJarUrl}
                    readOnly
                    className="flex-1 bg-surface border border-primary/20 rounded-lg px-3 py-2 text-sm text-text-light truncate"
                  />
                  <Button
                    variant="secondary"
                    onClick={handleCopyUrl}
                    className="shrink-0"
                  >
                    {copied ? (
                      <CheckIcon className="w-5 h-5" />
                    ) : (
                      <ClipboardDocumentIcon className="w-5 h-5" />
                    )}
                  </Button>
                </div>
                {copied && (
                  <p className="text-success text-xs mt-2">Copied to clipboard!</p>
                )}
              </div>
            </Card>
          </div>

          <Card>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-text-light mb-1">Transaction History</h2>
              <p className="text-text-dark text-sm">View all your received tips</p>
            </div>
            <TransactionTable />
          </Card>
        </>
      )}
    </div>
  );
}
