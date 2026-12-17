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
  const [query, setQuery] = useState("");
  const [matchIndex, setMatchIndex] = useState(0);
  const active = threads.find((t) => t.id === activeId) ?? threads[0];

  // Search: which messages in this chat contain the keyword
  const q = query.trim().toLowerCase();
  const matchIds = q
    ? active.messages
        .filter((m) => m.text.toLowerCase().includes(q))
        .map((m) => m.id)
    : [];
  const currentMatchId =
    matchIds.length > 0 ? matchIds[matchIndex % matchIds.length] : null;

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

  // Clear the search when you switch chats
  useEffect(() => {
    setQuery("");
    setMatchIndex(0);
  }, [activeId]);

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

  // Types the fake reply out, a couple of characters at a time
  function streamReply(threadId: string, replyId: string) {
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

    streamReply(threadId, replyId);
  }

  // Regenerate: clear one reply and type it out again
  function handleRegenerate(replyId: string) {
    const threadId = active.id;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === replyId ? { ...m, text: "" } : m
              ),
            }
          : t
      )
    );
    streamReply(threadId, replyId);
  }

  // Edit: change your message, drop everything after it, and get a new reply
  function handleEdit(messageId: string, newText: string) {
    const threadId = active.id;
    const replyId = String(Date.now() + 1);

    setThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t;
        const index = t.messages.findIndex((m) => m.id === messageId);
        if (index === -1) return t;
        const edited: Message = { ...t.messages[index], text: newText };
        return {
          ...t,
          messages: [
            ...t.messages.slice(0, index),
            edited,
            { id: replyId, role: "assistant", text: "" },
          ],
        };
      })
    );

    streamReply(threadId, replyId);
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
        <div className="flex items-center gap-2 border-b p-3">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setMatchIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matchIds.length > 0)
                setMatchIndex((i) => (i + 1) % matchIds.length);
            }}
            placeholder="Search this chat..."
            className="flex-1 rounded border bg-white p-2 text-sm text-black"
          />
          {q && (
            <span className="whitespace-nowrap text-sm text-gray-500">
              {matchIds.length === 0
                ? "No matches"
                : `${(matchIndex % matchIds.length) + 1} of ${matchIds.length}`}
            </span>
          )}
          <button
            type="button"
            disabled={matchIds.length === 0}
            onClick={() =>
              setMatchIndex((i) => (i - 1 + matchIds.length) % matchIds.length)
            }
            className="rounded border px-2 py-1 text-sm disabled:opacity-40"
          >
            ↑
          </button>
          <button
            type="button"
            disabled={matchIds.length === 0}
            onClick={() => setMatchIndex((i) => (i + 1) % matchIds.length)}
            className="rounded border px-2 py-1 text-sm disabled:opacity-40"
          >
            ↓
          </button>
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setMatchIndex(0);
              }}
              className="rounded border px-2 py-1 text-sm"
            >
              ✕
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <MessageFeed
            messages={active.messages}
            matchIds={matchIds}
            currentMatchId={currentMatchId}
            onRegenerate={handleRegenerate}
            onEdit={handleEdit}
          />
        </div>
        <QuickPrompts onPick={handleSend} />
        <PromptInput onSend={handleSend} />
      </main>
    </div>
  );
}

