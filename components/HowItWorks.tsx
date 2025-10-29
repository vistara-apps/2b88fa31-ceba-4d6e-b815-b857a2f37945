import { UserCircleIcon, CurrencyDollarIcon, ChartBarIcon } from '@heroicons/react/24/solid';

const steps = [
  {
    icon: UserCircleIcon,
    title: 'Connect Your Wallet',
    description: 'Connect your BSC wallet and create your streamer profile in seconds. Set your display name and customize your tip jar.',
    step: '01',
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Share Your Tip Jar',
    description: 'Get your unique tip jar link and share it with your audience. Viewers can tip you instantly with zero gas fees.',
    step: '02',
  },
  {
    icon: ChartBarIcon,
    title: 'Track Your Earnings',
    description: 'Monitor your tips in real-time on your dashboard. View transaction history, export data, and manage your earnings.',
    step: '03',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-light">
            How It Works
          </h2>
          <p className="text-lg text-text-dark max-w-2xl mx-auto">
            Start accepting crypto tips in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-accent" />
              )}
              
              <div className="relative bg-surface rounded-lg p-8 border border-primary/10 hover:border-primary/30 hover:shadow-card">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-lg bg-primary text-bg font-bold text-xl flex items-center justify-center shadow-md">
                  {step.step}
                </div>
                
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 mx-auto">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3 text-text-light text-center">
                  {step.title}
                </h3>
                <p className="text-text-dark text-center leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
