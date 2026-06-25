"use client";

import { useState } from "react";

export default function Chat() {
  const [input, setInput] = useState("");
  const [completion, setCompletion] = useState("");
  const [loading, setLoading] = useState(false);

  const complete = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: input,
        }),
      });

      const data = await response.json();

      setCompletion(data.output || "No response");
      setInput("");
    } catch {
      setCompletion("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-black to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white text-center mb-2">
            AI Chat
          </h1>

          <p className="text-gray-400 text-center mb-8">
            Ask anything and get an instant response
          </p>

          {completion && (
            <div className="mb-6">
              <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                <p className="text-gray-100 whitespace-pre-wrap">
                  {completion}
                </p>
              </div>
            </div>
          )}

          <form onSubmit={complete} className="flex flex-col gap-4">
            <textarea
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              className="
                w-full
                rounded-2xl
                bg-slate-900
                border
                border-slate-700
                px-5
                py-4
                text-white
                placeholder-gray-500
                resize-none
                outline-none
                focus:ring-2
                focus:ring-blue-500
                transition
              "
            />

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                rounded-2xl
                bg-blue-600
                hover:bg-blue-700
                disabled:bg-blue-400
                py-4
                text-white
                font-semibold
                transition
                flex
                justify-center
                items-center
                gap-2
              "
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Generating...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
