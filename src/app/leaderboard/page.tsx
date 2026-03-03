"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Star, School, Users, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const studentData = [
  { rank: 1, name: "Emma Johnson", points: 4250, level: 24, avatar: "https://picsum.photos/seed/p1/40/40" },
  { rank: 2, name: "Liam Wilson", points: 3980, level: 22, avatar: "https://picsum.photos/seed/p2/40/40" },
  { rank: 3, name: "Sophia Chen", points: 3720, level: 21, avatar: "https://picsum.photos/seed/p3/40/40" },
  { rank: 4, name: "Noah Garcia", points: 3450, level: 19, avatar: "https://picsum.photos/seed/p4/40/40" },
  { rank: 5, name: "Olivia Brown", points: 3120, level: 18, avatar: "https://picsum.photos/seed/p5/40/40" },
  { rank: 6, name: "Alex Smith", points: 1250, level: 14, avatar: "https://picsum.photos/seed/user/40/40", isUser: true },
];

const classData = [
  { rank: 1, name: "10th Grade - Section A", points: 45000, level: 45, icon: Users },
  { rank: 2, name: "12th Grade - Science", points: 42000, level: 42, icon: Users },
  { rank: 3, name: "9th Grade - Arts", points: 38000, level: 38, icon: Users },
];

const schoolData = [
  { rank: 1, name: "Greenwood High", points: 150000, level: 85, icon: School },
  { rank: 2, name: "Summit International", points: 120000, level: 78, icon: School },
  { rank: 3, name: "St. Peters Academy", points: 115000, level: 75, icon: School },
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

        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger value="students" className="gap-2">
              <Star className="h-4 w-4" /> Individual
            </TabsTrigger>
            <TabsTrigger value="classes" className="gap-2">
              <Users className="h-4 w-4" /> Classes
            </TabsTrigger>
            <TabsTrigger value="schools" className="gap-2">
              <Globe className="h-4 w-4" /> Schools
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="students" className="mt-6 space-y-4">
            {studentData.map((student) => (
              <LeaderboardItem 
                key={student.rank} 
                rank={student.rank} 
                name={student.name} 
                points={student.points} 
                level={student.level} 
                avatar={student.avatar} 
                isUser={student.isUser} 
              />
            ))}
          </TabsContent>

          <TabsContent value="classes" className="mt-6 space-y-4">
            {classData.map((cls) => (
              <LeaderboardItem 
                key={cls.rank} 
                rank={cls.rank} 
                name={cls.name} 
                points={cls.points} 
                level={cls.level} 
                icon={cls.icon} 
              />
            ))}
          </TabsContent>

          <TabsContent value="schools" className="mt-6 space-y-4">
            {schoolData.map((sch) => (
              <LeaderboardItem 
                key={sch.rank} 
                rank={sch.rank} 
                name={sch.name} 
                points={sch.points} 
                level={sch.level} 
                icon={sch.icon} 
              />
            ))}
          </TabsContent>
        </Tabs>

        <Card className="bg-primary/5 border-dashed border-primary/20">
          <CardContent className="p-6 text-center text-muted-foreground text-sm">
            Top 1% of students this week are eligible for the monthly <strong>Golden Leaf</strong> award!
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function LeaderboardItem({ rank, name, points, level, avatar, isUser, icon: Icon }: any) {
  return (
    <Card 
      className={cn(
        "overflow-hidden transition-all duration-300 hover:scale-[1.01] border-none shadow-sm",
        isUser ? "ring-2 ring-primary bg-primary/5" : "bg-white"
      )}
    >
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 text-center font-bold text-muted-foreground">
            {rank === 1 ? (
              <Medal className="h-6 w-6 text-yellow-500 mx-auto" />
            ) : rank === 2 ? (
              <Medal className="h-6 w-6 text-slate-400 mx-auto" />
            ) : rank === 3 ? (
              <Medal className="h-6 w-6 text-amber-700 mx-auto" />
            ) : (
              <span>{rank}</span>
            )}
          </div>
          {avatar ? (
            <Avatar className="h-10 w-10 border">
              <AvatarImage src={avatar} />
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
          ) : Icon ? (
            <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center">
              <Icon className="h-5 w-5 text-primary" />
            </div>
          ) : null}
          <div className="flex flex-col">
            <span className="font-semibold text-foreground">
              {name} {isUser && "(You)"}
            </span>
            <span className="text-xs text-muted-foreground">Lvl {level} Eco Force</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 text-primary fill-primary" />
          <span className="font-bold text-primary">{points.toLocaleString()} pts</span>
        </div>
      </CardContent>
    </Card>
  );
}
