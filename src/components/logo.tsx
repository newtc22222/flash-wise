import { BrainCircuit } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo(props: LucideProps) {
  return (
    <BrainCircuit {...props} className={cn("h-8 w-8 text-primary", props.className)} />
  );
}
