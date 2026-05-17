"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { authFetch } from "@/lib/auth";

import { sendAIMessage } from "@/lib/api";

// =========================
// TYPES
// =========================

export type MessageType = {
  role: "user" | "assistant";
  content: string;
};

export type ConversationType = {
  id: string;
  title: string;
  messages: MessageType[];
};

type AIContextType = {
  conversations: ConversationType[];

  activeConversationId: string;

  messages: MessageType[];

  input: string;

  typing: boolean;

  loading: boolean;

  deleteConversation: (id: string) => Promise<void>;

  setInput: (value: string) => void;

  sendMessage: () => Promise<void>;

  createNewConversation: () => Promise<void>;

  switchConversation: (id: string) => Promise<void>;
};

const AIContext = createContext<AIContextType | undefined>(undefined);

// =========================
// PROVIDER
// =========================

export function AIProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<ConversationType[]>([]);

  const [activeConversationId, setActiveConversationId] = useState("");

  const [input, setInput] = useState("");

  const [typing, setTyping] = useState(false);

  const [loading, setLoading] = useState(true);

  // =========================
  // ACTIVE CONVERSATION
  // =========================

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  const messages = activeConversation?.messages || [];

  // =========================
  // LOAD CONVERSATION MESSAGES
  // =========================

  const loadConversationMessages = async (conversationId: string) => {
    try {
      const response = await authFetch(`/conversations/${conversationId}`);

      const data = await response.json();

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: data.messages,
              }
            : conversation,
        ),
      );
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  // =========================
  // CREATE CONVERSATION
  // =========================

  const createNewConversation = async () => {
    try {
      const response = await authFetch("/conversations/create", {
        method: "POST",
      });

      const data = await response.json();

      const newConversation: ConversationType = {
        id: data.id,

        title: data.title,

        messages: [
          {
            role: "assistant",

            content: "HarborIQ online. Awaiting intelligence request.",
          },
        ],
      };

      setConversations((prev) => [newConversation, ...prev]);

      setActiveConversationId(data.id);
    } catch (error) {
      console.error("Failed to create conversation:", error);
    }
  };

  // =========================
  // LOAD CONVERSATIONS
  // =========================

  const loadConversations = async () => {
    try {
      const response = await authFetch("/conversations");

      const data = await response.json();

      // NO CONVERSATIONS

      if (data.length === 0) {
        await createNewConversation();

        return;
      }

      const loadedConversations = data.map(
        (conversation: { id: string; title: string }) => ({
          id: conversation.id,

          title: conversation.title,

          messages: [],
        }),
      );

      setConversations(loadedConversations);

      const latestConversationId = loadedConversations[0].id;

      setActiveConversationId(latestConversationId);

      await loadConversationMessages(latestConversationId);
    } catch (error) {
      console.error("Failed to load conversations:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {
    const initialize = async () => {
      try {
        await loadConversations();
      } catch (error) {
        console.error(error);
      }
    };

    initialize();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================
  // SWITCH CONVERSATION
  // =========================

  const switchConversation = async (id: string) => {
    setActiveConversationId(id);

    await loadConversationMessages(id);
  };

  // =========================
  // DELETE CONVERSATION
  // =========================

  const deleteConversation = async (id: string) => {
    try {
      await authFetch(`/conversations/${id}`, {
        method: "DELETE",
      });

      const updated = conversations.filter(
        (conversation) => conversation.id !== id,
      );

      setConversations(updated);

      // AUTO SWITCH

      if (activeConversationId === id) {
        if (updated.length > 0) {
          setActiveConversationId(updated[0].id);

          await loadConversationMessages(updated[0].id);
        } else {
          await createNewConversation();
        }
      }
    } catch (error) {
      console.error("Failed to delete conversation:", error);
    }
  };

  // =========================
  // UPDATE LOCAL MESSAGES
  // =========================

  const updateConversationMessages = (updatedMessages: MessageType[]) => {
    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === activeConversationId
          ? {
              ...conversation,
              messages: updatedMessages,
            }
          : conversation,
      ),
    );
  };

  // =========================
  // SEND MESSAGE
  // =========================

  const sendMessage = async () => {
    if (!input.trim()) {
      return;
    }

    const currentInput = input;

    const userMessage = {
      role: "user" as const,

      content: currentInput,
    };

    const updatedMessages = [...messages, userMessage];

    // LOCAL UPDATE

    updateConversationMessages(updatedMessages);

    // LOCAL TITLE UPDATE

    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === activeConversationId &&
        conversation.title === "New Operation"
          ? {
              ...conversation,

              title:
                currentInput.slice(0, 30) +
                (currentInput.length > 30 ? "..." : ""),
            }
          : conversation,
      ),
    );

    setInput("");

    setTyping(true);

    try {
      const aiResponse = await sendAIMessage(
        activeConversationId,
        updatedMessages,
      );

      const assistantMessage = {
        role: "assistant" as const,

        content: aiResponse,
      };

      updateConversationMessages([...updatedMessages, assistantMessage]);
    } catch (error) {
      console.error(error);

      updateConversationMessages([
        ...updatedMessages,
        {
          role: "assistant",

          content:
            "AI service is currently unavailable. Please try again shortly.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  // =========================
  // PROVIDER
  // =========================

  return (
    <AIContext.Provider
      value={{
        conversations,

        activeConversationId,

        messages,

        input,

        typing,

        loading,

        deleteConversation,

        setInput,

        sendMessage,

        createNewConversation,

        switchConversation,
      }}
    >
      {children}
    </AIContext.Provider>
  );
}

// =========================
// HOOK
// =========================

export function useAI() {
  const context = useContext(AIContext);

  if (!context) {
    throw new Error("useAI must be used inside AIProvider");
  }

  return context;
}
