"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { personalEcoAdvisor, type PersonalEcoAdvisorOutput } from "@/ai/flows/personal-eco-advisor-flow";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Leaf, 
  CheckCircle2, 
  Zap,
  ArrowRight,
  Target,
  Trophy
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AdvisorPage() {
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [advice, setAdvice] = React.useState<PersonalEcoAdvisorOutput | null>(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await personalEcoAdvisor({ lifestyleDescription: input });
      setAdvice(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">AI Eco Lifestyle Coach</h2>
          <p className="text-muted-foreground mt-2">
            Build your 4-week personalized roadmap to a 100% green lifestyle.
          </p>
        </div>

        {!advice ? (
          <Card className="border-2 border-dashed border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-lg">Tell me about your daily habits...</CardTitle>
              <CardDescription>
                Describe how you travel, what you eat, your plastic use, and how you save energy.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="I usually take the bus, I eat meat twice a week, I often buy bottled water but I'm trying to stop..."
                className="min-h-[150px] resize-none text-base"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </CardContent>
            <CardFooter className="justify-end">
              <Button 
                onClick={handleSubmit} 
                disabled={loading || !input.trim()}
                className="px-8 shadow-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Roadmap...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Build My Roadmap
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
               <Button variant="outline" onClick={() => setAdvice(null)}>Start Over</Button>
               <Badge className="bg-primary px-3 py-1">Identity Milestone: {advice.nextBigMilestone}</Badge>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-primary" />
                  Your Eco Transformation Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg italic text-foreground/80 leading-relaxed">
                  "{advice.summary}"
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                Your 4-Week Journey
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {advice.roadmap.map((step, i) => (
                  <Card key={i} className="relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                       <span className="text-6xl font-black italic">W{step.week}</span>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">Week {step.week}: {step.focus}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {step.tasks.map((task, j) => (
                        <div key={j} className="flex gap-2 text-sm items-start">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </div>
                      ))}
                    </CardContent>
                    <CardFooter className="bg-muted/30 p-4 flex justify-between items-center">
                       <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Impact</span>
                       <Badge variant="outline" className="text-[10px]">{step.impact}</Badge>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="border-primary/20">
               <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    Future Goal
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  <p className="text-sm font-medium">Complete this roadmap to unlock the <strong>"Eco Legend"</strong> status and earn a real tree planting certificate!</p>
               </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
