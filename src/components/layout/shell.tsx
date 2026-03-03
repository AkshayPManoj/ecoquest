"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Leaf, 
  LayoutDashboard, 
  Trophy, 
  Zap, 
  MessageSquare, 
  ShoppingBag,
  Award,
  Flame,
  User,
  Ghost,
  Sparkles,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Feed", href: "/feed", icon: Sparkles },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Daily Missions", href: "/challenges", icon: Zap },
  { name: "Eco Advisor", href: "/advisor", icon: MessageSquare },
  { name: "Eco Quiz", href: "/quiz", icon: Search },
  { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { name: "Confession Wall", href: "/confessions", icon: Ghost },
  { name: "Rewards Shop", href: "/rewards", icon: ShoppingBag },
  { name: "My Profile", href: "/profile", icon: User },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b px-4 py-6">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="font-headline text-xl font-bold tracking-tight group-data-[collapsible=icon]:hidden">
                EcoQuest
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="py-4">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.name}
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span className="group-data-[collapsible=icon]:hidden">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="border-t p-4 flex flex-col gap-4">
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href="/profile" className="flex items-center gap-3 px-2 py-2 group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent rounded-md transition-colors">
                  <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">Alex Smith</span>
                    <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Carbon Ninja</span>
                  </div>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
            <div className="px-2 text-[10px] text-muted-foreground group-data-[collapsible=icon]:hidden text-center opacity-70">
              @ Akshay P M
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-lg font-semibold sm:text-xl">
                {navItems.find(n => n.href === pathname)?.name || "Welcome"}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-full bg-orange-500/10 px-3 py-1 border border-orange-500/20">
                <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
                <span className="text-xs font-bold text-orange-600">12</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 border border-primary/20">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-primary">1,250 Pts</span>
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
