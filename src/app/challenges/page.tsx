"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/shell";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Zap, Clock, Droplets, Trash2, Bike, Camera, Loader2, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { verifyEcoAction, type VerifyEcoActionOutput } from "@/ai/flows/eco-verification-flow";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const missions = [
  {
    id: 1,
    title: "Reusable Bottle Check",
    description: "Show us your reusable water bottle to earn points and avoid single-use plastic.",
    points: 100,
    category: "Waste",
    type: "reusable_bottle",
    icon: Droplets,
    tier: "Beginner",
  },
  {
    id: 2,
    title: "Eco-Friendly Commute",
    description: "Take a photo of your bike or public transport ticket.",
    points: 150,
    category: "Transport",
    type: "transport",
    icon: Bike,
    tier: "Advanced",
  },
  {
    id: 3,
    title: "Green Thumb",
    description: "Plant a new sapling and share the progress!",
    points: 500,
    category: "Nature",
    type: "planting",
    icon: Zap,
    tier: "Elite",
  },
  {
    id: 4,
    title: "Waste Segregation",
    description: "Properly sort your recyclables into the correct bins.",
    points: 200,
    category: "Waste",
    type: "recycling",
    icon: Trash2,
    tier: "Advanced",
  },
];

export default function ChallengesPage() {
  const { toast } = useToast();
  const [completed, setCompleted] = React.useState<number[]>([]);
  const [isCameraOpen, setIsCameraOpen] = React.useState(false);
  const [activeMission, setActiveMission] = React.useState<typeof missions[0] | null>(null);
  const [isVerifying, setIsVerifying] = React.useState(false);
  const [hasCameraPermission, setHasCameraPermission] = React.useState<boolean | null>(null);
  
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (isCameraOpen) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions to verify missions.',
          });
        }
      };
      getCameraPermission();
    } else {
      // Stop stream when camera is closed
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    }
  }, [isCameraOpen]);

  const openCamera = (mission: typeof missions[0]) => {
    setActiveMission(mission);
    setIsCameraOpen(true);
  };

  const captureAndVerify = async () => {
    if (!videoRef.current || !canvasRef.current || !activeMission) return;

    const context = canvasRef.current.getContext('2d');
    if (!context) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);
    
    const dataUri = canvasRef.current.toDataURL('image/jpeg');
    
    setIsVerifying(true);
    try {
      const result = await verifyEcoAction({
        photoDataUri: dataUri,
        actionType: activeMission.type as any,
      });

      if (result.verified) {
        setCompleted(prev => [...prev, activeMission.id]);
        toast({
          title: "Mission Verified! 🌟",
          description: `${result.analysis} You earned ${activeMission.points} points.`,
        });
        setIsCameraOpen(false);
      } else {
        toast({
          variant: "destructive",
          title: "Verification Failed",
          description: result.analysis || "We couldn't confirm the action in your photo. Try again!",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "AI verification failed. Please check your connection.",
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <AppShell>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Eco Missions</h2>
          <p className="text-muted-foreground">AI-verified tasks to boost your EcoScore.</p>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Missions reset daily</span>
        </div>
      </div>

      {isCameraOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <Card className="w-full max-w-lg overflow-hidden border-none bg-background">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Verify: {activeMission?.title}</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsCameraOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
                <canvas ref={canvasRef} className="hidden" />
                {isVerifying && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white">
                    <Loader2 className="h-10 w-10 animate-spin mb-2" />
                    <p className="font-medium">AI Analyzing Photo...</p>
                  </div>
                )}
              </div>
              {hasCameraPermission === false && (
                <Alert variant="destructive">
                  <AlertTitle>Camera Required</AlertTitle>
                  <AlertDescription>Please enable camera access in your browser settings.</AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setIsCameraOpen(false)} disabled={isVerifying}>
                Cancel
              </Button>
              <Button className="flex-1" onClick={captureAndVerify} disabled={isVerifying || hasCameraPermission === false}>
                {isVerifying ? "Verifying..." : "Capture Photo"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {missions.map((mission) => {
          const isCompleted = completed.includes(mission.id);
          const Icon = mission.icon;
          
          return (
            <Card key={mission.id} className={cn(
              "group relative overflow-hidden transition-all duration-300 border-none shadow-sm",
              isCompleted && "opacity-70 bg-muted/50"
            )}>
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="space-y-1">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="font-bold">{mission.tier}</Badge>
                    <Badge variant="secondary" className="bg-secondary/20">{mission.category}</Badge>
                  </div>
                  <CardTitle className="text-xl mt-2">{mission.title}</CardTitle>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{mission.description}</p>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t bg-muted/20 py-4">
                <div className="flex items-center gap-1">
                  <Zap className="h-4 w-4 text-primary fill-primary" />
                  <span className="font-bold text-primary">{mission.points} Pts</span>
                </div>
                {isCompleted ? (
                  <div className="flex items-center gap-1 text-primary font-bold">
                    <CheckCircle2 className="h-5 w-5" />
                    Verified
                  </div>
                ) : (
                  <Button onClick={() => openCamera(mission)} size="sm">
                    <Camera className="mr-2 h-4 w-4" />
                    Verify with Photo
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
