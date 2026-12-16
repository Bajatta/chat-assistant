"use client";
import { useState } from "react";
import Sidebar from "@/components/chat/Sidebar";
import MessageFeed from "@/components/chat/MessageFeed";
import PromptInput from "@/components/chat/PromptInput";
import { mockMessages, mockReply } from "@/lib/mockChats";
import { Message, Thread } from "@/lib/types";

const initialThreads: Thread[] = [
  { id: "t1", title: "FINRA Rule 2210", messages: mockMessages },
  { id: "t2", title: "Disclosure review", messages: [] },
];

export default function Home() {
  const [threads, setThreads] = useState<Thread[]>(initialThreads);
  const [activeId, setActiveId] = useState("t1");
  const active = threads.find((t) => t.id === activeId)!;

  function handleNew() {
    const id = String(Date.now());
    setThreads((prev) => [{ id, title: "New chat", messages: [] }, ...prev]);
    setActiveId(id);
  }

  function handleSend(text: string) {
    const threadId = activeId;
    const userMsg: Message = { id: String(Date.now()), role: "user", text };
    const replyId = String(Date.now() + 1);

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              title: t.title === "New chat" ? text.slice(0, 30) : t.title,
              messages: [
                ...t.messages,
                userMsg,
                { id: replyId, role: "assistant", text: "" },
              ],
            }
          : t
      )
    );

    let i = 0;
    const timer = setInterval(() => {
      i += 2;
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === replyId ? { ...m, text: mockReply.slice(0, i) } : m
                ),
              }
            : t
        )
      );
      if (i >= mockReply.length) clearInterval(timer);
    }, 30);
  }

  return (
    <div className="flex h-screen bg-white text-black">
      <Sidebar
        threads={threads}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={handleNew}
      />
      <main className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <MessageFeed messages={active.messages} />
        </div>
        <PromptInput onSend={handleSend} />
      </main>
    </div>
  );
}
