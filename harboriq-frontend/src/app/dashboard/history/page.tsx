"use client";

import { useEffect, useState } from "react";

import { authFetch } from "@/lib/auth";

type HistoryItem = {
  type: string;

  title: string;

  timestamp: string;
};

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await authFetch(
          "/history",

          {
            method: "GET",
          },
        );

        const data = await response.json();

        setHistory(data.history || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  if (loading) {
    return (
      <div
        className="
min-h-screen
flex
items-center
justify-center
text-cyan-400"
      >
        Loading history...
      </div>
    );
  }

  return (
    <div
      className="
space-y-8"
    >
      <div>
        <p
          className="
text-cyan-400
uppercase
tracking-[0.3em]
text-sm
mb-4"
        >
          Mission Timeline
        </p>

        <h1
          className="
text-5xl
font-bold"
        >
          Complete Intelligence History
        </h1>

        <p
          className="
text-gray-400
mt-4"
        >
          Operational timeline of maritime activities, detections and sessions.
        </p>
      </div>

      <div
        className="
space-y-5"
      >
        {history.length === 0 ? (
          <div
            className="
border
border-dashed
border-white/10
rounded-3xl
p-10
text-center"
          >
            No history yet.
          </div>
        ) : (
          history.map((item, index) => (
            <div
              key={index}
              className="
bg-white/[0.03]
border
border-white/10
rounded-3xl
p-6"
            >
              <p
                className="
text-cyan-400
text-sm"
              >
                {item.type}
              </p>

              <h2
                className="
text-2xl
font-semibold
mt-2"
              >
                {item.title}
              </h2>

              <p
                className="
text-gray-500
mt-3"
              >
                {new Date(item.timestamp).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
