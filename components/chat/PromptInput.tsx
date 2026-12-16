"use client";
import { useState } from "react";

export default function PromptInput({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState("");

  function submit() {
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  }

  return (
    <div className="flex gap-2 border-t p-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="Ask a compliance question..."
        className="flex-1 rounded border bg-white p-2 text-black"
      />
      <button onClick={submit} className="rounded bg-blue-600 px-4 text-white">
        Send
      </button>
    </div>
  );
}
