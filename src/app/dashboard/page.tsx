"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, 
  Award,
  TrendingUp,
  Calendar,
  TreePine,
  Wind,
  Zap,
  Droplets,
  Bike,
  Utensils,
  Trash2,
  Sparkles,
  ArrowRight,
  Globe,
  Target
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";

const chartConfig = {
  score: {
    label: "Score",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const [level] = React.useState(14);
  const streak = 12;
  const co2Saved = 24.5;

  const identityScores = [
    { label: "Transport", score: 85, icon: Bike, color: "text-blue-500" },
    { label: "Food", score: 60, icon: Utensils, color: "text-orange-500" },
    { label: "Plastic", score: 90, icon: Trash2, color: "text-primary" },
    { label: "Energy", score: 70, icon: Zap, color: "text-yellow-500" },
    { label: "Water", score: 55, icon: Droplets, color: "text-cyan-500" },
  ];

  const chartData = identityScores.map(item => ({
    category: item.label,
    score: item.score,
  }));

  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eco Behavior Streak</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{streak} Days</div>
            <p className="text-xs text-muted-foreground">Habit psychology at work!</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbon Impact</CardTitle>
            <Wind className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{co2Saved} kg CO₂</div>
            <p className="text-xs text-muted-foreground">Equivalent to 1.3 trees 🌳</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eco Level</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Lvl {level}</div>
            <Progress value={65} className="mt-2 h-2" />
            <p className="mt-2 text-xs text-muted-foreground">350 pts to Level 15</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8 Badges</div>
            <div className="flex gap-1 mt-2">
               <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-1 text-[10px]">Bottle Master</Badge>
               <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-1 text-[10px]">Cyclist</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {/* Eco Identity Profile with Radar Chart */}
        <Card className="md:col-span-2 border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Eco Identity Profile
            </CardTitle>
            <CardDescription>Visualizing your sustainability footprint.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
              <RadarChart data={chartData}>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <PolarAngleAxis dataKey="category" />
                <PolarGrid />
                <Radar
                  dataKey="score"
                  fill="var(--color-score)"
                  fillOpacity={0.6}
                  dot={{
                    r: 4,
                    fillOpacity: 1,
                  }}
                />
              </RadarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className="border-t bg-muted/5 p-4 flex justify-between items-center">
             <p className="text-xs text-muted-foreground italic">Your lifestyle is 72% sustainable.</p>
             <Button variant="ghost" size="sm" className="text-primary gap-1">Improve Scores <ArrowRight className="h-3 w-3" /></Button>
          </CardFooter>
        </Card>

        {/* Tree Avatar Visualization */}
        <Card className="flex flex-col border-none shadow-sm bg-secondary/5 overflow-hidden">
          <CardHeader className="text-center">
            <CardTitle className="text-lg flex items-center justify-center gap-2">
              <TreePine className="h-5 w-5 text-primary" />
              Tree Avatar
            </CardTitle>
            <CardDescription>Grows with your EcoScore</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center relative min-h-[250px]">
            <div className="relative w-48 h-48 flex items-center justify-center">
               <div className={cn(
                 "absolute bottom-0 w-32 bg-primary rounded-t-full transition-all duration-1000",
                 level > 20 ? "h-40 opacity-100" : level > 10 ? "h-24 opacity-80" : "h-12 opacity-60"
               )} />
               <TreePine className={cn(
                 "h-32 w-32 text-white relative z-10 transition-transform duration-1000",
                 level > 20 ? "scale-125" : level > 10 ? "scale-100" : "scale-75"
               )} />
            </div>
            <div className="mt-4 text-center">
               <p className="font-bold text-primary">Status: Healthy Oak</p>
               <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Globe className="h-3 w-3" />
                  <span>Future Prediction: <strong>Green City</strong></span>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-sm bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Leaf className="h-5 w-5 text-primary" />
              AI Roadmap Nudge
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                   <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                   <p className="font-medium text-foreground italic">
                     "You're in Week 2 of your Green Roadmap! Carrying your bottle today will complete your streak and unlock the 'Plastic Slayer' badge."
                   </p>
                   <Button variant="link" className="p-0 h-auto mt-2 text-primary text-xs">View My Roadmap</Button>
                </div>
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Real-World Impact</CardTitle>
            <CardDescription>Connecting digital points to physical change.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-sm font-medium">Real Trees Planted</span>
                <Badge variant="secondary" className="font-bold">2 Trees</Badge>
             </div>
             <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <span className="text-sm font-medium">Plastic Bottles Avoided</span>
                <Badge variant="secondary" className="font-bold">142</Badge>
             </div>
             <div className="text-center pt-2">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Next real tree at 1500 pts</p>
                <Progress value={83} className="h-1 mt-1" />
             </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}