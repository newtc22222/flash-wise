"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { CornerUpLeft } from 'lucide-react';

interface StudyCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
}

export function StudyCard({ front, back }: StudyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };
  
  // Reset flip state when card content changes
  useState(() => {
    setIsFlipped(false);
  });

  return (
    <div 
        className="group h-full w-full [perspective:1000px]"
        onClick={handleFlip}
    >
      <div
        className={cn(
            'relative h-full w-full rounded-xl shadow-lg transition-all duration-500 [transform-style:preserve-3d]',
            { '[transform:rotateY(180deg)]': isFlipped }
        )}
      >
        {/* Front of Card */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-card p-6 text-center text-card-foreground">
            <span className="text-2xl md:text-3xl font-semibold">{front}</span>
            <div className="absolute bottom-4 right-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
              <CornerUpLeft className="h-4 w-4" /> Click to flip
            </div>
          </div>
        </div>
        
        {/* Back of Card */}
        <div className="absolute inset-0 h-full w-full rounded-xl bg-card p-6 text-center text-card-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-2xl md:text-3xl font-semibold">{back}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
