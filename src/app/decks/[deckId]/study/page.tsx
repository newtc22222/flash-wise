"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter, notFound } from 'next/navigation';
import Link from 'next/link';
import { decks as initialDecks } from '@/lib/data';
import type { Deck, Card } from '@/lib/types';
import { StudyCard } from '@/components/study-card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function StudyPage() {
  const router = useRouter();
  const params = useParams();
  const { deckId } = params;

  const [deck, setDeck] = useState<Deck | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const foundDeck = initialDecks.find((d) => d.id === deckId);
    if (foundDeck) {
      setDeck(foundDeck);
    }
  }, [deckId]);

  const goToNextCard = () => {
    if (deck && currentCardIndex < deck.cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const goToPreviousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };
  
  if (!isMounted) return <div className="flex h-screen w-full items-center justify-center bg-background"><p>Loading study session...</p></div>;
  if (!deck) {
    notFound();
  }

  const currentCard = deck.cards[currentCardIndex];
  const progressValue = deck.cards.length > 0 ? ((currentCardIndex + 1) / deck.cards.length) * 100 : 0;

  return (
    <div className="flex h-screen w-full flex-col bg-muted/40">
      <header className="flex h-16 items-center justify-between border-b bg-background px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Link href={`/decks/${deck.id}`} className="font-semibold font-headline">
            {deck.name}
          </Link>
        </div>
        <div className="flex-1 px-8">
            <Progress value={progressValue} />
        </div>
        <Button variant="ghost" size="icon" asChild>
            <Link href={`/decks/${deck.id}`}>
                <X className="h-6 w-6" />
                <span className="sr-only">End Session</span>
            </Link>
        </Button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 gap-8">
        {deck.cards.length > 0 && currentCard ? (
          <>
            <div className="w-full max-w-2xl aspect-[3/2]">
                <StudyCard key={currentCard.id} front={currentCard.front} back={currentCard.back} />
            </div>
            <div className="flex items-center justify-center gap-4">
              <Button variant="outline" onClick={goToPreviousCard} disabled={currentCardIndex === 0}>
                <ChevronLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              <div className="text-sm font-medium text-muted-foreground">
                {currentCardIndex + 1} / {deck.cards.length}
              </div>
              <Button variant="outline" onClick={goToNextCard} disabled={currentCardIndex === deck.cards.length - 1}>
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold">This deck has no cards!</h2>
            <p className="text-muted-foreground mt-2">
              Add some cards to start studying.
            </p>
            <Button asChild className="mt-4">
              <Link href={`/decks/${deck.id}`}>Go back to deck</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
