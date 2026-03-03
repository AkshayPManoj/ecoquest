"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Ticket, Gift, Award, Info, Sparkles, ShoppingCart, Utensils, Zap } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const rewards = [
  {
    id: 1,
    title: "Zudio Shopping Voucher",
    description: "Get ₹500 off on your next fashion haul. Valid on all Zudio outlets.",
    cost: 5000,
    type: "Fashion Voucher",
    image: "https://picsum.photos/seed/zudio/600/400",
    hint: "fashion clothing",
  },
  {
    id: 2,
    title: "Zara 'Join Life' Coupon",
    description: "Exclusive discount for the sustainable Join Life collection at Zara.",
    cost: 4000,
    type: "Conscious Fashion",
    image: "https://picsum.photos/seed/zara/600/400",
    hint: "sustainable clothing",
  },
  {
    id: 3,
    title: "Amazon Gift Card",
    description: "₹500 Amazon Pay balance for anything you need on Amazon.in.",
    cost: 6000,
    type: "Digital Wallet",
    image: "https://picsum.photos/seed/amazon/600/400",
    hint: "online shopping",
  },
  {
    id: 4,
    title: "Swiggy Food Voucher",
    description: "Hungry? Get ₹200 off on your next order from Swiggy.",
    cost: 2500,
    type: "Food & Dining",
    image: "https://picsum.photos/seed/swiggy/600/400",
    hint: "food delivery",
  },
  {
    id: 5,
    title: "Zomato Discount Code",
    description: "Enjoy ₹200 discount on your favorite restaurants via Zomato.",
    cost: 2500,
    type: "Food & Dining",
    image: "https://picsum.photos/seed/zomato/600/400",
    hint: "restaurant food",
  },
  {
    id: 6,
    title: "H&M Conscious Voucher",
    description: "₹300 discount code for H&M's eco-friendly Conscious Choice line.",
    cost: 3000,
    type: "Eco-Friendly",
    image: "https://picsum.photos/seed/hm/600/400",
    hint: "eco clothing",
  },
  {
    id: 7,
    title: "Stainless Water Bottle",
    description: "Double-walled insulation to keep your drinks cold all day. Ditch plastic!",
    cost: 2500,
    type: "Physical Product",
    image: PlaceHolderImages.find(img => img.id === 'reward-bottle')?.imageUrl || "https://picsum.photos/seed/bottle/400/300",
    hint: "water bottle",
  },
  {
    id: 8,
    title: "Eco-Friendly Tote Bag",
    description: "Durable organic cotton tote with custom EcoQuest design.",
    cost: 1500,
    type: "Physical Product",
    image: PlaceHolderImages.find(img => img.id === 'reward-tote')?.imageUrl || "https://picsum.photos/seed/tote/400/300",
    hint: "tote bag",
  },
  {
    id: 9,
    title: "Campus Coffee Card",
    description: "Valid at campus coffee shops. Go reusable for extra points!",
    cost: 1000,
    type: "Gift Card",
    image: PlaceHolderImages.find(img => img.id === 'reward-giftcard')?.imageUrl || "https://picsum.photos/seed/gift/400/300",
    hint: "gift card",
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
          <p className="text-muted-foreground">Trade your hard-earned points for exclusive eco-goodies and brand vouchers.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 border border-primary/20 shadow-sm">
          <Ticket className="h-5 w-5 text-primary" />
          <span className="font-bold text-primary">{userPoints} pts available</span>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => (
          <Card key={reward.id} className="group overflow-hidden flex flex-col h-full border-none shadow-sm hover:shadow-md transition-all duration-300">
            <div className="relative h-48 w-full overflow-hidden bg-muted">
              <Image 
                src={reward.image} 
                alt={reward.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint={reward.hint || "reward image"}
              />
              <div className="absolute top-3 right-3">
                <Badge className="bg-background/90 text-foreground hover:bg-background/90 backdrop-blur-sm border-none shadow-sm">
                  {reward.type}
                </Badge>
              </div>
              {reward.id <= 5 && (
                <div className="absolute top-3 left-3">
                  <Badge className="bg-primary text-white border-none shadow-sm">
                    <Sparkles className="mr-1 h-3 w-3" /> Trending
                  </Badge>
                </div>
              )}
            </div>
            <CardHeader className="flex-1">
              <div className="flex items-center justify-between mb-1">
                 <CardTitle className="text-lg">{reward.title}</CardTitle>
                 {reward.type === "Food & Dining" ? (
                   <Utensils className="h-4 w-4 text-muted-foreground" />
                 ) : (
                   <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                 )}
              </div>
              <CardDescription className="line-clamp-2">{reward.description}</CardDescription>
            </CardHeader>
            <CardFooter className="pt-0 flex flex-col gap-4 items-stretch">
              <div className="flex items-center justify-between font-bold">
                <span className="text-sm text-muted-foreground uppercase tracking-widest text-[10px]">Cost</span>
                <span className="text-primary text-xl">{reward.cost.toLocaleString()} pts</span>
              </div>
              <Button 
                onClick={() => handleRedeem(reward.title, reward.cost)}
                className="w-full"
                variant={userPoints >= reward.cost ? "default" : "outline"}
                disabled={userPoints < reward.cost}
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

      <div className="mt-12 rounded-2xl bg-secondary/10 p-8 flex flex-col md:flex-row items-center gap-6 border border-secondary/20 shadow-sm">
        <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
          <Info className="h-8 w-8 text-primary" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold">How redemption works</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            <strong>Digital Vouchers (Amazon, Swiggy, Zomato, etc.):</strong> Codes are generated instantly and stored in your profile vault. You'll also receive an email confirmation. <br />
            <strong>Physical Products:</strong> Items like the Stainless Bottle can be collected from the <strong>EcoHub (Room 302)</strong> every Friday between 2:00 PM and 4:00 PM.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
