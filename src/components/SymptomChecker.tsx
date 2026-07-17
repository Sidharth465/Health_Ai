import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Sparkles, 
  User, 
  BrainCircuit, 
  Languages, 
  RotateCcw, 
  AlertOctagon, 
  HelpCircle,
  Clock,
  Heart
} from "lucide-react";
import { ChatMessage } from "../types";

interface SymptomCheckerProps {
  presetSymptom: string | null;
  clearPresetSymptom: () => void;
}

const LANGUAGES = [
  { code: "English", label: "English" },
  { code: "Hindi", label: "Hindi (हिंदी)" },
  { code: "Spanish", label: "Spanish (Español)" },
  { code: "Kannada", label: "Kannada (ಕನ್ನಡ)" },
  { code: "Tamil", label: "Tamil (தமிழ்)" },
  { code: "Telugu", label: "Telugu (తెలుగు)" },
];

export default function SymptomChecker({ presetSymptom, clearPresetSymptom }: SymptomCheckerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [language, setLanguage] = useState("English");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "greeting",
          role: "model",
          content: `Namaste! 🙏 I am Tap Health AI, your clinical triage and symptom assistant. 

How can I help you today? Please feel free to describe your symptoms, such as:
- Where does it hurt or feel uncomfortable?
- When did it start and how intense is it?
- Are you experiencing any other accompanying symptoms?

*I can chat with you in English, Hindi, Kannada, Tamil, or Telugu. Select your language above!*`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
  }, [messages.length]);

  // Handle preset symptom forwarded from HomeDashboard
  useEffect(() => {
    if (presetSymptom) {
      triggerSendMessage(presetSymptom);
      clearPresetSymptom();
    }
  }, [presetSymptom]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const triggerSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMsgId = `user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputText("");
    setIsLoading(true);

    try {
      // Send chat history to backend
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          language,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to communicate with AI server");
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "model",
          content: data.content,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please check your internet connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    triggerSendMessage(inputText);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
    setMessages([]);
    setError(null);
    setInputText("");
  };

  // Helper function to format responses with custom elements
  const formatResponse = (content: string) => {
    // If it is the initial greeting, render simple text
    if (content.startsWith("Namaste!")) {
      return <p className="whitespace-pre-line leading-relaxed text-sm text-slate-700">{content}</p>;
    }

    // High quality parsing of standard headers and warnings for clean reading
    const lines = content.split("\n");
    return (
      <div className="space-y-3.5 text-sm leading-relaxed text-slate-600 font-medium">
        {lines.map((line, i) => {
          const trimmed = line.trim();

          // RED FLAG Alert block
          if (trimmed.toUpperCase().startsWith("RED FLAG") || trimmed.toUpperCase().includes("EMERGENCY")) {
            return (
              <div key={i} className="my-3 flex items-start space-x-2.5 rounded-2xl bg-red-50 border border-red-100 p-4 text-red-900">
                <AlertOctagon className="h-5 w-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <h4 className="font-bold text-red-600 text-xs uppercase tracking-wide">Red Flag Warning</h4>
                  <p className="text-xs font-semibold mt-1">{line.replace(/^(RED FLAG|EMERGENCY|warning):?/i, "").trim()}</p>
                </div>
              </div>
            );
          }

          // Main Header (### or ##)
          if (line.startsWith("###") || line.startsWith("##")) {
            const headerText = line.replace(/^#{2,4}\s*/, "");
            return (
              <h4 key={i} className="font-sans text-base font-bold text-emerald-700 mt-4 border-l-3 border-emerald-500 pl-2.5">
                {headerText}
              </h4>
            );
          }

          // Secondary Header or bold labels
          if (line.startsWith("#")) {
            return (
              <h3 key={i} className="font-sans text-lg font-bold text-slate-900 mt-5">
                {line.replace(/^#\s*/, "")}
              </h3>
            );
          }

          // Bullet points
          if (line.startsWith("- ") || line.startsWith("* ")) {
            return (
              <ul key={i} className="list-disc pl-5 space-y-1 my-1">
                <li className="text-slate-600">
                  <span className="font-semibold">
                    {trimmed.substring(2)}
                  </span>
                </li>
              </ul>
            );
          }

          // Numbered list
          if (/^\d+\.\s/.test(trimmed)) {
            return (
              <ol key={i} className="list-decimal pl-5 space-y-1 my-1">
                <li className="text-slate-600">
                  <span className="font-semibold">{trimmed.replace(/^\d+\.\s/, "")}</span>
                </li>
              </ol>
            );
          }

          // Empty lines
          if (!trimmed) return <div key={i} className="h-1" />;

          // Default paragraph
          return <p key={i} className="whitespace-pre-line text-slate-600 leading-relaxed font-semibold">{line}</p>;
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col rounded-3xl border border-white/40 bg-white/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] overflow-hidden h-[620px]" id="symptom-checker-chat">
      
      {/* Chat Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/30 bg-white/20 p-4 gap-4 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100/50">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-sans text-base font-bold text-slate-800 flex items-center space-x-1.5">
              <span>Symptom Checker Bot</span>
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold">Powered by medical-grade Gemini AI</p>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 self-end sm:self-auto">
          {/* Language Selector */}
          <div className="flex items-center space-x-1.5 rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-2.5 py-1.5 text-xs text-slate-700 focus-within:border-white/70">
            <Languages className="h-3.5 w-3.5 text-slate-500" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent font-semibold focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-white text-slate-800">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reset button */}
          <button
            onClick={resetChat}
            className="flex items-center justify-center rounded-xl border border-white/40 bg-white/30 backdrop-blur-md p-2 text-slate-600 hover:text-red-600 hover:bg-red-50/50 transition-colors active:scale-95 cursor-pointer"
            title="Reset Chat"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-transparent space-y-6">
        {messages.map((message) => {
          const isAI = message.role === "model";
          return (
            <div
              key={message.id}
              className={`flex items-start gap-3.5 ${isAI ? "" : "flex-row-reverse"}`}
            >
              {/* Avatar */}
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
                  isAI 
                    ? "bg-emerald-600 text-white font-semibold" 
                    : "bg-slate-200 text-slate-700 border border-slate-300"
                }`}
              >
                {isAI ? <BrainCircuit className="h-4.5 w-4.5 text-white" /> : <User className="h-4.5 w-4.5" />}
              </div>

              {/* Message Bubble */}
              <div className="flex flex-col max-w-[85%] sm:max-w-[75%] gap-1">
                <div
                  className={`rounded-2xl p-4 shadow-xs border ${
                    isAI
                      ? "bg-white/60 backdrop-blur-md border-white/50 text-slate-700 shadow-sm"
                      : "bg-emerald-600 border-emerald-600 text-white font-medium shadow-sm"
                  }`}
                >
                  {isAI ? formatResponse(message.content) : <p className="text-sm font-semibold whitespace-pre-wrap">{message.content}</p>}
                </div>
                {/* Timestamp */}
                <span className={`text-[10px] text-slate-400 px-1 font-semibold ${!isAI && "text-right"}`}>
                  {message.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md">
              <BrainCircuit className="h-4.5 w-4.5 text-white animate-spin-slow" />
            </div>
            <div className="rounded-2xl border border-white/40 bg-white/30 backdrop-blur-md p-4 shadow-sm">
              <div className="flex items-center space-x-1.5 py-1 px-2">
                <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500/50" style={{ animationDelay: "0ms" }}></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500/80" style={{ animationDelay: "150ms" }}></span>
                <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center space-x-2.5 rounded-xl bg-red-50 border border-red-100 p-4 text-red-700 text-xs font-semibold">
            <AlertOctagon className="h-4 w-4 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-white/30 p-4 bg-white/20 shrink-0">
        <div className="flex items-center space-x-2">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={`Describe symptoms in detail (e.g., 'Throbbing headache for 2 days on the left side, slightly nauseous')`}
            className="flex-1 min-h-[44px] max-h-24 resize-none rounded-xl border border-white/40 bg-white/30 backdrop-blur-md px-4 py-2.5 text-sm text-slate-800 placeholder-slate-500 focus:border-white/70 focus:bg-white/50 focus:outline-hidden shadow-inner"
            rows={1}
            disabled={isLoading}
          />

          <button
            onClick={handleSend}
            disabled={!inputText.trim() || isLoading}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/10 hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none transition-all active:scale-95 cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400 font-medium px-1">
          <span className="flex items-center space-x-1">
            <Sparkles className="h-3 w-3 text-emerald-600" />
            <span>Press Enter to send. Medical privacy is secure.</span>
          </span>
          <span className="flex items-center space-x-0.5 text-amber-600 font-bold">
            <HelpCircle className="h-3 w-3" />
            <span>AI assessment - Seek doctor review.</span>
          </span>
        </div>
      </div>
    </div>
  );
}
