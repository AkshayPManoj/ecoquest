
"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Zap, Clock, Droplets, Trash2, Bike } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const challenges = [
  {
    id: 1,
    title: "Eco-Friendly Commute",
    description: "Walk, bike, or use public transport instead of driving to school today.",
    points: 150,
    category: "Transport",
    icon: Bike,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    id: 2,
    title: "10-Minute Shower",
    description: "Keep your shower time under 10 minutes to save water.",
    points: 100,
    category: "Water",
    icon: Droplets,
    color: "text-primary",
    bg: "bg-background",
  },
  {
    id: 3,
    title: "Zero Waste Lunch",
    description: "Pack your lunch in reusable containers and avoid single-use plastics.",
    points: 120,
    category: "Waste",
    icon: Trash2,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    id: 4,
    title: "Screen-Free Hour",
    description: "Spend an hour away from all electronic devices to save energy.",
    points: 80,
    category: "Energy",
    icon: Zap,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
  },
];

export default function ChallengesPage() {
  const { toast } = useToast();
  const [completed, setCompleted] = React.useState<number[]>([]);

  const handleComplete = (id: number, points: number) => {
    if (completed.includes(id)) return;
    setCompleted([...completed, id]);
    toast({
      title: "Challenge Completed! 🎉",
      description: `You've earned ${points} points! Keep saving the planet.`,
    });
  };

  return (
    <AppShell>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Today's Missions</h2>
          <p className="text-muted-foreground">Complete these challenges to earn points and level up.</p>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Resets in 14h 22m</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {challenges.map((challenge) => {
          const isCompleted = completed.includes(challenge.id);
          const Icon = challenge.icon;
          
          return (
            <Card key={challenge.id} className={cn(
              "group relative overflow-hidden transition-all duration-300 hover:shadow-md",
              isCompleted && "opacity-70 grayscale-[0.5]"
            )}>
              <div className={cn("absolute inset-y-0 left-0 w-2", isCompleted ? "bg-muted" : "bg-primary")} />
              <CardHeader className="flex flex-row items-start justify-between space-y-0">
                <div className="space-y-1">
                  <Badge variant="secondary" className="mb-2">
                    {challenge.category}
                  </Badge>
                  <CardTitle className="text-xl">{challenge.title}</CardTitle>
                </div>
                <div className={cn("rounded-full p-3", challenge.bg, challenge.color)}>
                  <Icon className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{challenge.description}</p>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t bg-muted/30 py-4">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-secondary font-bold" />
                  <span className="font-bold text-primary">{challenge.points} Points</span>
                </div>
                <Button 
                  onClick={() => handleComplete(challenge.id, challenge.points)}
                  disabled={isCompleted}
                  variant={isCompleted ? "outline" : "default"}
                  className={cn("transition-all", !isCompleted && "hover:scale-105")}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Completed
                    </>
                  ) : (
                    "Mark Done"
                  )}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
