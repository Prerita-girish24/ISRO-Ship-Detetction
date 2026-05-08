"use client";

import { useState } from "react";

import { Bot, X, Send } from "lucide-react";

const quickResponses: Record<string, string> = {
  congestion:
    "Port congestion increased during March 2025 due to elevated vessel clustering near docking terminals.",

  throughput: "Peak cargo throughput reached 10.2 MMT during May 2025.",

  detections:
    "The AI detection system identified over 70 vessels across monitored observations.",

  confidence:
    "Average detection confidence remained between 0.79 and 0.85 across all maritime observations.",
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);

  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello. I am the HarborIQ intelligence assistant. Ask about detections, throughput, congestion, or analytics.",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    const lower = input.toLowerCase();

    let response = "No intelligence insight available for that query yet.";

    if (lower.includes("congestion")) {
      response = quickResponses.congestion;
    } else if (lower.includes("throughput")) {
      response = quickResponses.throughput;
    } else if (lower.includes("detection")) {
      response = quickResponses.detections;
    } else if (lower.includes("confidence")) {
      response = quickResponses.confidence;
    }

    const assistantMessage = {
      role: "assistant",
      content: response,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);

    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-cyan-500 hover:bg-cyan-400 transition shadow-2xl shadow-cyan-500/30 flex items-center justify-center text-black"
      >
        {open ? <X size={28} /> : <Bot size={28} />}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-28 right-6 w-[380px] h-[600px] bg-[#0b1120] border border-white/10 rounded-3xl backdrop-blur-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center text-black">
                <Bot />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-white">
                  HarborIQ AI
                </h2>

                <p className="text-sm text-gray-400">
                  Maritime Intelligence Assistant
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  message.role === "assistant"
                    ? "bg-white/5 border border-white/10 text-gray-200"
                    : "bg-cyan-500 text-black ml-auto"
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask maritime intelligence..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-400"
              />

              <button
                onClick={handleSend}
                className="w-12 h-12 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition flex items-center justify-center text-black"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
