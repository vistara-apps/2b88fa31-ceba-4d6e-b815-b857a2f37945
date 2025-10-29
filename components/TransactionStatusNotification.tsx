'use client';

import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/solid';

interface TransactionStatusNotificationProps {
  status: 'pending' | 'confirmed' | 'failed';
  txHash?: string;
}

export function TransactionStatusNotification({ 
  status, 
  txHash 
}: TransactionStatusNotificationProps) {
  const config = {
    pending: {
      icon: ClockIcon,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      title: 'Transaction Pending',
      message: 'Your tip is being processed...',
    },
    confirmed: {
      icon: CheckCircleIcon,
      color: 'text-success',
      bgColor: 'bg-success/10',
      title: 'Tip Sent Successfully!',
      message: 'Your tip has been confirmed on the blockchain.',
    },
    failed: {
      icon: XCircleIcon,
      color: 'text-error',
      bgColor: 'bg-error/10',
      title: 'Transaction Failed',
      message: 'Please try again or contact support.',
    },
  };

  const { icon: Icon, color, bgColor, title, message } = config[status];

  return (
    <div className="fixed bottom-6 right-6 max-w-sm animate-in slide-in-from-bottom-5">
      <div className="bg-surface border border-primary/20 rounded-lg shadow-card p-4">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-lg ${bgColor} flex items-center justify-center shrink-0`}>
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-text-light mb-1">{title}</h3>
            <p className="text-sm text-text-dark mb-2">{message}</p>
            {txHash && status === 'confirmed' && (
              <a
                href={`https://bscscan.com/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-accent"
              >
                View on BSCScan →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
