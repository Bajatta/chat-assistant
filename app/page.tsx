"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/chat/Sidebar";
import MessageFeed from "@/components/chat/MessageFeed";
import PromptInput from "@/components/chat/PromptInput";
import QuickPrompts from "@/components/chat/QuickPrompts";
import { mockMessages, mockReply } from "@/lib/mockChats";
import { Message, Thread } from "@/lib/types";

const STORAGE_KEY = "chat-threads";
const DAY = 86400000;

const baseThreads: Thread[] = [
  { id: "t1", title: "FINRA Rule 2210", messages: mockMessages },
  { id: "t2", title: "Disclosure review", messages: [] },
  { id: "t3", title: "Archive review", messages: [] },
];

export default function Home() {
  const [threads, setThreads] = useState<Thread[]>(baseThreads);
  const [activeId, setActiveId] = useState("t1");
  const [loaded, setLoaded] = useState(false);
  const active = threads.find((t) => t.id === activeId) ?? threads[0];

  useEffect(() => {
    let restored = false;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (Array.isArray(data.threads) && data.threads.length > 0) {
          setThreads(data.threads);
          setActiveId(data.activeId ?? data.threads[0].id);
          restored = true;
        }
      }
    } catch {}
    if (!restored) {
      const now = Date.now();
      setThreads([
        { ...baseThreads[0], createdAt: now },
        { ...baseThreads[1], createdAt: now - DAY },
        { ...baseThreads[2], createdAt: now - 3 * DAY },
      ]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ threads, activeId }));
    } catch {}
  }, [threads, activeId, loaded]);

  function handleNew() {
    const id = String(Date.now());
    setThreads((prev) => [
      { id, title: "New chat", messages: [], createdAt: Date.now() },
      ...prev,
    ]);
    setActiveId(id);
  }

  function handlePin(id: string) {
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t))
    );
  }

  function handleRename(id: string, title: string) {
    const clean = title.trim();
    if (!clean) return;
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: clean } : t))
    );
  }

  function handleDelete(id: string) {
    const remaining = threads.filter((t) => t.id !== id);
    if (remaining.length === 0) {
      const fresh: Thread = {
        id: String(Date.now()),
        title: "New chat",
        messages: [],
        createdAt: Date.now(),
      };
      setThreads([fresh]);
      setActiveId(fresh.id);
      return;
    }
    setThreads(remaining);
    if (id === active.id) setActiveId(remaining[0].id);
  }

  function handleSend(text: string, files: string[] = []) {
    const threadId = active.id;
    const userMsg: Message = {
      id: String(Date.now()),
      role: "user",
      text,
      attachments: files.length > 0 ? files : undefined,
    };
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
        activeId={active.id}
        onSelect={setActiveId}
        onNew={handleNew}
        onPin={handlePin}
        onRename={handleRename}
        onDelete={handleDelete}
      />
      <main className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <MessageFeed messages={active.messages} />
        </div>
        <QuickPrompts onPick={handleSend} />
        <PromptInput onSend={handleSend} />
      </main>
    </div>
  );
}
