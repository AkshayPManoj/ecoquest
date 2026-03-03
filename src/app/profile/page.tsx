"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Award, 
  ShieldCheck, 
  Flame, 
  Trophy, 
  Camera, 
  Settings, 
  Star,
  Users,
  Grid,
  Heart
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

const badges = [
  { id: 1, name: "Plastic Slayer", icon: ShieldCheck, color: "text-blue-500", rarity: "Legendary" },
  { id: 2, name: "7-Day Streak", icon: Flame, color: "text-orange-500", rarity: "Rare" },
  { id: 3, name: "Bottle Master", icon: Award, color: "text-primary", rarity: "Common" },
  { id: 4, name: "Tree Planter", icon: Star, color: "text-yellow-500", rarity: "Epic" },
];

const collectibles = [
  { id: 1, name: "Golden Oak", image: "https://picsum.photos/seed/collect1/200/200" },
  { id: 2, name: "Platinum Leaf", image: "https://picsum.photos/seed/collect2/200/200" },
  { id: 3, name: "Earth Guardian Staff", image: "https://picsum.photos/seed/collect3/200/200" },
];

export default function ProfilePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Profile Header */}
        <div className="relative overflow-hidden rounded-3xl bg-primary/10 p-8 border border-primary/20">
          <div className="absolute top-0 right-0 p-4">
            <Button variant="ghost" size="icon"><Settings className="h-5 w-5" /></Button>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="relative">
              <div className="h-32 w-32 rounded-full border-4 border-primary p-1 bg-background">
                <Avatar className="h-full w-full">
                  <AvatarImage src="https://picsum.photos/seed/user/128/128" />
                  <AvatarFallback>AS</AvatarFallback>
                </Avatar>
              </div>
              <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="text-center md:text-left space-y-2">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <h2 className="text-3xl font-bold">Alex Smith</h2>
                <Badge className="bg-primary text-white font-bold px-3 py-1">Level 14</Badge>
                <Badge variant="outline" className="border-primary text-primary font-bold">Carbon Ninja</Badge>
              </div>
              <p className="text-muted-foreground italic">"I'm on a mission to reduce my plastic footprint, one bottle at a time! 🌍"</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-4">
                <div className="text-center">
                  <div className="text-xl font-bold">1,250</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">EcoPoints</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">12</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">Streak 🔥</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">24.5kg</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">CO2 Saved</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">842</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">Followers</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="identity" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="identity" className="gap-2"><Award className="h-4 w-4" /> Identity</TabsTrigger>
            <TabsTrigger value="collectibles" className="gap-2"><Trophy className="h-4 w-4" /> Collectibles</TabsTrigger>
            <TabsTrigger value="friends" className="gap-2"><Users className="h-4 w-4" /> Eco Teams</TabsTrigger>
          </TabsList>

          <TabsContent value="identity" className="mt-6 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Unlocked Badges</CardTitle>
                  <CardDescription>Wear them with pride!</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  {badges.map((badge) => (
                    <div key={badge.id} className="flex flex-col items-center p-4 rounded-xl bg-muted/50 border hover:border-primary transition-colors cursor-pointer group">
                      <badge.icon className={`h-10 w-10 mb-2 ${badge.color} group-hover:scale-110 transition-transform`} />
                      <span className="text-sm font-bold text-center">{badge.name}</span>
                      <span className="text-[10px] uppercase text-muted-foreground mt-1">{badge.rarity}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Eco Titles</CardTitle>
                  <CardDescription>Your reputation in the green world.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <span className="font-bold">Plastic Slayer</span>
                    <Badge>Equipped</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted border opacity-60">
                    <span className="font-bold">Forest Guardian</span>
                    <span className="text-xs font-medium">Lvl 20 needed</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted border opacity-60">
                    <span className="font-bold">Zero Waste Hero</span>
                    <span className="text-xs font-medium">100 recycling actions</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="collectibles" className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {collectibles.map((item) => (
                <Card key={item.id} className="overflow-hidden group">
                  <div className="relative aspect-square">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform" 
                      data-ai-hint="eco collectible"
                    />
                  </div>
                  <CardFooter className="p-4 justify-between">
                    <span className="font-bold">{item.name}</span>
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="friends" className="mt-6">
             <Card>
                <CardContent className="p-12 text-center text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Join an Eco Team or challenge friends in Battle Mode!</p>
                  <Button className="mt-4" variant="outline">Browse Teams</Button>
                </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
