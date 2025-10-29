'use client';

import { useRouter } from 'next/navigation';
import { useAccount } from 'wagmi';
import { SparklesIcon, BoltIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';

export function Hero() {
  const router = useRouter();
  const { isConnected } = useAccount();

  const handleGetStarted = () => {
    if (isConnected) {
      router.push('/dashboard');
    } else {
      // Scroll to connect wallet section or trigger wallet modal
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-primary/20 mb-8">
            <SparklesIcon className="w-4 h-4 text-primary" />
            <span className="text-sm text-text-light">Powered by BSC & B402 Gasless Payments</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-text-light via-primary to-accent bg-clip-text text-transparent">
            Empowering Streamers with Effortless Crypto Tipping
          </h1>

          <p className="text-xl text-text-dark mb-12 leading-relaxed">
            Accept tips in stablecoins with ultra-low fees. No gas costs for your viewers. 
            Start earning in minutes on Binance Smart Chain.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={handleGetStarted}
              className="px-8 py-4 bg-primary text-bg font-semibold rounded-lg hover:bg-accent shadow-card hover:shadow-lg hover:scale-105"
            >
              Get Started Free
            </button>
            <button
              onClick={() => router.push('/tip/demo')}
              className="px-8 py-4 bg-surface text-text-light font-semibold rounded-lg hover:bg-surface/80 border border-primary/20"
            >
              Try Demo Tip Jar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BoltIcon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-text-light">Zero Gas Fees</h3>
              <p className="text-sm text-text-dark">Viewers pay nothing extra with B402 gasless payments</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                <ShieldCheckIcon className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-semibold text-text-light">1-2% Fee Only</h3>
              <p className="text-sm text-text-dark">Keep 98-99% of your tips, pay only when you earn</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <SparklesIcon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-text-light">Instant Setup</h3>
              <p className="text-sm text-text-dark">Create your tip jar in under 2 minutes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
