"use client";

import { useState } from "react";

import Link from "next/link";

import { usePathname } from "next/navigation";

import ReactMarkdown from "react-markdown";

import { Bot, Send, Sparkles, Expand, X } from "lucide-react";

import { useAI } from "@/context/AIContext";

export default function AIAssistant() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const { messages, input, typing, setInput, sendMessage } = useAI();

  if (pathname === "/dashboard/assistant") {
    return null;
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-50 group"
        >
          <div className="flex items-center">
            <div className="bg-[#07111f] border border-cyan-500/20 border-r-0 rounded-l-2xl px-4 py-3 translate-x-24 group-hover:translate-x-0 transition-all duration-300 shadow-2xl">
              <p className="text-cyan-400 text-sm font-medium whitespace-nowrap">
                HarborIQ AI
              </p>
            </div>

            <div className="w-14 h-14 rounded-l-2xl bg-cyan-500 hover:bg-cyan-400 transition flex items-center justify-center text-black shadow-2xl shadow-cyan-500/30">
              <Bot size={24} />
            </div>
          </div>
        </button>
      )}

      {open && (
        <div className="fixed right-6 bottom-6 w-[420px] h-[700px] z-50 rounded-3xl border border-cyan-500/20 bg-[#07111f] shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl">
          {/* TOP */}

          <div className="border-b border-white/10 p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center text-black">
                <Bot size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">HarborIQ AI</h2>

                <p className="text-sm text-gray-400">
                  Maritime Intelligence Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/dashboard/assistant"
                className="w-11 h-11 rounded-2xl bg-white/5 hover:bg-white/10 transition flex items-center justify-center text-gray-300"
              >
                <Expand size={20} />
              </Link>

              <button
                onClick={() => setOpen(false)}
                className="w-11 h-11 rounded-2xl bg-red-500/10 hover:bg-red-500/20 transition flex items-center justify-center text-red-400"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* CHAT */}

          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`
                  max-w-[85%]
                  p-5
                  rounded-3xl
                  text-sm
                  leading-7
                  overflow-hidden
                  break-words
                  whitespace-pre-wrap
                  ${
                    message.role === "assistant"
                      ? "bg-white/[0.03] border border-white/10 text-gray-200"
                      : "bg-cyan-500 text-black ml-auto"
                  }
                `}
              >
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            ))}

            {typing && (
              <div className="max-w-[85%] p-5 rounded-3xl bg-white/[0.03] border border-white/10 text-gray-400">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="animate-pulse" />
                  HarborIQ AI is analyzing...
                </div>
              </div>
            )}
          </div>

          {/* INPUT */}

          <div className="border-t border-white/10 p-5">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask HarborIQ AI..."
                className="
                  flex-1
                  bg-white/[0.03]
                  border
                  border-white/10
                  rounded-2xl
                  px-5
                  py-4
                  text-white
                  outline-none
                  focus:border-cyan-400
                "
              />

              <button
                onClick={sendMessage}
                className="
                  w-14
                  h-14
                  rounded-2xl
                  bg-cyan-500
                  hover:bg-cyan-400
                  transition
                  flex
                  items-center
                  justify-center
                  text-black
                  shadow-lg
                  shadow-cyan-500/20
                "
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
