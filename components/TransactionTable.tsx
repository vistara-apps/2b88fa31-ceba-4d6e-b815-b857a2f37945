'use client';

import { useState } from 'react';
import { ArrowDownTrayIcon } from '@heroicons/react/24/solid';

interface Transaction {
  id: string;
  sender: string;
  amount: string;
  token: string;
  message: string;
  timestamp: string;
  txHash: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    sender: '0x1234...5678',
    amount: '5.00',
    token: 'USDT',
    message: 'Great stream!',
    timestamp: '2024-01-15 14:30',
    txHash: '0xabc...def',
  },
  {
    id: '2',
    sender: 'Anonymous',
    amount: '1.00',
    token: 'USDC',
    message: '',
    timestamp: '2024-01-15 13:15',
    txHash: '0x123...456',
  },
];

export function TransactionTable() {
  const [transactions] = useState<Transaction[]>(mockTransactions);

  const handleExport = () => {
    const csv = [
      ['Date', 'Sender', 'Amount', 'Token', 'Message', 'TX Hash'].join(','),
      ...transactions.map(tx => 
        [tx.timestamp, tx.sender, tx.amount, tx.token, tx.message, tx.txHash].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tips-export.csv';
    a.click();
  };

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-dark">No tips received yet</p>
        <p className="text-text-dark text-sm mt-2">Share your tip jar to start receiving tips!</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-surface text-text-light text-sm rounded-lg border border-primary/20 hover:border-primary hover:bg-primary/10"
        >
          <ArrowDownTrayIcon className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface">
              <th className="text-left py-3 px-4 text-sm font-semibold text-text-light">Date</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-text-light">Sender</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-text-light">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-text-light">Token</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-text-light">Message</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-text-light">TX</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-surface hover:bg-surface/50">
                <td className="py-3 px-4 text-sm text-text-dark">{tx.timestamp}</td>
                <td className="py-3 px-4 text-sm text-text-light">{tx.sender}</td>
                <td className="py-3 px-4 text-sm text-text-light font-semibold">${tx.amount}</td>
                <td className="py-3 px-4 text-sm">
                  <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                    {tx.token}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-text-dark truncate max-w-xs">
                  {tx.message || '-'}
                </td>
                <td className="py-3 px-4 text-sm">
                  <a
                    href={`https://bscscan.com/tx/${tx.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-accent"
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
