"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, 
  Award,
  TrendingUp,
  Calendar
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
  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="overflow-hidden border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 Days</div>
            <p className="text-xs text-muted-foreground">Keep it up, hero!</p>
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-l-4 border-l-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total CO2 Saved</CardTitle>
            <Leaf className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.5 kg</div>
            <p className="text-xs text-muted-foreground">+2.5kg since last week</p>
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eco Level</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Lvl 14</div>
            <Progress value={65} className="mt-2" />
            <p className="mt-2 text-xs text-muted-foreground">350 pts to Level 15</p>
          </CardContent>
        </Card>
        <Card className="overflow-hidden border-l-4 border-l-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8 Badges</div>
            <p className="text-xs text-muted-foreground">Next: Water Saver</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Points Earned This Week</CardTitle>
            <CardDescription>Your eco-activity visualized day by day.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 pb-0">
            <ChartContainer config={weeklyChartConfig} className="h-[300px] w-full">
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

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Impact Categories</CardTitle>
            <CardDescription>Where you contribute the most.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
             <ChartContainer config={categoryChartConfig} className="h-[300px] w-full">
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
      </div>
    </AppShell>
  );
}
