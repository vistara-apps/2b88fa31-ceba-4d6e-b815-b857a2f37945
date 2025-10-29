import { 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  BoltIcon, 
  ShieldCheckIcon 
} from '@heroicons/react/24/solid';

const features = [
  {
    icon: CurrencyDollarIcon,
    title: 'Simplified Tip Jar Creation',
    description: 'Generate a unique, shareable tip jar link with minimal setup. Customize your branding and start receiving tips within minutes.',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    icon: ChartBarIcon,
    title: 'Transparent Earnings Dashboard',
    description: 'Real-time dashboard to view received tips, total earnings across stablecoins, and historical transaction data with full transparency.',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    icon: BoltIcon,
    title: 'Ultra-Low Fee Micro-Tipping',
    description: 'Send tips as low as $0.01 with minimal fees. BSC\'s efficient processing makes micro-tipping practical and affordable.',
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Seamless Stablecoin Integration',
    description: 'Accept USDT, USDC, and other BEP20 stablecoins. No volatility risk - receive stable value every time.',
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-light">
            Everything You Need to Accept Tips
          </h2>
          <p className="text-lg text-text-dark max-w-2xl mx-auto">
            Built for streamers, designed for simplicity, powered by blockchain technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-bg rounded-lg p-8 border border-surface hover:border-primary/20 hover:shadow-card group"
            >
              <div className={`w-14 h-14 rounded-lg ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text-light">
                {feature.title}
              </h3>
              <p className="text-text-dark leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
