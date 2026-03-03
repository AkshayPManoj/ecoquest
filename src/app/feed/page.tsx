"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Leaf, 
  Plus, 
  Video, 
  MessageSquare,
  Sparkles,
  Users,
  Flame
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { cn } from "@/lib/utils";

const posts = [
  {
    id: 1,
    user: { name: "Emma Johnson", avatar: "https://picsum.photos/seed/user1/40/40", title: "Forest Guardian" },
    content: "Just finished my first morning cycle to campus! 🚴‍♀️ Saving CO2 one pedal at a time. #EcoQuest #CycleTribe",
    image: "https://picsum.photos/seed/cycle1/600/400",
    likes: 124,
    comments: 18,
    actionType: "Transport",
    tribe: "Cycle Tribe",
  },
  {
    id: 2,
    user: { name: "Liam Wilson", avatar: "https://picsum.photos/seed/user2/40/40", title: "Carbon Ninja" },
    isReel: true,
    content: "30-Second Zero Plastic Lunch Challenge! 🥗🍱 No single-use plastic in sight. Join our tribe!",
    image: "https://picsum.photos/seed/reel1/400/700",
    likes: 432,
    comments: 45,
    actionType: "Waste",
    tribe: "Zero Plastic Tribe",
  },
];

const tribes = [
  { name: "Cycle Tribe", count: "1.2k", color: "bg-blue-500" },
  { name: "Zero Plastic", count: "850", color: "bg-primary" },
  { name: "Vegan Squad", count: "420", color: "bg-orange-500" },
  { name: "Nature Lovers", count: "2.1k", color: "bg-secondary" },
];

export default function FeedPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Create Post */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4 flex gap-4 items-center">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://picsum.photos/seed/user/40/40" />
              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
            <div className="flex-1 flex gap-2">
               <Input placeholder="Share your eco-win today..." className="bg-background rounded-full border-primary/20" />
               <Button size="icon" className="rounded-full shrink-0"><Plus className="h-5 w-5" /></Button>
            </div>
          </CardContent>
          <CardFooter className="px-4 py-2 border-t flex justify-around text-muted-foreground">
             <Button variant="ghost" size="sm" className="gap-2"><Plus className="h-4 w-4 text-primary" /> Post</Button>
             <Button variant="ghost" size="sm" className="gap-2"><Video className="h-4 w-4 text-primary" /> Reel</Button>
             <Button variant="ghost" size="sm" className="gap-2"><MessageSquare className="h-4 w-4 text-primary" /> Confess</Button>
          </CardFooter>
        </Card>

        {/* Tribes Section */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            Discover Your Eco Tribe
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
             {tribes.map((tribe) => (
               <div key={tribe.name} className="flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer group">
                  <div className={cn("h-16 w-16 rounded-full flex items-center justify-center text-white font-bold group-hover:ring-4 group-hover:ring-primary/20 transition-all", tribe.color)}>
                     {tribe.name[0]}
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold truncate w-16">{tribe.name}</p>
                    <p className="text-[8px] text-muted-foreground">{tribe.count} members</p>
                  </div>
               </div>
             ))}
          </div>
        </div>

        {/* Trending Eco-Reels */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Trending Eco-Reels
            </h3>
            <Button variant="link" size="sm">Watch All</Button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="relative min-w-[120px] h-48 rounded-2xl overflow-hidden bg-muted group cursor-pointer">
                 <Image src={`https://picsum.photos/seed/reel${i}/200/400`} alt="Reel" fill className="object-cover group-hover:scale-110 transition-transform" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1">
                    <Video className="h-3 w-3 text-white" />
                    <span className="text-[10px] text-white font-bold truncate">Challenge {i}</span>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feed Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden border-none shadow-md bg-white">
              <CardHeader className="p-4 flex flex-row items-center gap-3">
                <Avatar>
                  <AvatarImage src={post.user.avatar} />
                  <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{post.user.name}</span>
                    <Badge variant="outline" className="text-[10px] px-1 py-0 h-4 border-primary text-primary">{post.user.title}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">2h ago</span>
                </div>
                <div className="ml-auto flex flex-col items-end gap-1">
                   <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[10px]">{post.actionType}</Badge>
                   {post.tribe && <span className="text-[8px] font-bold text-muted-foreground"># {post.tribe}</span>}
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <p className="px-4 pb-4 text-sm leading-relaxed">{post.content}</p>
                <div className={`relative ${post.isReel ? 'aspect-[4/5]' : 'aspect-video'} w-full overflow-hidden bg-muted`}>
                   <Image src={post.image} alt="Post content" fill className="object-cover" data-ai-hint="eco action post" />
                   {post.isReel && (
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-16 w-16 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm border border-white/20">
                           <Video className="h-8 w-8 text-white fill-white" />
                        </div>
                     </div>
                   )}
                </div>
              </CardContent>
              <CardFooter className="p-2 flex flex-col gap-2">
                <div className="flex items-center justify-around w-full">
                  <Button variant="ghost" size="sm" className="flex-1 gap-2 hover:text-red-500">
                    <Heart className="h-4 w-4" /> {post.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 gap-2 hover:text-primary">
                    <MessageCircle className="h-4 w-4" /> {post.comments}
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 gap-2">
                    <Share2 className="h-4 w-4" /> Share
                  </Button>
                </div>
                <div className="px-4 pb-2 w-full flex justify-between items-center">
                   <div className="flex gap-1 text-[10px] text-muted-foreground">
                      <Leaf className="h-3 w-3 text-primary" />
                      <span>Verified by AI Eco-Validator</span>
                   </div>
                   <div className="flex gap-1 text-[10px] text-orange-600 font-bold">
                      <Flame className="h-3 w-3" />
                      <span>{Math.floor(Math.random() * 50) + 5} Streak</span>
                   </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
