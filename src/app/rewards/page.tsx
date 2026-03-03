
"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Ticket, Gift, Award, Info } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const rewards = [
  {
    id: 1,
    title: "Eco-Friendly Tote Bag",
    description: "Durable organic cotton tote with custom EcoQuest design.",
    cost: 1500,
    type: "Physical Product",
    image: PlaceHolderImages.find(img => img.id === 'reward-tote')?.imageUrl || "https://picsum.photos/seed/tote/400/300",
  },
  {
    id: 2,
    title: "$10 Coffee Card",
    description: "Valid at campus coffee shops. Go reusable for extra points!",
    cost: 1000,
    type: "Gift Card",
    image: PlaceHolderImages.find(img => img.id === 'reward-giftcard')?.imageUrl || "https://picsum.photos/seed/gift/400/300",
  },
  {
    id: 3,
    title: "Stainless Water Bottle",
    description: "Double-walled insulation to keep your drinks cold all day.",
    cost: 2500,
    type: "Physical Product",
    image: PlaceHolderImages.find(img => img.id === 'reward-bottle')?.imageUrl || "https://picsum.photos/seed/bottle/400/300",
  },
  {
    id: 4,
    title: "Digital 'Earth Keeper' Badge",
    description: "Exclusive profile badge and Discord rank for top performers.",
    cost: 500,
    type: "Digital Reward",
    image: "https://picsum.photos/seed/badge/400/300",
  },
];

export default function RewardsPage() {
  const { toast } = useToast();
  const userPoints = 1250;

  const handleRedeem = (title: string, cost: number) => {
    if (userPoints < cost) {
      toast({
        title: "Insufficient Points",
        description: "Complete more challenges to earn points for this reward!",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Reward Redeemed! 🎁",
      description: `You've successfully claimed: ${title}. Check your email for details.`,
    });
  };

  return (
    <AppShell>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Reward Shop</h2>
          <p className="text-muted-foreground">Trade your hard-earned points for exclusive eco-goodies.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 border border-primary/20">
          <Ticket className="h-5 w-5 text-primary" />
          <span className="font-bold text-primary">{userPoints} pts available</span>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => (
          <Card key={reward.id} className="group overflow-hidden flex flex-col h-full border-none shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-48 w-full overflow-hidden bg-muted">
              <Image 
                src={reward.image} 
                alt={reward.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="reward image"
              />
              <div className="absolute top-3 right-3">
                <Badge className="bg-background/90 text-foreground hover:bg-background/90 backdrop-blur-sm">
                  {reward.type}
                </Badge>
              </div>
            </div>
            <CardHeader className="flex-1">
              <CardTitle className="text-lg">{reward.title}</CardTitle>
              <CardDescription>{reward.description}</CardDescription>
            </CardHeader>
            <CardFooter className="pt-0 flex flex-col gap-4 items-stretch">
              <div className="flex items-center justify-between font-bold">
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Cost</span>
                <span className="text-primary text-xl">{reward.cost} pts</span>
              </div>
              <Button 
                onClick={() => handleRedeem(reward.title, reward.cost)}
                className="w-full"
                variant={userPoints >= reward.cost ? "default" : "outline"}
              >
                {userPoints >= reward.cost ? (
                  <>
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Redeem Now
                  </>
                ) : (
                  "Not enough points"
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-xl bg-secondary/20 p-6 flex flex-col md:flex-row items-center gap-6 border border-secondary/30">
        <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
          <Info className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold">How redemption works</h3>
          <p className="text-muted-foreground text-sm">
            Digital rewards are sent immediately to your student email. Physical products can be collected from the sustainability office (Building C, Room 102) every Tuesday between 2-4 PM.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
