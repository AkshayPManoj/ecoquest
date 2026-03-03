"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, 
  Award,
  TrendingUp,
  Calendar,
  TreePine,
  Wind
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Cell
} from "recharts";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent, 
  type ChartConfig 
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const weeklyImpactData = [
  { day: "Mon", points: 150 },
  { day: "Tue", points: 230 },
  { day: "Wed", points: 180 },
  { day: "Thu", points: 300 },
  { day: "Fri", points: 210 },
  { day: "Sat", points: 450 },
  { day: "Sun", points: 320 },
];

const categoryData = [
  { name: "Waste", value: 400, color: "hsl(var(--chart-1))" },
  { name: "Water", value: 300, color: "hsl(var(--chart-2))" },
  { name: "Energy", value: 300, color: "hsl(var(--chart-3))" },
  { name: "Travel", value: 200, color: "hsl(var(--chart-4))" },
];

const weeklyChartConfig = {
  points: {
    label: "Points",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const categoryChartConfig = {
  value: {
    label: "Impact",
  },
  Waste: { label: "Waste", color: "hsl(var(--chart-1))" },
  Water: { label: "Water", color: "hsl(var(--chart-2))" },
  Energy: { label: "Energy", color: "hsl(var(--chart-3))" },
  Travel: { label: "Travel", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig;

export default function DashboardPage() {
  const [level, setLevel] = React.useState(14);
  const ecoScore = 1250;
  const streak = 12;
  const co2Saved = 24.5;

  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="overflow-hidden border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eco Behavior Streak</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{streak} Days</div>
            <p className="text-xs text-muted-foreground">Habit psychology at work!</p>
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-none shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbon Impact</CardTitle>
            <Wind className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{co2Saved} kg CO₂</div>
            <p className="text-xs text-muted-foreground">Measurable sustainability.</p>
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-none shadow-sm bg-white">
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
        <Card className="overflow-hidden border-none shadow-sm bg-white">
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
        <Card className="md:col-span-2 flex flex-col border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle>EcoScore Performance</CardTitle>
            <CardDescription>AI-verified sustainability impact trends.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 pb-0">
            <ChartContainer config={weeklyChartConfig} className="h-[250px] w-full">
              <BarChart data={weeklyImpactData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar 
                  dataKey="points" 
                  fill="var(--color-points)" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="flex flex-col border-none shadow-sm bg-secondary/5 overflow-hidden">
          <CardHeader className="text-center">
            <CardTitle className="text-lg flex items-center justify-center gap-2">
              <TreePine className="h-5 w-5 text-primary" />
              Virtual Tree Avatar
            </CardTitle>
            <CardDescription>Your tree grows as you save the planet.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center relative">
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
               <p className="font-bold text-primary">Oak Tree Status: Healthy</p>
               <p className="text-xs text-muted-foreground mt-1">Growth: 65%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
         <Card className="flex flex-col border-none shadow-sm bg-white">
          <CardHeader>
            <CardTitle>Behavior Analysis</CardTitle>
            <CardDescription>AI identified impact areas.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
             <ChartContainer config={categoryChartConfig} className="h-[200px] w-full">
              <BarChart layout="vertical" data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={80} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-primary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">AI Predicted Tip</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                   <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                   <p className="font-medium text-foreground italic">
                     "You've been walking a lot! Switching to a reusable coffee cup this week could earn you an extra 200 bonus points and save another 2kg of CO₂."
                   </p>
                   <p className="text-xs text-muted-foreground mt-4">Based on your recent transport patterns.</p>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}