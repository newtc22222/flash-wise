"use client";

import { useState, useEffect, useMemo } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Plus, BookOpen, Trash2, MoreVertical, Pencil } from 'lucide-react';
import { decks as initialDecks } from '@/lib/data';
import type { Deck, Card as CardType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ProgressChart } from '@/components/progress-chart';
import { Badge } from '@/components/ui/badge';

const cardStatusColors = {
  new: 'default',
  learning: 'secondary',
  mastered: 'outline',
} as const;

export default function DeckPage() {
  const router = useRouter();
  const params = useParams();
  const { deckId } = params;
  const { toast } = useToast();

  const [deck, setDeck] = useState<Deck | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  const [isAddCardOpen, setIsAddCardOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<CardType | null>(null);
  const [cardFront, setCardFront] = useState('');
  const [cardBack, setCardBack] = useState('');

  useEffect(() => {
    setIsMounted(true);
    const foundDeck = initialDecks.find((d) => d.id === deckId);
    if (foundDeck) {
      setDeck(foundDeck);
    }
  }, [deckId]);

  const openAddCardDialog = (card: CardType | null = null) => {
    if (card) {
      setEditingCard(card);
      setCardFront(card.front);
      setCardBack(card.back);
    } else {
      setEditingCard(null);
      setCardFront('');
      setCardBack('');
    }
    setIsAddCardOpen(true);
  };

  const handleSaveCard = () => {
    if (!deck || !cardFront.trim() || !cardBack.trim()) return;

    if (editingCard) {
      // Edit existing card
      const updatedCards = deck.cards.map(c => 
        c.id === editingCard.id ? { ...c, front: cardFront, back: cardBack } : c
      );
      setDeck({ ...deck, cards: updatedCards });
      toast({ title: "Card updated!" });
    } else {
      // Add new card
      const newCard: CardType = {
        id: `card-${deck.id}-${Date.now()}`,
        front: cardFront,
        back: cardBack,
        status: 'new',
      };
      setDeck({ ...deck, cards: [newCard, ...deck.cards] });
      toast({ title: "Card added!", description: "A new card has been added to your deck." });
    }
    setIsAddCardOpen(false);
  };
  
  const handleDeleteCard = (cardId: string) => {
    if (!deck) return;
    const updatedCards = deck.cards.filter(c => c.id !== cardId);
    setDeck({ ...deck, cards: updatedCards });
    toast({ title: "Card deleted.", variant: 'destructive' });
  };
  
  const progressData = useMemo(() => {
    if (!deck) return [];
    const counts = deck.cards.reduce((acc, card) => {
      acc[card.status] = (acc[card.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return [
      { name: 'New', value: counts.new || 0, fill: 'hsl(var(--primary))' },
      { name: 'Learning', value: counts.learning || 0, fill: 'hsl(var(--secondary))' },
      { name: 'Mastered', value: counts.mastered || 0, fill: 'hsl(var(--accent))' },
    ].filter(item => item.value > 0);
  }, [deck]);

  if (!isMounted) return null; // Or a loading spinner
  if (!deck) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => router.push('/')}>
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Back to Decks</span>
        </Button>
        <h1 className="text-lg font-semibold md:text-xl font-headline">{deck.name}</h1>
        <div className="ml-auto flex items-center gap-2">
           <Button onClick={() => openAddCardDialog()} className="hidden sm:flex">
            <Plus className="mr-2 h-4 w-4" /> Add Card
          </Button>
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href={`/decks/${deck.id}/study`}>
              <BookOpen className="mr-2 h-4 w-4" /> Study
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 font-headline">Cards</h2>
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Front</TableHead>
                        <TableHead className="hidden md:table-cell">Back</TableHead>
                        <TableHead className="hidden sm:table-cell">Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {deck.cards.length > 0 ? (
                        deck.cards.map((card) => (
                        <TableRow key={card.id}>
                            <TableCell className="font-medium">{card.front}</TableCell>
                            <TableCell className="hidden md:table-cell text-muted-foreground">{card.back}</TableCell>
                            <TableCell className="hidden sm:table-cell">
                                <Badge variant={cardStatusColors[card.status]} className="capitalize">{card.status}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => openAddCardDialog(card)}>
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Edit
                                    </DropdownMenuItem>
                                    <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                            <Trash2 className="mr-2 h-4 w-4 text-destructive" />
                                            <span className="text-destructive">Delete</span>
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete this card from the deck.
                                        </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteCard(card.id)} className="bg-destructive hover:bg-destructive/90">
                                            Delete
                                        </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                    </AlertDialog>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                                No cards yet. Add one to get started!
                            </TableCell>
                        </TableRow>
                    )}
                    </TableBody>
                </Table>
            </div>
             <Button onClick={() => openAddCardDialog()} className="flex sm:hidden w-full mt-4">
                <Plus className="mr-2 h-4 w-4" /> Add Card
            </Button>
        </div>
        <aside className="md:col-span-1 flex flex-col gap-8">
            <div>
                <h2 className="text-2xl font-bold mb-4 font-headline">Progress</h2>
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                    {progressData.length > 0 ? (
                        <ProgressChart data={progressData} />
                    ) : (
                        <div className="text-center text-muted-foreground py-8">
                            Study the deck to see your progress here.
                        </div>
                    )}
                </div>
            </div>
        </aside>
      </main>

      <Dialog open={isAddCardOpen} onOpenChange={setIsAddCardOpen}>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{editingCard ? 'Edit Card' : 'Add New Card'}</DialogTitle>
                <DialogDescription>
                  Enter the content for the front and back of your card.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="front" className="text-right">
                    Front
                  </Label>
                  <Textarea
                    id="front"
                    value={cardFront}
                    onChange={(e) => setCardFront(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g. What is the capital of France?"
                  />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="back" className="text-right">
                    Back
                  </Label>
                  <Textarea
                    id="back"
                    value={cardBack}
                    onChange={(e) => setCardBack(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g. Paris"
                  />
                </div>
              </div>
              <DialogFooter>
                 <Button variant="ghost" onClick={() => setIsAddCardOpen(false)}>Cancel</Button>
                <Button onClick={handleSaveCard} type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Save Card</Button>
              </DialogFooter>
            </DialogContent>
      </Dialog>
    </div>
  );
}
