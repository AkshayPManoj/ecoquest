"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Ghost, Heart, MessageCircle, AlertCircle, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const confessions = [
  { id: 1, text: "I used to buy plastic water bottles every single day because I kept forgetting mine at home. This app finally made me stick to my reusable one!", likes: 42, time: "1h ago" },
  { id: 2, text: "Eco-confession: I sometimes leave the library lights on when I'm the last one leaving. I'm working on being the 'Last Person Light Checker' from now on.", likes: 18, time: "3h ago" },
  { id: 3, text: "I thought recycling was too much work until I saw my class leaderboard rank. Competitive spirit is actually saving the planet lol.", likes: 85, time: "5h ago" },
];

export default function ConfessionsPage() {
  const [input, setInput] = React.useState("");

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
            <Ghost className="h-6 w-6 text-muted-foreground" />
          </div>
          <h2 className="text-3xl font-bold">Eco Confession Wall</h2>
          <p className="text-muted-foreground mt-2">Share your struggles, bad habits, or green goals anonymously. No judgment, just growth.</p>
        </div>

        <Card className="border-dashed border-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Submit Anonymously
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea 
              placeholder="I confess that..." 
              className="min-h-[100px] bg-muted/30 border-none resize-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </CardContent>
          <CardFooter className="justify-between border-t p-4 bg-muted/10">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
               <AlertCircle className="h-4 w-4" />
               Your identity remains hidden.
            </div>
            <Button size="sm" onClick={() => setInput("")}>Post Secretly</Button>
          </CardFooter>
        </Card>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Recent Confessions</h3>
          {confessions.map((c) => (
            <Card key={c.id} className="bg-card/50 backdrop-blur-sm border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <p className="text-sm leading-relaxed italic">"{c.text}"</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground hover:text-red-500">
                      <Heart className="h-4 w-4" /> {c.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground">
                      <MessageCircle className="h-4 w-4" /> Respond
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center py-8">
           <Badge variant="outline" className="text-muted-foreground">End of the wall. Keep it green!</Badge>
        </div>
      </div>
    </AppShell>
  );
}
