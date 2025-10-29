'use client';

import { ReactNode } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { CurrencyDollarIcon } from '@heroicons/react/24/solid';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-surface bg-bg/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80">
              <CurrencyDollarIcon className="w-8 h-8 text-primary" />
              <span className="text-2xl font-semibold text-text-light">StreamJar</span>
            </Link>
            
            {variant === 'default' && (
              <nav className="hidden md:flex items-center gap-8">
                <Link href="/dashboard" className="text-text-light hover:text-primary">
                  Dashboard
                </Link>
                <Link href="#features" className="text-text-light hover:text-primary">
                  Features
                </Link>
                <Link href="#how-it-works" className="text-text-light hover:text-primary">
                  How It Works
                </Link>
              </nav>
            )}
            
            <ConnectButton />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-surface bg-surface py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-text-dark text-sm">
              © 2024 StreamJar. Powered by Binance Smart Chain.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-text-dark hover:text-primary text-sm">
                Terms
              </a>
              <a href="#" className="text-text-dark hover:text-primary text-sm">
                Privacy
              </a>
              <a href="https://bscscan.com" target="_blank" rel="noopener noreferrer" className="text-text-dark hover:text-primary text-sm">
                BSCScan
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
