"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askJesus = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    const res = await fetch("/api/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    const data = await res.json();
    setAnswer(data.answer);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Ask Jesus
        </h1>

        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={3}
          placeholder="Ask anything about life…"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={askJesus}
          disabled={loading}
          className="w-full mt-4 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? "Thinking…" : "Ask"}
        </button>

        {answer && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-gray-800">
            <h2 className="font-semibold text-lg mb-2">Jesus says:</h2>
            <p>{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
