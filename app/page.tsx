import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { AppShell } from '@/components/AppShell';

export default function Home() {
  return (
    <AppShell>
      <Hero />
      <Features />
      <HowItWorks />
    </AppShell>
  );
}
