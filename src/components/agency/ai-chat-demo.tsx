"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import {
  chatDemoResponses,
  chatDemoSuggestions,
  defaultChatResponse,
  type ChatMessage,
} from "@/lib/agency";
import { cn } from "@/lib/utils";

export function AIChatDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm your AI support agent. I'm trained on company knowledge and ready to help. Try asking me something!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageIdRef = useRef(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function getResponse(text: string): string {
    const lower = text.toLowerCase();
    for (const [key, response] of Object.entries(chatDemoResponses)) {
      if (lower.includes(key.toLowerCase().slice(0, 15))) {
        return response;
      }
    }
    for (const suggestion of chatDemoSuggestions) {
      if (lower.includes(suggestion.toLowerCase().slice(0, 10))) {
        return chatDemoResponses[suggestion];
      }
    }
    return defaultChatResponse;
  }

  function sendMessage(text: string) {
    if (!text.trim() || isTyping) return;

    messageIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${messageIdRef.current}`,
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const replyDelay = 1200 + (messageIdRef.current % 5) * 160;

    setTimeout(() => {
      messageIdRef.current += 1;
      const assistantMsg: ChatMessage = {
        id: `assistant-${messageIdRef.current}`,
        role: "assistant",
        content: getResponse(text),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, replyDelay);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <GlassCard hover={false} className="overflow-hidden p-0">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-white">AI Support Agent</p>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span className="text-xs text-white/50">Online · Demo Mode</span>
            </div>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
            UI Demo
          </span>
        </div>

        <div className="flex h-[400px] flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white"
                        : "border border-white/10 bg-white/[0.05] text-white/80"
                    )}
                  >
                    {msg.role === "assistant" && (
                      <Sparkles className="mb-1 h-3 w-3 text-violet-400" />
                    )}
                    {msg.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      className="h-2 w-2 rounded-full bg-violet-400"
                    />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {chatDemoSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  disabled={isTyping}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                disabled={isTyping}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 disabled:opacity-50"
              />
              <Button
                type="submit"
                variant="gradient"
                size="icon"
                disabled={!input.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
