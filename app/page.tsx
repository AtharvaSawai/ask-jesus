"use client";

import { useState } from "react";
import { teachings } from "../teachings";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  async function askJesus() {
    const q = input.toLowerCase();

    let answer = "";

    if (q.includes("anxiety") || q.includes("worry") || q.includes("tense")) {
      answer = `
${teachings.anxiety.verses[0]}

${teachings.anxiety.explanation}
      `;
    } else if (q.includes("forgive") || q.includes("forgiveness")) {
      answer = `
${teachings.forgiveness.verses[0]}

${teachings.forgiveness.explanation}
      `;
    } else if (q.includes("fear") || q.includes("scared")) {
      answer = `
${teachings.fear.verses[0]}

${teachings.fear.explanation}
      `;
    } else if (q.includes("love") || q.includes("relationship")) {
      answer = `
${teachings.love.verses[0]}

${teachings.love.explanation}
      `;
    } else {
      answer = `
“I am the way, the truth, and the life.” — John 14:6

I may not have a direct teaching for this question yet,
but trust in Me, and I will guide your path. 🙏
      `;
    }

    setResponse(answer.trim());
  }

  return (
    <main
      style={{
        maxWidth: 600,
        margin: "50px auto",
        padding: 20,
        fontFamily: "Arial",
        color: "#000000",
        background: "#ffffff",
      }}
    >
      <h1 style={{ fontSize: 28, marginBottom: 20, fontWeight: "bold" }}>
        Ask Jesus
      </h1>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask your question..."
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "1px solid #ccc",
          fontSize: 16,
          background: "#ffffff",
          color: "#000000",
        }}
      />

      <button
        onClick={askJesus}
        style={{
          marginTop: 15,
          padding: "10px 20px",
          borderRadius: 8,
          border: "none",
          background: "#0070f3",
          color: "#fff",
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        Ask
      </button>

      {response && (
        <div
          style={{
            marginTop: 20,
            padding: 15,
            background: "#ffffff",
            borderRadius: 8,
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            whiteSpace: "pre-wrap",
            fontSize: 16,
            color: "#000000",
          }}
        >
          {response}
        </div>
      )}
    </main>
  );
}
