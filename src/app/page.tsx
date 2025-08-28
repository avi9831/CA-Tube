"use client";

import { useState, useEffect, FormEvent } from "react";
import { Youtube, Link, Clapperboard, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import YouTubePlayer from "@/components/youtube-player";
import { extractYouTubeID } from "@/lib/youtube";

export default function Home() {
  const [url, setUrl] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load last URL from localStorage on initial mount
  useEffect(() => {
    try {
      const savedUrl = localStorage.getItem("lastYouTubeUrl");
      if (savedUrl) {
        setUrl(savedUrl);
        const id = extractYouTubeID(savedUrl);
        if (id) {
          setVideoId(id);
        }
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
    setIsLoading(false);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    const id = extractYouTubeID(url);

    if (id) {
      setVideoId(id);
      try {
        localStorage.setItem("lastYouTubeUrl", url);
      } catch (error) {
        console.error("Could not save to localStorage:", error);
      }
    } else {
      setError("Invalid YouTube URL. Please check and try again.");
      setVideoId(null);
      console.warn(`Invalid URL processed: ${url}`);
    }
  };

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8 font-body transition-colors duration-300">
      <Card className="w-full max-w-lg shadow-2xl bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-3 mb-2 animate-fade-in">
            <MonitorPlay className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary">
              CA Tube
            </h1>
          </div>
        </CardHeader>
        <CardContent className="animate-fade-in animation-delay-400">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative w-full">
              <Link className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="url"
                placeholder="Paste any YouTube link here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-10 text-lg h-14 w-full"
                aria-label="YouTube URL Input"
              />
            </div>
            <Button type="submit" size="lg" className="h-14 w-full text-lg" aria-label="Play Video">
              Play
              <Youtube className="ml-2 h-6 w-6" />
            </Button>
            {error && (
              <p role="alert" className="text-center text-sm font-medium text-destructive">
                {error}
              </p>
            )}
          </form>

          <div className="mt-6">
            {!isLoading && videoId ? (
              <YouTubePlayer videoId={videoId} />
            ) : (
              <div className="flex w-full aspect-video items-center justify-center rounded-lg bg-muted/50">
                <div className="text-center text-muted-foreground">
                  <Clapperboard className="mx-auto mb-4 h-16 w-16" />
                  <p className="font-semibold text-lg">Your video will appear here</p>
                  <p className="text-base">Paste a link above to get started</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
