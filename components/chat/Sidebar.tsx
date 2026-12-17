"use client";
import { useEffect, useState } from "react";
import { Thread } from "@/lib/types";

type Props = {
  threads: Thread[];
  activeId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
  onPin: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

const GROUPS = ["Pinned", "Today", "Yesterday", "Previous 7 Days", "Older"];

function groupOf(t: Thread, now: number): string {
  if (t.pinned) return "Pinned";
  const startOfToday = new Date(now).setHours(0, 0, 0, 0);
  const created = new Date(t.createdAt ?? now).setHours(0, 0, 0, 0);
  const days = Math.round((startOfToday - created) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days <= 7) return "Previous 7 Days";
  return "Older";
}

export default function Sidebar({
  threads,
  activeId,
  onSelect,
  onNew,
  onPin,
  onRename,
  onDelete,
}: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
	  setNow(Date.now());
  }, []);			  

  function startEdit(t: Thread) {
    setEditingId(t.id);
    setDraft(t.title);
  }

  function finishEdit() {
    if (editingId) onRename(editingId, draft);
    setEditingId(null);
  }

  if (now === null) {
	  return <aside className="w-64 bg-gray-900 p-4 text-white" />;
  }	  

  return (
    <aside className="w-64 overflow-y-auto bg-gray-900 p-4 text-white">
      <button onClick={onNew} className="mb-4 w-full rounded bg-blue-600 p-2">
        + New chat
      </button>

      {GROUPS.map((g) => {
        const items = threads
          .filter((t) => groupOf(t, now) === g)
          .sort((a, b) => (b.createdAt ?? now) - (a.createdAt ?? now));
        if (items.length === 0) return null;

        return (
          <div key={g} className="mt-3">
            <p className="text-sm text-gray-400">{g}</p>
            <ul className="mt-1 space-y-1">
              {items.map((t) => (
                <li
                  key={t.id}
                  className={`group flex items-center rounded hover:bg-gray-800 ${
                    t.id === activeId ? "bg-gray-800" : ""
                  }`}
                >
                  {editingId === t.id ? (
                    <input
                      autoFocus
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onBlur={finishEdit}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") finishEdit();
                        if (e.key === "Escape") setEditingId(null);
                      }}
                      className="m-1 w-full rounded bg-white p-1 text-sm text-black"
                    />
                  ) : (
                    <>
                      <button
                        onClick={() => onSelect(t.id)}
                        className="flex-1 truncate p-2 text-left"
                      >
                        {t.pinned && "📌 "}
                        {t.title}
                      </button>
                      <div className="hidden pr-1 text-sm group-hover:flex">
                        <button
                          onClick={() => onPin(t.id)}
                          title={t.pinned ? "Unpin" : "Pin"}
                          className="px-1"
                        >
                          📌
                        </button>
                        <button
                          onClick={() => startEdit(t)}
                          title="Rename"
                          className="px-1"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm("Delete this chat?"))
                              onDelete(t.id);
                          }}
                          title="Delete"
                          className="px-1"
                        >
                          🗑️
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </aside>
  );
}




