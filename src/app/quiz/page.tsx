"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, CheckCircle2, Award, Zap, ArrowRight } from "lucide-react";
import { determineEcoPersonality, type QuizOutput } from "@/ai/flows/eco-quiz-flow";

const questions = [
  {
    id: 1,
    question: "How do you usually get to school?",
    options: ["Walking/Cycling", "Public Transport", "Carpooling", "Private Vehicle"],
  },
  {
    id: 2,
    question: "When buying drinks, what's your go-to?",
    options: ["My reusable bottle", "Canteen cup", "Plastic bottle (will recycle)", "Whatever is nearest"],
  },
  {
    id: 3,
    question: "What's your biggest eco-goal?",
    options: ["Zero waste", "Energy saving", "Carbon reduction", "Protecting nature"],
  },
];

export default function QuizPage() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<QuizOutput | null>(null);

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = value;
    setAnswers(newAnswers);
  };

  const handleNext = async () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setLoading(true);
      try {
        const res = await determineEcoPersonality({
          answers: answers,
          preferences: "Active student looking to make a difference.",
        });
        setResult(res);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  };

  if (result) {
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 mb-4 ring-4 ring-primary/10">
            <Award className="h-10 w-10 text-primary" />
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Identity Discovered</h2>
            <h3 className="text-4xl font-extrabold">{result.personalityName}</h3>
          </div>
          
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed">{result.description}</p>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 text-left">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Your Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {result.strengths.map((s, i) => (
                  <div key={i} className="flex gap-2 text-sm items-start">
                    <span className="text-primary font-bold">•</span>
                    {s}
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  Suggested Missions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {result.personalizedMissions.map((m, i) => (
                  <div key={i} className="flex gap-2 text-sm items-start">
                    <ArrowRight className="h-3 w-3 text-primary mt-1 shrink-0" />
                    {m}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Button className="w-full h-12 text-lg font-bold shadow-lg" onClick={() => window.location.href='/profile'}>
            Equip My New Title
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-xl space-y-8">
        <div className="text-center">
          <Sparkles className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold">Discover Your Eco Personality</h2>
          <p className="text-muted-foreground mt-2">Discover your unique green identity and unlock custom missions.</p>
        </div>

        <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-muted-foreground uppercase">Step {currentStep + 1} of {questions.length}</span>
              <div className="flex gap-1">
                {questions.map((_, i) => (
                  <div key={i} className={`h-1.5 w-6 rounded-full ${i <= currentStep ? 'bg-primary' : 'bg-muted'}`} />
                ))}
              </div>
            </div>
            <CardTitle className="text-xl">{questions[currentStep].question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup onValueChange={handleAnswer} value={answers[currentStep]} className="grid gap-4">
              {questions[currentStep].options.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={option} className="peer sr-only" />
                  <Label
                    htmlFor={option}
                    className="flex flex-1 items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                  >
                    <span className="font-semibold">{option}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full h-12 text-lg font-bold" 
              onClick={handleNext} 
              disabled={!answers[currentStep] || loading}
            >
              {loading ? (
                <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
              ) : (
                currentStep === questions.length - 1 ? "Finish Quiz" : "Next Question"
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </AppShell>
  );
}
