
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
  Lightbulb,
  ArrowRight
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
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/30 mb-4">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">AI Eco Advisor</h2>
          <p className="text-muted-foreground mt-2">
            Share your daily habits and get a personalized sustainability plan.
          </p>
        </div>

        <Card className="border-2 border-dashed border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">What's your typical day like?</CardTitle>
            <CardDescription>
              e.g., "I take the bus to university, use a plastic water bottle occasionally, and try to recycle. I love coffee but use disposable cups often."
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Describe your lifestyle..."
              className="min-h-[120px] resize-none text-base"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </CardContent>
          <CardFooter className="justify-end">
            <Button 
              onClick={handleSubmit} 
              disabled={loading || !input.trim()}
              className="px-8 shadow-lg shadow-primary/20"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Get Advice
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        {advice && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-primary" />
                  <CardTitle className="text-xl">Your Sustainability Snapshot</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg italic text-foreground/80 leading-relaxed">
                  "{advice.summary}"
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    Personalized For You
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {advice.personalizedRecommendations.map((rec, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold">{i + 1}</span>
                      </div>
                      <p className="text-sm leading-tight">{rec}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    General Eco Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {advice.generalTips.map((tip, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <ArrowRight className="h-4 w-4 text-primary shrink-0" />
                      <p className="text-sm">{tip}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Key Impact Areas</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {advice.impactAreas.map((area) => (
                  <Badge key={area} variant="secondary" className="px-4 py-1 text-sm bg-secondary/40 text-primary-foreground border-primary/20">
                    {area}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
