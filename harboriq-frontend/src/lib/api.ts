import { authFetch } from "./auth";


// =========================
// TYPES
// =========================

export interface AIMessage {

  role:
    "user" | "assistant";

  content:
    string;
}


// =========================
// SEND AI MESSAGE
// =========================

export const sendAIMessage =
  async (
    conversationId: string,
    messages: AIMessage[]
  ) => {

    // Trim context window

    const trimmedMessages =
      messages.slice(-8);

    const response =
      await authFetch(
        "/ai/chat",
        {
          method: "POST",

          body: JSON.stringify({

            conversation_id:
              conversationId,

            messages:
              trimmedMessages,
          }),
        }
      );

    const data =
      await response.json();

    if (!response.ok) {

      throw new Error(
        data.detail ||
        "AI request failed"
      );
    }

    return data.response;
  };