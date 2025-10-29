import { AppShell } from '@/components/AppShell';
import { TipJar } from '@/components/TipJar';

export default async function TipPage({ 
  params 
}: { 
  params: Promise<{ streamerId: string }> 
}) {
  const { streamerId } = await params;
  
  return (
    <AppShell variant="minimal">
      <TipJar streamerId={streamerId} />
    </AppShell>
  );
}
