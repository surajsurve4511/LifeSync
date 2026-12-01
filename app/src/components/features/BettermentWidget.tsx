import { useState, useEffect } from "react";
import { useBettermentContext } from "@/hooks/api/useBettermentContext";
import { generateBettermentSuggestions } from "@/lib/gemini";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";

export function BettermentWidget() {
  const { contextString, isLoading: contextLoading } = useBettermentContext();
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchSuggestion = async () => {
    if (contextLoading) return;
    setIsGenerating(true);
    try {
      const result = await generateBettermentSuggestions(contextString);
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      setSuggestion("Failed to generate suggestions. Please check your API key and connection.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Auto-fetch on mount once context is ready
  useEffect(() => {
    if (!contextLoading && !suggestion && !isGenerating) {
      fetchSuggestion();
    }
  }, [contextLoading]);

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background shadow-sm overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Sparkles className="w-24 h-24 text-primary" />
      </div>
      <CardHeader className="pb-2 relative z-10">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-primary text-lg">
            <Sparkles className="w-5 h-5" /> Betterment Engine
          </CardTitle>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={fetchSuggestion} 
            disabled={isGenerating || contextLoading}
            className="h-8 w-8 text-muted-foreground hover:text-primary"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        {isGenerating || contextLoading ? (
          <div className="flex flex-col items-center justify-center py-6 text-muted-foreground space-y-3 animate-pulse">
            <Sparkles className="w-6 h-6 animate-bounce text-primary/50" />
            <p className="text-sm">Analyzing your life pillars...</p>
          </div>
        ) : suggestion ? (
          <div className="prose prose-sm dark:prose-invert max-w-none text-sm text-muted-foreground">
            <ReactMarkdown>{suggestion}</ReactMarkdown>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No suggestions available.</p>
        )}
      </CardContent>
    </Card>
  );
}
