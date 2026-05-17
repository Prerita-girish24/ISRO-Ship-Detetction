"use client";

import { useState } from "react";

import ReactMarkdown from "react-markdown";

import { Bot, Send, Sparkles, PanelLeft, Plus, Trash2 } from "lucide-react";

import { useAI } from "@/context/AIContext";

export default function AssistantPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const {
    conversations,
    activeConversationId,
    messages,
    input,
    typing,
    setInput,
    sendMessage,
    createNewConversation,
    switchConversation,
    deleteConversation,
  } = useAI();

  return (
    <div className="h-[calc(100vh-120px)] flex gap-5">
      {/* SIDEBAR */}

      {sidebarOpen && (
        <div className="w-[300px] bg-[#07111f] border border-white/10 rounded-3xl p-5 flex flex-col">
          {/* HEADER */}

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Operations</h2>

              <p className="text-sm text-gray-500 mt-1">HarborIQ Sessions</p>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="w-10 h-10 rounded-xl bg-white/[0.03] hover:bg-white/10 transition flex items-center justify-center"
            >
              <PanelLeft size={18} />
            </button>
          </div>

          {/* NEW CHAT */}

          <button
            onClick={createNewConversation}
            className="
              flex
              items-center
              gap-3
              px-4
              py-4
              rounded-2xl
              bg-cyan-500
              hover:bg-cyan-400
              transition
              text-black
              font-medium
            "
          >
            <Plus size={18} />
            New Operation
          </button>

          {/* REAL HISTORY */}

          <div className="mt-6 flex-1 overflow-y-auto space-y-3 pr-1">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`
                    group
                    relative
                    rounded-2xl
                    border
                    transition
                    ${
                      activeConversationId === conversation.id
                        ? "bg-cyan-500/10 border-cyan-500/30"
                        : "bg-white/[0.03] border-white/10 hover:border-cyan-500/20"
                    }
                  `}
              >
                <button
                  onClick={() => switchConversation(conversation.id)}
                  className="w-full text-left p-4 pr-12"
                >
                  <p className="text-sm font-medium text-white truncate">
                    {conversation.title}
                  </p>

                  <p className="text-xs text-gray-500 mt-2">
                    {conversation.messages.length} messages
                  </p>
                </button>

                {conversations.length > 1 && (
                  <button
                    onClick={() => deleteConversation(conversation.id)}
                    className="
                        absolute
                        top-3
                        right-3
                        opacity-0
                        group-hover:opacity-100
                        transition
                        w-8
                        h-8
                        rounded-lg
                        hover:bg-red-500/10
                        flex
                        items-center
                        justify-center
                        text-red-400
                      "
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MAIN */}

      <div className="flex-1 bg-[#07111f] border border-white/10 rounded-3xl flex flex-col overflow-hidden">
        {/* TOPBAR */}

        <div className="border-b border-white/10 px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="w-11 h-11 rounded-2xl bg-white/[0.03] hover:bg-white/10 transition flex items-center justify-center"
              >
                <PanelLeft size={18} />
              </button>
            )}

            <div className="w-12 h-12 rounded-2xl bg-cyan-500 flex items-center justify-center text-black">
              <Bot size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">HarborIQ Command</h1>

              <p className="text-sm text-gray-500 mt-1">
                Maritime Intelligence Operations
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
              Systems Online
            </div>

            <div className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">
              AI Active
            </div>
          </div>
        </div>

        {/* CHAT */}

        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-5xl mx-auto space-y-8">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`
                      max-w-[85%]
                      rounded-3xl
                      px-6
                      py-5
                      overflow-hidden
                      break-words
                      ${
                        message.role === "assistant"
                          ? "bg-white/[0.03] border border-white/10 text-gray-200"
                          : "bg-cyan-500 text-black"
                      }
                    `}
                >
                  <div
                    className="
    text-[15px]
    leading-7
    text-gray-200
    
  "
                  >
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => (
                          <p className="mb-3 last:mb-0">{children}</p>
                        ),

                        ul: ({ children }) => (
                          <ul className="list-disc pl-6 mb-3 space-y-1">
                            {children}
                          </ul>
                        ),

                        ol: ({ children }) => (
                          <ol className="list-decimal pl-6 mb-3 space-y-1">
                            {children}
                          </ol>
                        ),

                        li: ({ children }) => (
                          <li className="pl-1">{children}</li>
                        ),

                        h1: ({ children }) => (
                          <h1 className="text-2xl font-bold mb-4 mt-6">
                            {children}
                          </h1>
                        ),

                        h2: ({ children }) => (
                          <h2 className="text-xl font-semibold mb-4 mt-6">
                            {children}
                          </h2>
                        ),

                        h3: ({ children }) => (
                          <h3 className="text-lg font-semibold mb-3 mt-5">
                            {children}
                          </h3>
                        ),

                        strong: ({ children }) => (
                          <strong className="text-white font-semibold">
                            {children}
                          </strong>
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-white/[0.03] border border-white/10 rounded-3xl px-6 py-5 text-gray-400">
                  <div className="flex items-center gap-3">
                    <Sparkles size={16} className="animate-pulse" />
                    HarborIQ AI analyzing...
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* INPUT */}

        <div className="border-t border-white/10 p-5">
          <div className="max-w-5xl mx-auto flex items-center gap-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Enter intelligence request..."
              className="
                flex-1
                h-14
                bg-white/[0.03]
                border
                border-white/10
                rounded-2xl
                px-5
                text-white
                outline-none
                focus:border-cyan-400
                transition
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
              "
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
