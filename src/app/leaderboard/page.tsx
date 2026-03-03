
"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const leaderboardData = [
  { rank: 1, name: "Emma Johnson", points: 4250, level: 24, avatar: "https://picsum.photos/seed/p1/40/40" },
  { rank: 2, name: "Liam Wilson", points: 3980, level: 22, avatar: "https://picsum.photos/seed/p2/40/40" },
  { rank: 3, name: "Sophia Chen", points: 3720, level: 21, avatar: "https://picsum.photos/seed/p3/40/40" },
  { rank: 4, name: "Noah Garcia", points: 3450, level: 19, avatar: "https://picsum.photos/seed/p4/40/40" },
  { rank: 5, name: "Olivia Brown", points: 3120, level: 18, avatar: "https://picsum.photos/seed/p5/40/40" },
  { rank: 6, name: "Alex Smith", points: 1250, level: 14, avatar: "https://picsum.photos/seed/user/40/40", isUser: true },
  { rank: 7, name: "James Davis", points: 1100, level: 12, avatar: "https://picsum.photos/seed/p7/40/40" },
];

export default function LeaderboardPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
            <Trophy className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Eco Champions</h2>
        </div>

        <div className="grid gap-4">
          {leaderboardData.map((student) => (
            <Card 
              key={student.rank} 
              className={cn(
                "overflow-hidden transition-all duration-300 hover:scale-[1.01]",
                student.isUser ? "border-primary ring-1 ring-primary/20 bg-primary/5" : ""
              )}
            >
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-8 text-center font-bold text-muted-foreground">
                    {student.rank === 1 ? (
                      <Medal className="h-6 w-6 text-yellow-500 mx-auto" />
                    ) : student.rank === 2 ? (
                      <Medal className="h-6 w-6 text-slate-400 mx-auto" />
                    ) : student.rank === 3 ? (
                      <Medal className="h-6 w-6 text-amber-700 mx-auto" />
                    ) : (
                      <span>{student.rank}</span>
                    )}
                  </div>
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={student.avatar} />
                    <AvatarFallback>{student.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-foreground">
                      {student.name} {student.isUser && "(You)"}
                    </span>
                    <span className="text-xs text-muted-foreground">Lvl {student.level} Eco Warrior</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-secondary fill-secondary" />
                  <span className="font-bold text-primary">{student.points.toLocaleString()} pts</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-muted/50 border-dashed">
          <CardContent className="p-6 text-center text-muted-foreground text-sm">
            Top 1% of students this week are eligible for the monthly <strong>Golden Leaf</strong> award!
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
