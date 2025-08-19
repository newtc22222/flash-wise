"use client";

import { useState } from "react";
import Link from "next/link";
import { PlusCircle, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import { decks as initialDecks } from "@/lib/data";
import type { Deck } from "@/lib/types";

export default function Home() {
  const [decks, setDecks] = useState<Deck[]>(initialDecks);
  const [newDeckName, setNewDeckName] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleCreateDeck = () => {
    if (newDeckName.trim()) {
      const newDeck: Deck = {
        id: `deck-${Date.now()}`,
        name: newDeckName.trim(),
        cards: [],
      };
      setDecks((prevDecks) => [newDeck, ...prevDecks]);
      setNewDeckName("");
      setIsDialogOpen(false);
      toast({
        title: "Success!",
        description: `Deck "${newDeck.name}" has been created.`,
        variant: "default",
      });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Logo />
          <span className="text-xl font-headline">FlashWise</span>
        </Link>
        <div className="ml-auto">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create New Deck
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Deck</DialogTitle>
                <DialogDescription>
                  Give your new deck a name to get started.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={newDeckName}
                    onChange={(e) => setNewDeckName(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g. JavaScript Fundamentals"
                    autoFocus
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateDeck} type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Create Deck</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Your Decks</h1>
          <p className="text-muted-foreground">
            Select a deck to start studying or manage its cards.
          </p>
        </div>
        {decks.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {decks.map((deck) => (
              <Card key={deck.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="font-headline">{deck.name}</CardTitle>
                  <CardDescription>
                    {deck.cards.length} card{deck.cards.length !== 1 ? "s" : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow"></CardContent>
                <CardFooter className="flex justify-between">
                  <Button asChild variant="ghost" className="text-muted-foreground">
                    <Link href={`/decks/${deck.id}`}>Manage</Link>
                  </Button>
                  <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href={`/decks/${deck.id}/study`}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      Study Now
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-20 text-center">
            <h2 className="text-2xl font-semibold tracking-tight font-headline">No decks yet!</h2>
            <p className="text-muted-foreground mt-2 mb-6">
              Create your first deck to start your learning journey.
            </p>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Your First Deck
              </Button>
            </DialogTrigger>
          </div>
        )}
      </main>
    </div>
  );
}
