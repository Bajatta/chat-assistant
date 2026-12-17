"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Message } from "@/lib/types";
import CitationPill from "./CitationPill";

export default function MessageFeed({ messages }: { messages: Message[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, "up" | "down">>({});

  async function copy(m: Message) {
    try {
      await navigator.clipboard.writeText(m.text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {}
  }

  function vote(id: string, v: "up" | "down") {
    setFeedback((prev) => {
      const next = { ...prev };
      if (next[id] === v) delete next[id];
      else next[id] = v;
      return next;
    });
  }

  return (
    <div className="space-y-4">
      {messages.map((m) =>
        m.role === "user" ? (
          <div
            key={m.id}
            className="ml-auto max-w-md rounded bg-blue-600 p-3 text-white"
          >
            {m.text}
            {m.attachments && m.attachments.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {m.attachments.map((name, i) => (
                  <span
                    key={name + i}
                    className="rounded-full bg-blue-800 px-2 py-0.5 text-xs"
                  >
                    📎 {name}
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div key={m.id} className="mr-auto max-w-md">
            <div className="rounded bg-gray-200 p-3 text-black [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_p]:my-2 [&_table]:my-2 [&_table]:border [&_th]:border [&_th]:p-2 [&_td]:border [&_td]:p-2">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ href, children }) =>
                    href?.startsWith("#cite-") ? (
                      <CitationPill id={href.slice(6)}>{children}</CitationPill>
                    ) : (
                      <a href={href} className="text-blue-600 underline">
                        {children}
                      </a>
                    ),
                }}
              >
                {m.text}
              </ReactMarkdown>
            </div>
            {m.text && (
              <div className="mt-1 flex gap-2 text-sm text-gray-500">
                <button onClick={() => copy(m)} className="hover:text-black">
                  {copiedId === m.id ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={() => vote(m.id, "up")}
                  className={feedback[m.id] === "up" ? "text-green-600" : "hover:text-black"}
                >
                  👍
                </button>
                <button
                  onClick={() => vote(m.id, "down")}
                  className={feedback[m.id] === "down" ? "text-red-600" : "hover:text-black"}
                >
                  👎
                </button>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
}

