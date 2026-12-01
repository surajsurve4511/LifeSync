import { useState } from "react";
import { Sparkles, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AIAssistantPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "assistant", content: "Hi! I'm your LifeSync AI assistant. I can help with relationship advice, financial planning, meal suggestions, and more. How can I help you today? 💛" },
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('gemini_api_key');
      if (!apiKey) {
        setMessages(prev => [...prev, { role: "assistant", content: "Missing API Key. Please add VITE_GEMINI_API_KEY to your environment or localStorage 'gemini_api_key' to use the AI Assistant." }]);
        setIsLoading(false);
        return;
      }

      const { GoogleGenerativeAI } = await import('@google/generative-ai');
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      
      const prompt = `You are LifeSync, a helpful, empathetic AI assistant for managing a household, finances, health, relationships, and family. The user says: "${userMessage}"`;
      
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      setMessages(prev => [...prev, { role: "assistant", content: text }]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I ran into an error connecting to my neural network. Please check your API key or connection." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto flex flex-col h-[calc(100vh-120px)]">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2 mb-4"><Sparkles className="w-6 h-6 text-primary" /> AI Assistant</h1>
      <Card className="pillar-card flex-1 flex flex-col overflow-hidden">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === "user" ? "gradient-coral text-white" : "bg-muted/30"}`}>
                {m.content}
              </div>
            </div>
          ))}
        </CardContent>
        <div className="p-4 border-t border-border/50">
          <div className="flex gap-2">
            <input className="flex-1 p-2.5 rounded-xl border border-border/50 bg-muted/30 text-sm"
              placeholder="Ask me anything..." value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()} />
            <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground" onClick={handleSend}>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
