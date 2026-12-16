"use client";
import { useState } from "react";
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

  // Pinned chats first; the rest keep their order
  const sorted = [...threads].sort(
    (a, b) => Number(!!b.pinned) - Number(!!a.pinned)
  );

  function startEdit(t: Thread) {
    setEditingId(t.id);
    setDraft(t.title);
  }

  function finishEdit() {
    if (editingId) onRename(editingId, draft);
    setEditingId(null);
  }

  return (
    <aside className="w-64 bg-gray-900 p-4 text-white">
      <button onClick={onNew} className="mb-4 w-full rounded bg-blue-600 p-2">
        + New chat
      </button>
      <p className="text-sm text-gray-400">Chats</p>
      <ul className="mt-2 space-y-1">
        {sorted.map((t) => (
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
                      if (window.confirm("Delete this chat?")) onDelete(t.id);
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
    </aside>
  );
}
